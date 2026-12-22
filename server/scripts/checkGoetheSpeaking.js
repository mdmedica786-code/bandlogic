/**
 * Self-check of the Goethe speaking exam: official points, step order per level,
 * shared diary slot. No network, no API key: node scripts/checkGoetheSpeaking.js
 */
process.env.OPENAI_API_KEY = "unused";
const assert = require("assert");
const generator = require("../services/goetheGeneratorService");

let done = false;
let never = false;
generator.chatJson = async ({ validate }) => validate({ text: "Und was meinst du?", done: done && !never, unclear: never });
const { advanceExam, STEPS } = require("../services/goetheSpeakingExam");
const { getLevelFormat } = require("../config/goetheExamFormat");
const { drawTopics } = require("../data/goetheSpeakingTopics");

const sheet = {
  cards: ["Beruf?", "Hobby?", "Essen?", "Wohnort?"], partnerQuestions: ["F1?", "F2?", "F3?", "F4?"],
  question: "Frage?", situation: "Situation.", leitpunkte: ["a", "b", "c", "d"],
  partnerTopic: "T?", partnerSummary: "Vortrag.", partnerQuestion: "PF?", partnerAnswer: "PA.",
};
const sheets = { 1: sheet, 2: sheet, 3: sheet };

async function run(level, opts = {}) {
  const history = {};
  const order = [];
  let r = await advanceExam({ level, sheets, history, event: "start", ...opts });
  let i = 0;
  for (; !r.finished; i += 1) {
    assert(i < 60, `${level}: exam does not end`);
    if (order.at(-1) !== r.stepId) order.push(r.stepId);
    assert(r.items.length || r.stepTurns, `${level} ${r.stepId}: silent opening`);
    const text = "Ich möchte dazu etwas sagen. ".repeat(10);
    done = r.stepTurns >= 5;
    const prev = r;
    r = await advanceExam({ level, sheets, history, event: opts.event2 || "candidate", text, stepId: r.stepId, stepTurns: r.stepTurns, elapsed: 10, ...opts });
    if (!opts.event2) (history[prev.teil] ||= []).push({ speaker: "candidate", text });
    r.items.forEach((it) => it.role && (assert(it.text && !/undefined|\[object/.test(it.text), it.text), (history[it.teil] ||= []).push({ speaker: it.role, text: it.text })));
  }
  return { order, last: r, turns: i };
}

(async () => {
  for (const [level, total] of [["A2", 25], ["B1", 100], ["B2", 100], ["C1", 100]]) {
    const s = getLevelFormat(level).sprechen;
    const sum = s.teile.flatMap((t) => t.criteria).reduce((n, c) => n + c.max, 0) + s.ausspracheMax;
    assert.equal(sum, total, `${level} points`);
    const { order, last } = await run(level);
    assert.deepEqual(order, ["intro", ...STEPS[level].map((x) => x.id)], `${level} order`);
    assert(/Auf Wiedersehen/.test(last.items.at(-1).text));
    // A candidate who never speaks is not asked questions about a talk they did not give.
    const silent = await run(level, { event2: "end" });
    assert(!silent.order.some((id) => /b._fragen|c1_fragen/.test(id)), `${level} silent`);
  }
  // The model never says "done", never understands: every exam still ends well inside 60 requests.
  never = true;
  for (const level of ["A2", "B1", "B2", "C1"]) assert((await run(level)).turns <= 45, `${level} too long`);
  never = false;
  const part = await run("B2", { teile: [2] });
  assert.deepEqual(part.order, ["b2_diskussion"]);
  await assert.rejects(advanceExam({ level: "B1", sheets: {}, event: "start" }), /Aufgabenblatt fehlt/);

  // Time is up in a strict exam: the dialogue closes and the exam moves on.
  done = false;
  const up = await advanceExam({ level: "B1", sheets, event: "candidate", text: "Ja.", stepId: "b1_planen", stepTurns: 1, elapsed: 181 });
  assert.equal(up.stepId, "b1_praesentation");

  // "Wie bitte?" repeats the last line and is not counted; a real answer with the same words is.
  const asked = { level: "B1", sheets, event: "candidate", stepId: "b1_fragen", stepTurns: 0, history: { 3: [{ speaker: "partner", text: "Und was meinst du?" }] } };
  const again = await advanceExam({ ...asked, text: "Entschuldigung, können Sie das bitte wiederholen?" });
  assert.deepEqual([again.stepId, again.stepTurns, again.items[0].role, again.items[0].text], ["b1_fragen", 0, "partner", "Und was meinst du?"]);
  const answer = await advanceExam({ ...asked, text: "Ich finde, man muss jede neue Regel zu Hause oft wiederholen, sonst lernen Kinder das nie." });
  assert.equal(answer.stepTurns, 1);

  const all = Array.from({ length: 14 }, (_, i) => ({ time: `${String(i + 7).padStart(2, "0")}:00`, entry: "x" }));
  const cal = generator.ensureSharedSlot({ candidate: all, partner: all });
  assert(all.some((e) => ![...cal.candidate, ...cal.partner].some((x) => x.time === e.time)), "shared slot");
  for (const [l, t] of [["B1", 2], ["B2", 1], ["A2", 2]]) assert.equal(new Set(drawTopics(l, t, 3)).size, 3);
  console.log("Goethe speaking exam: all checks passed");
})().catch((e) => { console.error(e); process.exit(1); });
