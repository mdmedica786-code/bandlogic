/**
 * The Sprechen exam, step by step, as laid down in the official
 * Durchführungsbestimmungen and moderation notes: greeting (not marked), the
 * Teile in order, two examiners, and a partner who takes a full turn too.
 *
 * What the moderator says is fixed text, so the order can never drift. The
 * model only writes what has to react to the candidate (answers, questions,
 * arguments). One call = one candidate turn; the reply also contains
 * everything up to the next moment the candidate has to speak.
 */
const { sanitizeLevel, getLevelFormat } = require("../config/goetheExamFormat");
const { LEVEL_LANGUAGE } = require("../prompts/goetheGeneratorPrompts");
const { chatJson } = require("./goetheGeneratorService");
const { transcribeAudio } = require("./openaiService");
const { synthesizeGerman } = require("./germanTts");
const { LlmValidationError } = require("../utils/llmRetry");

const PEOPLE = {
  examiner: { name: "Frau Weber", voice: "shimmer" },
  examiner2: { name: "Herr Brandt", voice: "echo" },
};
const PARTNERS = {
  Florian: { voice: "onyx", formal: "Herr Popescu", dative: "Herrn Popescu", from: "aus Rumänien", city: "Cluj" },
  Sarah: { voice: "nova", formal: "Frau Moreau", dative: "Frau Moreau", from: "aus Frankreich", city: "Lyon" },
};
const TTS_SPEED = { A2: 0.9, B1: 0.97, B2: 1.0, C1: 1.03 };
const READING_SECONDS = 20;

const LENGTH = { A2: "1 bis 2 kurze Sätze", B1: "1 bis 3 Sätze", B2: "2 bis 4 Sätze", C1: "2 bis 4 Sätze" };

const INTRO_QUESTION = {
  A2: "Zuerst möchten wir Sie kennenlernen. Wie heißen Sie? Woher kommen Sie? Und wo lernen Sie Deutsch?",
  B1: "Zuerst möchten wir Sie ein bisschen kennenlernen. Wie heißen Sie, woher kommen Sie, und wie lange lernen Sie schon Deutsch?",
  B2: "Bevor wir anfangen, möchten wir Sie kurz kennenlernen. Wie heißen Sie, woher kommen Sie, und wofür lernen Sie Deutsch?",
};
const partnerIntro = (level, name, p) =>
  level === "A2"
    ? `Ich heiße ${name}. Ich komme ${p.from}, aus ${p.city}. Ich lerne Deutsch in einer Sprachschule.`
    : `Mein Name ist ${name}, ich komme ${p.from} und lerne seit gut zwei Jahren Deutsch. Ich möchte gern in Deutschland arbeiten.`;

const W = (text) => ({ role: "examiner", text });
const B = (text) => ({ role: "examiner2", text });
const P = (text) => ({ role: "partner", text });
const handout = (teil) => ({ handout: teil, seconds: READING_SECONDS });

const wordCount = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const spoken = (ctx, teil) => (ctx.history[teil] || []).filter((h) => h.speaker === "candidate");

// "Wie bitte?" is allowed in the exam: the last line is said again and nothing is counted.
const ASKS_TO_REPEAT = /wie bitte|wiederholen|noch (ein)?mal,? (sagen|bitte)|nicht (verstanden|gehört)/i;
const asksToRepeat = (text) => wordCount(text) <= 10 && ASKS_TO_REPEAT.test(text);

// ─── Lines written by the model ───────────────────────────────────────

function historyText(ctx, teil) {
  return (ctx.history[teil] || [])
    .map((h) => `[${h.speaker === "candidate" ? "KANDIDAT" : h.speaker === "partner" ? `PARTNER ${ctx.partnerName}` : `PRÜFER ${h.name || ""}`}]: ${h.text}`)
    .join("\n");
}

/**
 * One spoken line by `role`. Returns { text, done, unclear, tips }.
 * The exam must never stop because the model failed: `fallback` is spoken then.
 */
async function line(ctx, role, task, { teil, sheet = null, fallback }) {
  const who =
    role === "partner"
      ? `${ctx.partnerName}, der/die zweite Kandidat/in in dieser Paarprüfung (kommt ${ctx.partner.from}). Du sprichst auf Niveau ${ctx.level}: ${LEVEL_LANGUAGE[ctx.level]} Du duzt den anderen Kandidaten, außer er siezt dich`
      : `${PEOPLE[role].name}, Prüfer/in. Du sprichst klares, einfaches Standarddeutsch und siezt den Kandidaten`;
  const system = `Du spielst eine Person in der mündlichen Paarprüfung Goethe-Zertifikat ${ctx.level}: ${who}.
DEINE AUFGABE JETZT: ${task}

REGELN
- Sprich wie ein echter Mensch in der Prüfung: ${LENGTH[ctx.level]}, natürlich gesprochen, fehlerfreies Deutsch.
- Beziehe dich konkret auf das, was der Kandidat wirklich gesagt hat. Wiederhole nichts, was schon gesagt wurde.
- Niemals korrigieren, loben oder bewerten. Keine Hilfen, keine Regieanweisungen, keine Emojis.
- Der Kandidat soll den größten Teil der Zeit sprechen.
- Ist die letzte Äußerung unverständlich oder ohne Inhalt, frage kurz nach ("Entschuldigung, wie bitte?") und setze "unclear" auf true.

Antworte NUR mit JSON: { "text": "was du sagst", "done": false, "unclear": false${ctx.strict ? "" : ', "tips": ["2–4 Redemittel, die dem Kandidaten für seine nächste Antwort helfen"]'} }`;
  const user = `${sheet ? `AUFGABENBLATT (Felder "partner…" und calendar.partner kennst nur du als Partner):\n${JSON.stringify(sheet)}\n\n` : ""}BISHER IN DIESEM TEIL:
${historyText(ctx, teil) || "(noch nichts)"}
${ctx.text ? `[KANDIDAT, gerade eben]: ${ctx.text}` : ""}`;
  try {
    return await chatJson({
      system,
      user,
      temperature: 0.7,
      label: `Goethe Sprechen ${ctx.level} ${role}`,
      validate: (json) => {
        const text = String(json.text || "").trim();
        if (!text) throw new LlmValidationError("Leerer Redebeitrag");
        return {
          text,
          done: json.done === true,
          unclear: json.unclear === true,
          tips: (Array.isArray(json.tips) ? json.tips : []).map(String).slice(0, 4),
        };
      },
    });
  } catch (err) {
    console.warn(`Goethe Sprechen: scripted line used (${err.message})`);
    return { text: fallback, done: false, unclear: false, tips: [] };
  }
}

// ─── Step building blocks ─────────────────────────────────────────────

const REACTIONS = ["Ah, schön.", "Okay.", "Das ist ja interessant."];

/** The candidate holds a talk; nobody interrupts. */
const talkStep = (id, teil, seconds, open) => ({ id, teil, seconds, monolog: true, open, reply: async () => ({ items: [], done: true }) });

/** After the candidate's talk: one question by the partner, one by the second examiner. */
function questionsStep(id, teil, talkTeil, { feedback }) {
  const ask = (ctx, role, task, fallback) => {
    const talk = spoken(ctx, talkTeil).map((h) => h.text).join(" ");
    return line({ ...ctx, text: "" }, role, `${task}\nVORTRAG DES KANDIDATEN:\n"""${talk}"""`, { teil, fallback });
  };
  return {
    id,
    teil,
    seconds: 120,
    skip: (ctx) => !spoken(ctx, talkTeil).length,
    open: async (ctx) => {
      const q = await ask(
        ctx,
        "partner",
        feedback
          ? "Gib eine kurze, konkrete Rückmeldung, wie dir die Präsentation des Kandidaten gefallen hat und was für dich neu oder interessant war (1–2 Sätze). Stelle danach GENAU EINE Frage zum Inhalt."
          : "Stelle dem Kandidaten GENAU EINE inhaltliche Frage zu seinem Vortrag.",
        feedback ? "Mir hat deine Präsentation gut gefallen. Was ist für dich persönlich am wichtigsten bei diesem Thema?" : "Danke für deinen Vortrag. Welche Möglichkeit würdest du persönlich wählen, und warum?"
      );
      return [
        W(
          feedback
            ? `${ctx.partner.formal}, wie hat Ihnen die Präsentation gefallen? Geben Sie bitte eine Rückmeldung und stellen Sie eine Frage.`
            : `Vielen Dank für Ihren Vortrag. ${ctx.partner.formal}, haben Sie eine Frage dazu?`
        ),
        P(q.text),
      ];
    },
    reply: async (ctx) => {
      if (ctx.stepTurns >= 2) return { items: [], done: true };
      const q = await ask(
        { ...ctx, history: { ...ctx.history, [teil]: [...(ctx.history[teil] || []), { speaker: "candidate", text: ctx.text }] } },
        "examiner2",
        "Stelle dem Kandidaten GENAU EINE Frage zu seinem Vortrag. Sie muss einen anderen Punkt betreffen als die Frage des Partners.",
        "Können Sie dazu noch ein Beispiel aus Ihrem eigenen Leben nennen?"
      );
      return { items: [W("Danke. Mein Kollege hat auch noch eine Frage an Sie."), B(q.text)], done: false };
    },
    close: () => [W("Vielen Dank.")],
  };
}

/** The partner's own talk; the candidate listens, reacts and must ask a question. */
function partnerTalkStep(id, teil, { feedback }) {
  return {
    id,
    teil,
    seconds: 90,
    open: (ctx) => {
      const s = ctx.sheets[teil];
      return [
        W(`Kommen wir nun zu ${ctx.partner.dative}. Hören Sie bitte gut zu und überlegen Sie sich eine Frage. ${ctx.partner.formal}, bitte beginnen Sie.`),
        P(s.partnerSummary),
        W(
          feedback
            ? "Vielen Dank. Und jetzt Sie, bitte: Wie hat Ihnen die Präsentation gefallen? Geben Sie eine Rückmeldung und stellen Sie auch eine Frage."
            : `Vielen Dank. Haben Sie eine Frage an ${ctx.partner.dative}?`
        ),
      ];
    },
    reply: async (ctx) => {
      const s = ctx.sheets[teil];
      const r = await line(
        ctx,
        "partner",
        `Du hast gerade deinen Vortrag gehalten (siehe unten). Beantworte die Frage des Kandidaten dazu. Setze "done" auf true, wenn der Kandidat eine Frage gestellt hat. Hat er KEINE Frage gestellt, bedanke dich nur kurz und setze "done" auf false.
DEIN VORTRAG:\n"""${s.partnerSummary}"""`,
        { teil, fallback: "Danke, das ist eine gute Frage. Ich glaube, das ist bei jedem Menschen anders." }
      );
      if (r.unclear && ctx.stepTurns < 3) return { items: [P(r.text)], done: false };
      if (!r.done && ctx.stepTurns < 2) return { items: [P(r.text), W(`Haben Sie auch eine Frage an ${ctx.partner.dative}?`)], done: false };
      return { items: [P(r.text)], done: true };
    },
    close: (ctx) => {
      const s = ctx.sheets[teil];
      return [B(s.partnerQuestion), P(s.partnerAnswer), W("Danke schön.")];
    },
  };
}

// Also without a time limit (Lernmodus) an exam must stay within its paid session of 60 requests.
const MAX_DIALOG_TURNS = 16;

/** Free dialogue with the partner until the task is solved or time is up. */
function dialogStep(id, teil, seconds, { open, task, minTurns, close, fallback }) {
  return {
    id,
    teil,
    seconds,
    open,
    reply: async (ctx) => {
      const late = ctx.elapsed > seconds * 0.7;
      const r = await line(ctx, "partner", task(late), { teil, sheet: ctx.sheets[teil], fallback });
      return { items: [P(r.text)], done: (r.done && ctx.stepTurns >= minTurns) || ctx.stepTurns >= MAX_DIALOG_TURNS, tips: r.tips };
    },
    close,
  };
}

const planTask = (late) => `Plane gemeinsam mit dem Kandidaten. Mache eigene konkrete Vorschläge, reagiere auf seine, lehne manches höflich mit Begründung ab (deine Vorlieben und Termine stehen in den partner-Feldern) und stelle oft eine Gegenfrage. Nenne deine Termine nur einzeln, wenn es passt, nie alle auf einmal.
${late ? "Die Zeit ist fast um: Fasst jetzt zusammen, was ihr entschieden habt." : "Kommt Punkt für Punkt zu einer Entscheidung."}
Setze "done" erst auf true, wenn alles gemeinsam entschieden ist und du zum Schluss zugestimmt hast.`;

const discussTask = (late) => `Diskutiere die Frage auf dem Aufgabenblatt mit dem Kandidaten. Vertritt die Position, die der des Kandidaten entgegensteht (Argumente in partnerNotes). Gehe zuerst auf sein letztes Argument ein, bringe dann EIN eigenes Argument oder Beispiel und frage nach.
${late ? "Die Zeit ist fast um: Fasse deinen Standpunkt in einem Satz zusammen und frage den Kandidaten, ob er am Ende dafür oder dagegen ist." : ""}
Setze "done" erst auf true, wenn der Kandidat seinen Standpunkt am Ende zusammengefasst hat.`;

// ─── The exam per level ───────────────────────────────────────────────

const introStep = {
  id: "intro",
  teil: 0,
  seconds: 60,
  open: (ctx) => [
    W(`Guten Tag und herzlich willkommen zur mündlichen Prüfung, Goethe-Zertifikat ${ctx.level}. Mein Name ist Weber, und das ist mein Kollege, Herr Brandt.`),
    B("Guten Tag!"),
    W(INTRO_QUESTION[ctx.level] || INTRO_QUESTION.B2),
  ],
  reply: async (ctx) => ({
    items: [W("Danke schön. Und Sie? Wie heißen Sie, und woher kommen Sie?"), P(partnerIntro(ctx.level, ctx.partnerName, ctx.partner))],
    done: true,
  }),
  close: () => [W("Vielen Dank. Dann beginnen wir jetzt mit der Prüfung.")],
};

const STEPS = {
  A2: [
    {
      id: "a2_fragen",
      teil: 1,
      seconds: 120,
      open: (ctx) => [
        W("Teil 1 ist ein Gespräch. Eine Person fragt, die andere antwortet. Wir zeigen Ihnen ein Beispiel. Auf meiner Karte steht: Lieblingsessen. Herr Brandt, was essen Sie am liebsten?"),
        B("Am liebsten esse ich Gemüsesuppe, besonders im Winter. Meine Frau kocht sie jeden Sonntag."),
        W("Danke. Jetzt bekommen Sie vier Karten. Lesen Sie sie bitte."),
        handout(1),
        W(`Beginnen Sie, bitte. Fragen Sie ${ctx.partner.formal}.`),
      ],
      reply: async (ctx) => {
        const r = await line(
          ctx,
          "partner",
          "Der Kandidat stellt dir Fragen zu seinen Karten. Beantworte NUR seine Frage, kurz und konkret aus deinem Leben. Stelle keine Gegenfrage.",
          { teil: 1, sheet: { cards: ctx.sheets[1].cards }, fallback: "Ja, das mache ich gern, meistens am Wochenende." }
        );
        // A question nobody understood does not use up a card.
        const turns = r.unclear ? ctx.stepTurns - 1 : ctx.stepTurns;
        return { items: [P(r.text)], done: turns >= 4 || spoken(ctx, 1).length >= 7, stepTurns: turns, tips: r.tips };
      },
    },
    {
      id: "a2_antworten",
      teil: 1,
      seconds: 120,
      open: (ctx) => [W(`Danke. Und jetzt fragen Sie bitte, ${ctx.partner.formal}.`), P(ctx.sheets[1].partnerQuestions[0])],
      reply: async (ctx) => {
        const next = ctx.sheets[1].partnerQuestions[ctx.stepTurns];
        return next ? { items: [P(`${REACTIONS[(ctx.stepTurns - 1) % REACTIONS.length]} ${next}`)], done: false } : { items: [], done: true };
      },
      close: () => [W("Danke. Das war Teil 1.")],
    },
    {
      id: "a2_erzaehlen",
      teil: 2,
      seconds: 180,
      monolog: true,
      open: (ctx) => {
        const s = ctx.sheets[2];
        return [
          W("In Teil 2 erzählen Sie etwas über sich, und wir hören zu. Hier ist Ihr Aufgabenblatt. Lesen Sie es bitte."),
          handout(2),
          W(`${ctx.partner.formal}, bitte beginnen Sie. ${s.partnerTopic}`),
          P(s.partnerSummary),
          W(`Danke. Ich habe noch eine Frage. ${s.partnerQuestion}`),
          P(s.partnerAnswer),
          W(`Danke. Und nun Sie, bitte. ${s.question}`),
        ];
      },
      // One or two extra questions, two if the first answer was short.
      reply: async (ctx) => {
        const first = ctx.stepTurns === 1 ? ctx.text : spoken(ctx, 2)[0]?.text;
        if (ctx.stepTurns > (wordCount(first) < 40 ? 2 : 1)) return { items: [], done: true };
        const r = await line(
          ctx,
          "examiner",
          "Der Kandidat hat etwas über sich erzählt. Stelle GENAU EINE einfache Zusatzfrage dazu (A2). Hat er einen Stichpunkt der Karte vergessen, frage danach.",
          { teil: 2, sheet: { question: ctx.sheets[2].question, leitpunkte: ctx.sheets[2].leitpunkte }, fallback: "Können Sie noch ein bisschen mehr erzählen? Was gefällt Ihnen dabei besonders?" }
        );
        return { items: [W(`${ctx.stepTurns === 1 ? "Danke. Ich habe noch eine Frage. " : ""}${r.text}`)], done: false, tips: r.tips };
      },
      close: () => [W("Vielen Dank. Das war Teil 2.")],
    },
    dialogStep("a2_planen", 3, 300, {
      open: (ctx) => [
        W("In Teil 3 planen Sie etwas zusammen. Sie bekommen beide ein Aufgabenblatt mit einem Terminkalender. Lesen Sie es bitte."),
        handout(3),
        W(`${ctx.sheets[3].situation} Bitte beginnen Sie.`),
      ],
      task: planTask,
      minTurns: 4,
      fallback: "Da kann ich leider nicht, da habe ich schon einen Termin. Hast du später Zeit?",
      close: () => [W("Vielen Dank.")],
    }),
  ],
  B1: [
    dialogStep("b1_planen", 1, 180, {
      open: (ctx) => [
        W(`Das Modul Sprechen hat drei Teile. Wir beginnen mit Teil 1. ${ctx.sheets[1].situation} Zu den Punkten haben Sie sich Notizen gemacht. Bitte beginnen Sie jetzt mit der Planung.`),
      ],
      task: planTask,
      minTurns: 4,
      fallback: "Das ist eine gute Idee. Und wer kümmert sich um den nächsten Punkt?",
      close: () => [W("Haben Sie an alles gedacht? Gut, dann ist die Planung beendet. Vielen Dank.")],
    }),
    talkStep("b1_praesentation", 2, 180, (ctx) => [
      W(
        `Wir kommen zu Teil 2 und 3. Sie präsentieren Ihr Thema, und danach sprechen wir darüber. Denken Sie an eine Einleitung und einen Schluss, und lesen Sie bitte nicht alles ab. ${ctx.partner.formal}, hören Sie gut zu und überlegen Sie sich eine Frage. Bitte beginnen Sie mit Ihrer Präsentation.`
      ),
    ]),
    questionsStep("b1_fragen", 3, 2, { feedback: true }),
    partnerTalkStep("b1_partner", 3, { feedback: true }),
  ],
  B2: [
    talkStep("b2_vortrag", 1, 240, () => [
      W("Das Modul Sprechen hat zwei Teile. In Teil 1 halten Sie einen kurzen Vortrag, danach stellen wir Ihnen Fragen. Sie haben eines der beiden Themen ausgewählt. Bitte beginnen Sie mit Ihrem Vortrag."),
    ]),
    questionsStep("b2_fragen", 1, 1, { feedback: false }),
    partnerTalkStep("b2_partner", 1, { feedback: false }),
    dialogStep("b2_diskussion", 2, 300, {
      open: (ctx) => [
        W(
          `Wir kommen zu Teil 2. Sie sind in einem Debattierclub und diskutieren über diese Frage: ${ctx.sheets[2].question} Tauschen Sie Ihre Argumente aus, und fassen Sie am Ende zusammen, ob Sie dafür oder dagegen sind. Bitte, beginnen Sie.`
        ),
      ],
      task: discussTask,
      minTurns: 4,
      fallback: "Das sehe ich etwas anders. Kannst du mir dafür ein konkretes Beispiel nennen?",
      close: () => [W("Vielen Dank für die Diskussion.")],
    }),
  ],
};
STEPS.C1 = [
  talkStep("c1_vortrag", 1, 210, () => [W("In Teil 1 halten Sie einen Vortrag. Danach stellen wir Ihnen Fragen dazu. Bitte beginnen Sie.")]),
  questionsStep("c1_fragen", 1, 1, { feedback: false }),
  { ...STEPS.B2[3], id: "c1_diskussion" },
];

/** Steps for the chosen Teile; greeting and farewell only in a complete exam. */
function stepsFor(level, teile) {
  const all = STEPS[level];
  const wanted = Array.isArray(teile) && teile.length ? teile : getLevelFormat(level).sprechen.teile.map((t) => t.teil);
  const complete = getLevelFormat(level).sprechen.teile.every((t) => wanted.includes(t.teil));
  return { complete, steps: [...(complete ? [introStep] : []), ...all.filter((s) => wanted.includes(s.teil))] };
}

// ─── Engine ───────────────────────────────────────────────────────────

const fail = (message, status) => Object.assign(new Error(message), { status, expose: true });

/** The exam logic without audio: returns { items, stepId, stepTurns, finished, tips }. */
async function advanceExam({ level, teile, stepId = null, stepTurns = 0, event = "start", text = "", sheets = {}, history = {}, partnerName = "Florian", elapsed = 0, strict = true }) {
  const lvl = sanitizeLevel(level);
  const { steps, complete } = stepsFor(lvl, teile);
  const missing = steps.find((s) => s.teil && !sheets[s.teil]);
  if (missing) throw fail("Das Aufgabenblatt fehlt. Bitte starten Sie die Prüfung neu.", 400);

  const name = PARTNERS[partnerName] ? partnerName : "Florian";
  const ctx = { level: lvl, sheets, history: { ...history }, partnerName: name, partner: PARTNERS[name], elapsed, strict, text, stepTurns: 0 };
  const items = [];
  const push = (step, list) => items.push(...list.map((it) => ({ ...it, teil: step.teil })));
  let tips = [];
  let index = 0;

  if (event !== "start") {
    index = steps.findIndex((s) => s.id === stepId);
    if (index < 0) throw fail("Unbekannter Prüfungsschritt. Bitte starten Sie die Prüfung neu.", 400);
    const step = steps[index];
    let done = true;
    let turns = stepTurns;
    const last = (ctx.history[step.teil] || []).filter((h) => h.speaker !== "candidate").at(-1);
    if (event === "candidate" && last && asksToRepeat(text)) {
      push(step, [{ role: last.speaker, text: last.text }]);
      return { items, stepId: step.id, stepTurns, seconds: step.seconds, monolog: Boolean(step.monolog) && !stepTurns, teil: step.teil, finished: false, tips };
    }
    if (event === "candidate") {
      ctx.stepTurns = stepTurns + 1;
      const r = await step.reply(ctx);
      push(step, r.items);
      tips = r.tips || [];
      turns = r.stepTurns ?? ctx.stepTurns;
      done = r.done || (strict && !step.monolog && elapsed >= step.seconds);
      ctx.history[step.teil] = [...(ctx.history[step.teil] || []), { speaker: "candidate", text }];
    }
    if (!done) return { items, stepId: step.id, stepTurns: turns, seconds: step.seconds, monolog: false, teil: step.teil, finished: false, tips };
    push(step, step.close?.(ctx) || []);
    index += 1;
  }

  ctx.text = "";
  while (steps[index]?.skip?.(ctx)) index += 1;
  const next = steps[index];
  if (!next) {
    const last = steps[steps.length - 1];
    if (complete) push(last, [W("Wir sind am Ende der Prüfung. Vielen Dank und auf Wiedersehen!"), B("Auf Wiedersehen!")]);
    return { items, stepId: null, stepTurns: 0, finished: true, tips: [] };
  }
  push(next, await next.open(ctx));
  return { items, stepId: next.id, stepTurns: 0, seconds: next.seconds, monolog: Boolean(next.monolog), teil: next.teil, finished: false, tips };
}

/** One exam request: recording → transcript → next lines, each spoken with its own voice. */
async function runSpeakingExamTurn({ audioBuffer = null, mimeType, filename, text = "", ...params }) {
  let transcript = String(text).trim();
  if (audioBuffer?.length) {
    try {
      transcript = String((await transcribeAudio(audioBuffer, mimeType, filename, "de")).text || "").trim();
    } catch (err) {
      console.error("Whisper German transcription error:", err.message);
      throw fail("Ihre Aufnahme konnte gerade nicht verarbeitet werden. Sie ist noch da: Bitte senden Sie sie noch einmal.", 502);
    }
  }
  if (params.event === "candidate" && !transcript) throw fail("Wir haben Sie nicht gehört. Bitte sprechen Sie noch einmal.", 422);

  const result = await advanceExam({ ...params, text: transcript });
  const lvl = sanitizeLevel(params.level);
  const partner = PARTNERS[params.partnerName] ? params.partnerName : "Florian";
  const items = await Promise.all(
    result.items.map(async (it) => {
      if (!it.role) return it;
      const person = it.role === "partner" ? { name: partner, voice: PARTNERS[partner].voice } : PEOPLE[it.role];
      let audioBase64 = null;
      try {
        audioBase64 = (await synthesizeGerman({ text: it.text, voice: person.voice, speed: TTS_SPEED[lvl], level: lvl })).toString("base64");
      } catch (err) {
        console.warn("Goethe exam TTS failed (client falls back to browser speech):", err.message);
      }
      return { ...it, name: person.name, audioBase64 };
    })
  );
  return { ...result, items, studentTranscript: transcript };
}

module.exports = { runSpeakingExamTurn, advanceExam, stepsFor, STEPS };
