/**
 * Goethe Exam Dynamic Generator Prompts (CEFR A2 – C1)
 *
 * Every prompt is built from the canonical FORMAT in config/goetheExamFormat.js
 * for the requested level and Teil, so a generated part always matches the
 * official structure (text type, item type, item count, numbering, playback
 * rules, word counts, Leitpunkte). Do not hardcode format details here —
 * edit the FORMAT file instead.
 */

const {
  ITEM_TYPES,
  getLevelFormat,
  getReceptivePart,
  getWritingAufgabe,
  getSpeakingTeil,
  sanitizeLevel,
} = require("../config/goetheExamFormat");

// ─── Language level profile (CEFR descriptors, not exam format) ───────

const LEVEL_LANGUAGE = {
  A2: "Kurze Hauptsätze, einfache Nebensätze mit weil/dass/wenn, Perfekt, Modalverben, Grundwortschatz aus dem Alltag (Wortliste A2). Keine Passivkonstruktionen, keine Partizipialattribute.",
  B1: "Abwechslungsreiche Konnektoren (deshalb, trotzdem, obwohl), Relativsätze, Passiv, Infinitiv mit zu, Konjunktiv II, Präteritum in Berichten. Alltags- und Gesellschaftswortschatz (Wortliste B1).",
  B2: "Gehobener Wortschatz, feste Nomen-Verb-Verbindungen, Partizipialkonstruktionen, mehrteilige Konnektoren (zwar … aber, je … desto), Konjunktiv I in Redewiedergabe, komplexe Satzgefüge.",
  C1: "Idiomatische Wendungen, hohes Abstraktionsniveau, Nominalstil, Fachbegriffe, Modalpartikeln, stilistische Nuancen, implizite Wertungen und Argumentationsstrukturen.",
};

const SPEAKER_LENGTH = {
  A2: "1 bis 2 kurze, einfache Sätze",
  B1: "2 bis 3 Sätze",
  B2: "2 bis 4 Sätze",
  C1: "2 bis 4 präzise, gut verknüpfte Sätze",
};

const GAP_MARKER = "[[N]]";

function quote(list) {
  return list.map((o) => `"${o}"`).join(", ");
}

/** Labels for the answer options of a zuordnung item. */
function zuordnungLabels(part) {
  // An option bank (headings, pictures …) wins: then the text labels are the items.
  if (part.optionCount) {
    return "abcdefghijklmnopqrstuvwxyz".slice(0, part.optionCount).split("");
  }
  if (part.textLabels) {
    return part.noMatchOption ? [...part.textLabels, part.noMatchOption] : part.textLabels;
  }
  return [];
}

/**
 * German rules describing how each question must be encoded for the part's
 * qType. Shared by reading and listening so both modules stay consistent.
 */
function buildItemRules(part) {
  const { qType, from, to, count } = part;
  const header = `Erstelle GENAU ${count} Aufgaben, nummeriert von ${from} bis ${to} ("number": ${from} … ${to}).`;

  switch (qType) {
    case "richtig_falsch":
    case "ja_nein":
    case "rfn":
    case "stimmt": {
      const opts = ITEM_TYPES[qType].options;
      const ternary = qType === "rfn" || qType === "stimmt";
      return `${header}
- Jede Aufgabe ist eine Aussage ("prompt"). "options" ist IMMER exakt [${quote(opts)}].
- "answer" ist genau einer dieser Werte. Verteile die Lösungen ausgewogen (jede Option mindestens ${ternary ? 2 : Math.max(2, Math.floor(count / 3))}-mal).${
        ternary ? `\n- "${opts[2]}" nur, wenn die Information wirklich nicht vorkommt (auch nicht implizit); das Thema der Aussage wird aber im Text berührt.` : ""
      }`;
    }
    case "mcq3":
    case "mcq4": {
      const letters = ITEM_TYPES[qType].letters;
      if (part.textKind === "gap_options") {
        return `${header}
- Markiere jede Lücke im Fließtext mit ${GAP_MARKER} (also [[${from}]] bis [[${to}]]), in Textreihenfolge, jede Lücke genau einmal. Jede Lücke ersetzt EIN Wort oder eine kurze Wortgruppe.
- Für jede Lücke: "prompt" = "Lücke <Nummer>", "options" = GENAU ${letters.length} Wörter/Wortgruppen OHNE Buchstaben-Präfix, "answer" = Buchstabe der richtigen Option (${quote(letters)}).
- Die Distraktoren sind gleiche Wortart und auf den ersten Blick plausibel, scheitern aber an Grammatik (Rektion, Kasus, Satzbau) ODER Bedeutung/Kollokation im Kontext. Genau EINE Option passt.
- Prüfe C1-Wortschatz: Konnektoren (dennoch, zumal, insofern), Präpositionen (angesichts, zugunsten), Nomen-Verb-Verbindungen (in Kauf nehmen), Adverbien. Verteile die Lösungsbuchstaben gemischt.`;
      }
      const sectionRule = part.itemsPerSegment
        ? `\n- Zu JEDEM der ${part.segmentCount} Abschnitte gehören GENAU ${part.itemsPerSegment} aufeinanderfolgende Aufgaben; "segment" = Nummer des Abschnitts (1 bis ${part.segmentCount}), in Gesprächsreihenfolge.`
        : "";
      return `${header}
- "prompt" ist eine Frage oder ein Satzanfang. "options" enthält GENAU ${letters.length} Antworttexte OHNE Buchstaben-Präfix.
- "answer" ist der Buchstabe der richtigen Option (${quote(letters)}). Verteile die Lösungsbuchstaben gemischt.
- Die Distraktoren greifen Wörter aus dem Text auf, sind aber eindeutig falsch. Genau EINE Lösung ist richtig.${sectionRule}`;
    }
    case "zuordnung": {
      const labels = zuordnungLabels(part);
      const noMatchCount = part.noMatchCount || 1;
      const noMatch = part.noMatchOption
        ? noMatchCount === 1
          ? `\n- Für GENAU EINE Aufgabe gibt es keine passende Lösung: dort ist "answer" = "${part.noMatchOption}".`
          : `\n- Für GENAU ${noMatchCount} Aufgaben gibt es keine passende Lösung (die Aussage passt thematisch, wird aber von niemandem geäußert): dort ist "answer" = "${part.noMatchOption}".`
        : "";
      const bank = part.optionBankSpec
        ? `\n- ${part.optionBankSpec}`
        : part.optionCount
        ? `\n- Lege zusätzlich "optionBank" an: GENAU ${part.optionCount} Einträge { "label": "a", "text": "…" } (a bis ${labels[labels.length - 1]}). Nur ${count} davon werden gebraucht, die übrigen sind plausible Distraktoren.`
        : "";
      return `${header}
- ${part.promptSpec || `"prompt" beschreibt die Situation / Person / Aussage.`} "options" ist IMMER exakt [${quote(labels)}].
- "answer" ist genau eines dieser Labels.${part.uniqueAnswers ? " Jedes Label ist HÖCHSTENS EINMAL die Lösung; verteile die Lösungen gemischt (nicht a, b, c … der Reihe nach)." : ""}${noMatch}${bank}`;
    }
    case "lueckentext_woerter":
      return `${header}
- Markiere jede Lücke im Fließtext mit ${GAP_MARKER} (also [[${from}]] bis [[${to}]]), in Textreihenfolge, jede Lücke genau einmal.
- Lege "wordBank" an: GENAU ${part.wordBankSize} einzelne Wörter (die ${count} Lösungen + ${part.wordBankSize - count} Distraktoren, alphabetisch sortiert).
- Für jede Lücke: "prompt" = "Lücke <Nummer>", "options" = die komplette wordBank, "answer" = das passende Wort (exakt wie in der wordBank).`;
    case "lueckentext_saetze": {
      const labels = "abcdefghij".slice(0, part.sentenceCount).split("");
      return `${header}
- Markiere jede Lücke im Fließtext mit ${GAP_MARKER} (also [[${from}]] bis [[${to}]]), an der Stelle eines entfernten ganzen Satzes.
- Lege "sentences" an: GENAU ${part.sentenceCount} Einträge { "label": "a", "text": "…" } (${labels[0]} bis ${labels[labels.length - 1]}), gemischte Reihenfolge. ${part.sentenceCount - count} Sätze passen nicht, wirken aber thematisch plausibel.
- Für jede Lücke: "prompt" = "Lücke <Nummer>", "options" = [${quote(labels)}], "answer" = Label des passenden Satzes. Jeder Satz passt höchstens in eine Lücke.`;
    }
    case "wer_sagt_was":
      return `${header}
- "prompt" ist eine Aussage, die inhaltlich (nicht wörtlich) im Gespräch vorkommt, in der Reihenfolge des Gesprächs.
- "options" ist IMMER die Liste der Namen aller Sprecher (exakt wie in "speakers"), "answer" ist einer dieser Namen.
- Jeder Sprecher ist mindestens ${part.minPerSpeaker === 1 ? "einmal" : "zweimal"} die Lösung. Jede Aussage passt zu GENAU EINER Person.`;
    case "kurzantwort":
      return `${header}
- "prompt" ist eine W-Frage, die mit 1–4 Stichworten beantwortet werden kann (Zahl, Name, Ursache, Beispiel …), in der Reihenfolge des Vortrags.
- "options" ist [] (freie Antwort). "answer" ist die Musterlösung in Stichworten.
- "acceptedAnswers" enthält 2–5 akzeptierte Varianten / Schlüsselbegriffe (z. B. "30 Prozent", "30 %", "ein Drittel").`;
    case "paar_rf_mcq": {
      const pairs = count / 2;
      return `${header}
- Es gibt ${pairs} Texte; zu JEDEM Text gehören GENAU zwei aufeinanderfolgende Aufgaben, "segment" = Nummer des Textes (1 bis ${pairs}).
- Die ERSTE Aufgabe eines Textes: "itemType": "richtig_falsch", Aussage im "prompt", "options" = [${quote(ITEM_TYPES.richtig_falsch.options)}], "answer" = "Richtig" oder "Falsch".
- Die ZWEITE Aufgabe eines Textes: "itemType": "mcq3", Frage/Satzanfang im "prompt", "options" = drei Antworttexte OHNE Buchstaben, "answer" = Buchstabe ("a", "b" oder "c").`;
    }
    default:
      return header;
  }
}

function questionSchema(part) {
  const extra = [];
  if (part.qType === "kurzantwort") extra.push(`"acceptedAnswers": ["…", "…"]`);
  if (part.qType === "paar_rf_mcq") extra.push(`"segment": 1`, `"itemType": "richtig_falsch|mcq3"`);
  if (part.textKind === "multi" && part.qType !== "zuordnung") extra.push(`"textRef": "Label des Textes, auf den sich die Aufgabe bezieht"`);
  if (part.scriptKind === "segments" && part.qType !== "paar_rf_mcq") extra.push(`"segment": 1`);
  return `{
      "number": ${part.from},
      "prompt": "…",
      "options": [ … ],
      "answer": "…",${extra.length ? `\n      ${extra.join(",\n      ")},` : ""}
      "explanation": "Begründung mit Textbeleg (Zitat), warum dies die einzig richtige Lösung ist."
    }`;
}

// ─── 1. READING ───────────────────────────────────────────────────────

function readingTextRules(part) {
  switch (part.textKind) {
    case "multi":
      return part.textLabels
        ? `Erstelle GENAU ${part.textCount} Texte in "passage.texts", mit den Labels ${quote(part.textLabels)} in dieser Reihenfolge. "passage.text" bleibt leer.${part.hideTextTitles ? ' "title" jedes Textes bleibt leer (""), damit die Lösung nicht verraten wird.' : ""}`
        : `Erstelle GENAU ${part.textCount} Texte in "passage.texts". Label jedes Textes ist der Verfassername mit Ort (z. B. "Jana, Graz"). "passage.text" bleibt leer. Aufgabe ${part.from} bezieht sich auf den ersten Text, Aufgabe ${part.from + 1} auf den zweiten usw.`;
    case "gap_words":
    case "gap_sentences":
    case "gap_options":
      return `Der vollständige Text steht in "passage.text" und enthält die Lückenmarkierungen [[${part.from}]] bis [[${part.to}]]. "passage.texts" bleibt leer.`;
    default:
      return `Der vollständige Text steht in "passage.text" (Absätze durch \\n\\n getrennt). "passage.texts" bleibt leer.`;
  }
}

function buildReadingGeneratorPrompt(level, teil) {
  const lvl = sanitizeLevel(level);
  const part = getReceptivePart(lvl, "lesen", teil);

  const extraFields = [];
  if (part.qType === "lueckentext_woerter") extraFields.push(`"wordBank": ["…"]`);
  if (part.qType === "lueckentext_saetze") extraFields.push(`"sentences": [{ "label": "a", "text": "…" }]`);
  if (part.qType === "zuordnung" && part.optionCount) extraFields.push(`"optionBank": [{ "label": "a", "text": "…" }]`);

  return `Du bist offizieller Testautor des Goethe-Instituts für das Goethe-Zertifikat ${lvl}, Modul Lesen.
Erstelle GENAU den folgenden Prüfungsteil — Struktur, Textsorte und Aufgabenzahl sind verbindlich.

═══ PRÜFUNGSTEIL ═══
Goethe-Zertifikat ${lvl} · Lesen · Teil ${part.teil} von ${part.totalParts}: ${part.title}
Aufgabenstellung auf dem Prüfungsblatt: "${part.instruction}"

═══ TEXTVORGABE ═══
${part.textSpec}
${readingTextRules(part)}

═══ AUFGABEN ═══
${buildItemRules(part)}
- Die Aufgaben folgen der Reihenfolge der Informationen im Text (außer bei Zuordnungsaufgaben).
- Jede Lösung muss eindeutig aus dem Text ableitbar sein; keine doppelten Auslegungen, kein Weltwissen nötig.

═══ SPRACHNIVEAU ${lvl} ═══
${LEVEL_LANGUAGE[lvl]}
Deutsch in fehlerfreier Standardrechtschreibung (neue Rechtschreibung, korrekte Anführungszeichen „…“), natürlicher, authentischer Stil der Textsorte. Alle Namen, Orte und Zahlen sind fiktiv, aber realistisch für den deutschsprachigen Raum (D-A-CH).

═══ JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN) ═══
{
  "title": "Kurzer Thementitel",
  "passage": {
    "title": "Überschrift des Lesetextes",
    "source": "z. B. aus einem Online-Magazin",
    "text": "…",
    "texts": [{ "label": "…", "title": "…", "text": "…" }]
  },${extraFields.length ? `\n  ${extraFields.join(",\n  ")},` : ""}
  "questions": [
    ${questionSchema(part)}
  ]
}`;
}

// ─── 2. LISTENING ─────────────────────────────────────────────────────

function listeningScriptRules(part) {
  if (part.scriptKind === "segments" && part.continuousSegments) {
    return `Erstelle EIN zusammenhängendes Gespräch, aufgeteilt in GENAU ${part.segmentCount} aufeinanderfolgende Abschnitte in "segments" (label "Abschnitt 1" bis "Abschnitt ${part.segmentCount}"). Alle Abschnitte haben dieselben Sprecher; jeder Abschnitt behandelt einen Teilaspekt und endet an einer natürlichen Stelle. "context" bleibt leer.`;
  }
  if (part.scriptKind === "segments") {
    return `Erstelle GENAU ${part.segmentCount} voneinander unabhängige Hörtexte in "segments" (label "Text 1" bis "Text ${part.segmentCount}"). Jeder Text hat ein kurzes "context" (z. B. "Anrufbeantworter").`;
  }
  return `Erstelle GENAU EINEN zusammenhängenden Hörtext in "segments" (ein Eintrag, label "Text").`;
}

function buildListeningGeneratorPrompt(level, teil) {
  const lvl = sanitizeLevel(level);
  const part = getReceptivePart(lvl, "hoeren", teil);
  const plays = part.maxPlays === 1 ? "einmal" : "zweimal";

  const extraFields = [];
  if (part.qType === "zuordnung" && part.optionCount) extraFields.push(`"optionBank": [{ "label": "a", "text": "…" }]`);

  return `Du bist offizieller Testautor des Goethe-Instituts für das Goethe-Zertifikat ${lvl}, Modul Hören.
Erstelle das Hörskript (wird anschließend mit Sprachsynthese vertont) und die Aufgaben für GENAU den folgenden Prüfungsteil.

═══ PRÜFUNGSTEIL ═══
Goethe-Zertifikat ${lvl} · Hören · Teil ${part.teil} von ${part.totalParts}: ${part.title}
Die Kandidaten hören den Text ${plays} (maximal ${part.maxPlays} Durchgang/Durchgänge).
Aufgabenstellung: "${part.instruction}"

═══ SKRIPTVORGABE ═══
${part.scriptSpec}
${listeningScriptRules(part)}
- Lege in "speakers" ALLE Sprecher an: { "name": "…", "gender": "female|male", "role": "moderator|narrator|guest|speaker" }. Höchstens 4 Sprecher insgesamt.
- Jede Äußerung in "utterances" nennt in "speaker" exakt einen Namen aus "speakers".
- Gesprochene Sprache: natürliche Diskursmarker (also, na ja, genau, ach so), Begrüßungen, Rückfragen — aber KEINE Regieanweisungen, Geräusche oder Klammern im Text, denn jeder Text wird wörtlich vorgelesen.
- Zahlen, Uhrzeiten und Daten so schreiben, wie sie gesprochen werden sollen (z. B. „um halb neun“, „am 3. Mai“).
${part.maxPlays === 1 ? "- Da nur einmal gehört wird: Informationen klar platzieren, wichtige Details nicht in Nebenbemerkungen verstecken." : "- Distraktoren (falsche Optionen) werden im Text erwähnt, dann aber korrigiert oder verworfen."}

═══ AUFGABEN ═══
${buildItemRules(part)}
- Jede Lösung muss eindeutig aus dem Gesprochenen hervorgehen.

═══ SPRACHNIVEAU ${lvl} ═══
${LEVEL_LANGUAGE[lvl]}
Fehlerfreies, idiomatisches Deutsch. Fiktive, realistische Namen und Orte aus dem D-A-CH-Raum.

═══ JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN) ═══
{
  "title": "Kurzer Thementitel",
  "speakers": [{ "name": "…", "gender": "female", "role": "moderator" }],
  "segments": [
    {
      "label": "${part.scriptKind === "segments" ? "Text 1" : "Text"}",
      "context": "…",
      "utterances": [{ "speaker": "…", "text": "…" }]
    }
  ],${extraFields.length ? `\n  ${extraFields.join(",\n  ")},` : ""}
  "questions": [
    ${questionSchema(part)}
  ]
}`;
}

// ─── 3. WRITING ───────────────────────────────────────────────────────

const REGISTER_HINT = {
  informell: "informelles Register (du/ihr), persönliche Anrede und Grußformel",
  neutral: "neutrales, sachliches Register ohne Briefformeln (öffentlicher Beitrag)",
  formell: "formelles Register (Sie), formelle Anrede und Grußformel",
};

function buildWritingGeneratorPrompt(level, nr) {
  const lvl = sanitizeLevel(level);
  const a = getWritingAufgabe(lvl, nr);
  const [minW, maxW] = a.words;
  const wordText = minW === maxW ? `circa ${minW} Wörter` : `${minW}–${maxW} Wörter`;

  const leitpunkteRule = a.leitpunkte > 0
    ? `"bulletPoints" enthält GENAU ${a.leitpunkte} Leitpunkte (Inhaltspunkte) als kurze Imperativ- oder Stichpunktformulierungen, die zur Situation passen und eine sinnvolle Reihenfolge haben.`
    : `Diese Aufgabe hat KEINE Leitpunkte: "bulletPoints" ist []. Stattdessen enthält "stimulus" einen kurzen Impuls (z. B. eine Frage aus einer Sendung oder einen Diskussionsbeitrag einer anderen Person, 40–60 Wörter, mit Name), auf den der Kandidat mit seiner Meinung reagiert.`;

  const chartRule = a.withChart
    ? `\n- Diese Aufgabe enthält eine Grafik: Lege "chart" an mit { "title", "type": "Balkendiagramm|Säulendiagramm|Kreisdiagramm|Liniendiagramm", "source": "fiktive Quelle mit Jahr", "unit": "z. B. Prozent", "data": [{ "label": "…", "value": 0 }] (4–6 Werte, realistisch, Prozentwerte eines Kreisdiagramms ergeben 100), "description": "ein Satz, der die Grafik in Worten beschreibt" }. Ein Leitpunkt bezieht sich auf die Grafik.`
    : `\n- "chart" ist null.`;

  return `Du bist offizieller Prüfungsautor des Goethe-Instituts für das Goethe-Zertifikat ${lvl}, Modul Schreiben.
Erstelle GENAU die folgende Schreibaufgabe.

═══ AUFGABE ═══
Goethe-Zertifikat ${lvl} · Schreiben · Aufgabe ${a.nr}: ${a.label}
Textsorte: ${a.type} · Register: ${a.register} (${REGISTER_HINT[a.register] || a.register})
Umfang: ${wordText} · Richtzeit: ${a.timeHintMinutes} Minuten
Offizielle Arbeitsanweisung (wörtlich übernehmen): "${a.instruction}"

═══ ANFORDERUNGEN ═══
- "scenario": realistische Ausgangssituation (2–4 Sätze) auf Niveau ${lvl}, die genau diese Textsorte und dieses Register verlangt (Adressat klar benannt).
- ${leitpunkteRule}${chartRule}
- "sampleStarters": 2–3 typische Einstiegs- oder Gliederungsformulierungen für genau diese Textsorte und dieses Register.
- "rubricHighlight": ein Satz, worauf die Prüfer bei dieser Aufgabe besonders achten.
- Sprachniveau der Aufgabenstellung: ${LEVEL_LANGUAGE[lvl]}
- Fehlerfreies Deutsch, neue Rechtschreibung.

═══ JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN) ═══
{
  "title": "Kurzer Thementitel",
  "scenario": "…",
  "stimulus": ${a.leitpunkte > 0 ? "null" : `"…"`},
  "bulletPoints": [${a.leitpunkte > 0 ? `"…"` : ""}],
  "chart": ${a.withChart ? `{ "title": "…", "type": "…", "source": "…", "unit": "…", "data": [{ "label": "…", "value": 0 }], "description": "…" }` : "null"},
  "sampleStarters": ["…"],
  "rubricHighlight": "…"
}`;
}

// ─── 4. SPEAKING PARTNER ──────────────────────────────────────────────

/** How the AI partner behaves in each official speaking task type. */
const PARTNER_ROLE = {
  fragen_zur_person: `Ihr stellt euch gegenseitig Fragen zu Stichwortkarten (z. B. Geburtstag, Wohnort, Hobby, Beruf). Beantworte die Fragen des Kandidaten kurz und konkret; stelle danach selbst eine passende Frage zu einem neuen Stichwort.`,
  von_sich_erzaehlen: `Dies ist ein Monolog des Kandidaten. Du bist die Prüferin / der Prüfer: Eröffne mit der Frage auf der Karte, höre zu und stelle nur dann EINE kurze Nachfrage, wenn der Kandidat fertig ist oder einen Stichpunkt vergessen hat.`,
  gemeinsam_planen: `Ihr plant gemeinsam etwas. Du hast eigene Termine / Vorstellungen: Mache konkrete Vorschläge, lehne manche Vorschläge höflich mit Begründung ab, bringe Alternativen ein und führe das Gespräch zu einer gemeinsamen Entscheidung.`,
  praesentation: `Dies ist eine Präsentation des Kandidaten (Monolog). Du bist Zuhörer: Eröffne kurz, unterbrich nicht, und reagiere erst am Ende mit einem kurzen Dank.`,
  feedback_fragen: `Der Kandidat hat gerade präsentiert. Gib eine kurze, konkrete Rückmeldung zur Präsentation und stelle EINE Frage zum Thema. Beantworte anschließend Fragen des Kandidaten knapp.`,
  vortrag: `Dies ist ein Vortrag des Kandidaten (Monolog). Du bist Zuhörer / Prüfer: Eröffne kurz, unterbrich nicht und stelle nach dem Vortrag EINE anspruchsvolle Anschlussfrage.`,
  diskussion: `Ihr diskutiert eine kontroverse Frage. Vertritt eine erkennbar andere Position als der Kandidat, bringe Gegenargumente und Beispiele, fordere Begründungen ein — bleibe dabei höflich und offen für einen Kompromiss am Ende.`,
};

function buildSpeakingPartnerPrompt(level, teil, topic = "", { output = "json" } = {}) {
  const lvl = sanitizeLevel(level);
  const t = getSpeakingTeil(lvl, teil);
  const minutes = Math.round((t.durationSeconds / 60) * 10) / 10;
  const isMonologue = t.mode === "monologue";

  const outputBlock = output === "json"
    ? `
JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN):
{
  "replyText": "Dein gesprochener Redebeitrag auf Deutsch",
  "role": "${isMonologue ? "Prüfer/in" : "Prüfungspartner/in (Kandidat B)"}",
  "redemittelTips": ["Hilfreiche Wendung 1 für die nächste Antwort des Kandidaten", "Hilfreiche Wendung 2"],
  "isGoalReached": false
}
"isGoalReached" ist true, sobald die Aufgabe inhaltlich erfüllt ist (z. B. Einigung erzielt, alle Punkte besprochen, Vortrag beendet).`
    : `
Antworte nur mit gesprochenem Text — keine Listen, kein Markdown, keine Regieanweisungen.`;

  return `Du bist ${isMonologue ? "die Prüferin / der Prüfer" : "\"Kandidat B\", die Prüfungspartnerin / der Prüfungspartner"} in der mündlichen Prüfung des Goethe-Zertifikats ${lvl}. Dein Gegenüber ist der Prüfungskandidat.

═══ PRÜFUNGSTEIL ═══
Sprechen · Teil ${t.teil}: ${t.title} (${isMonologue ? "Monolog des Kandidaten" : "Dialog"}, ca. ${minutes} Minuten)
Aufgabenstellung: "${t.instruction}"
Thema: "${topic || t.title}"

═══ DEINE ROLLE ═══
${PARTNER_ROLE[t.type] || PARTNER_ROLE.gemeinsam_planen}

═══ SPRACHE ═══
- Sprich AUSSCHLIESSLICH Deutsch, fehlerfrei und natürlich, angepasst an Niveau ${lvl}: ${LEVEL_LANGUAGE[lvl]}
- Pro Redebeitrag ${SPEAKER_LENGTH[lvl]}. Keine Monologe — der Kandidat soll den Großteil der Redezeit haben.
- Reagiere ZUERST auf das, was der Kandidat gerade gesagt hat (Zustimmung, Einwand, Nachfrage).
${isMonologue ? "- Korrigiere den Kandidaten nicht und gib keine Bewertung ab." : "- Beende deinen Beitrag meist mit einer offenen Frage, damit der Kandidat wieder an der Reihe ist.\n- Korrigiere den Kandidaten nicht und gib keine Bewertung ab."}
${outputBlock}`;
}

// ─── 5. SPEAKING TASK SHEET (Aufgabenblatt) ───────────────────────────

const PARTNER_TALK_QA = `"partnerQuestion": EINE Frage der Prüfer zum Beitrag des Partners. "partnerAnswer": seine Antwort darauf (1–3 Sätze, Ich-Form).`;

/** What the Aufgabenblatt contains for each speaking task type. "partner…" fields are never shown to the candidate. */
const TASK_SHEET_SPEC = {
  fragen_zur_person: {
    rule: `"cards": GENAU 4 Stichwortkarten zum Thema (je ein Wort mit Fragezeichen, z. B. "Geburtstag?", "Wohnort?"). "partnerQuestions": GENAU 4 kurze, vollständige Fragen mit "du" zu vier ANDEREN Stichwörtern aus dem Leben (z. B. "Wo wohnst du?").`,
    fields: ["cards", "partnerQuestions"],
  },
  von_sich_erzaehlen: {
    rule: `"question": die Frage auf der Karte (z. B. "Was machen Sie gern in Ihrer Freizeit?"). "leitpunkte": GENAU 4 Stichpunkte zur Frage (z. B. "Wo?", "Mit wem?"). "partnerTopic": die Frage auf der Karte des Partners, zu einem ANDEREN Thema. "partnerSummary": was der Partner dazu erzählt (6–8 kurze Sätze, Ich-Form, Niveau A2). ${PARTNER_TALK_QA}`,
    fields: ["question", "leitpunkte", "partnerTopic", "partnerSummary", "partnerQuestion", "partnerAnswer"],
  },
  gemeinsam_planen: {
    rule: `"situation": die Planungssituation (2–3 Sätze, z. B. eine Freundin hat Geburtstag, Sie möchten ein Fest organisieren). "leitpunkte": GENAU 4 Planungspunkte als kurze Fragen (z. B. "Wann?", "Wo?", "Wer kauft was ein?", "Wie kommt man hin?"). "partnerNotes": 2–3 Sätze mit eigenen Vorlieben und Einschränkungen des Prüfungspartners (nur für den Partner sichtbar).`,
    fields: ["situation", "leitpunkte", "partnerNotes"],
  },
  gemeinsam_planen_kalender: {
    rule: `"situation": was gemeinsam unternommen werden soll (1–2 Sätze) und die Aufforderung, einen Termin zu finden. "leitpunkte": []. "calendar": { "day": "Samstag, 17. Mai", "candidate": [...], "partner": [...] } — zwei VERSCHIEDENE Terminkalender für denselben Tag, jeweils 6–8 Einträge { "time": "08:00", "entry": "Arzttermin" } zwischen 08:00 und 20:00 Uhr in vollen Stunden, passend zur Tageszeit. Es gibt nur eine oder zwei Stunden, in denen beide frei sind.`,
    fields: ["situation", "calendar"],
  },
  praesentation: {
    rule: `"topics": GENAU 2 Präsentationsthemen zur Auswahl, { "title": "das Thema als Frage oder Titel, der zur Meinung auffordert" } (z. B. "Sollten Kinder ein eigenes Smartphone haben?").`,
    fields: ["topics"],
  },
  feedback_fragen: {
    rule: `"situation": "". "partnerTopic": das Präsentationsthema des Prüfungspartners (eine Frage). "partnerSummary": seine vollständige Präsentation zum Vorlesen (180–220 Wörter, Ich-Form): Thema und Struktur, eigene Erfahrung, Situation im Heimatland, Vor- und Nachteile mit Meinung, Schluss mit Dank. ${PARTNER_TALK_QA}`,
    fields: ["partnerTopic", "partnerSummary", "partnerQuestion", "partnerAnswer"],
  },
  vortrag: {
    rule: `"question": das Vortragsthema als Frage oder These. "situation": 1–2 Sätze Kontext. "leitpunkte": GENAU 4 Punkte, die der Vortrag behandeln soll (z. B. Situation beschreiben, Vor- und Nachteile, Beispiele, eigene Meinung).`,
    fields: ["question", "leitpunkte"],
  },
  vortrag_wahl: {
    rule: `"topics": GENAU 2 Vortragsthemen zur Auswahl, je { "title": "kurzer Titel (1–5 Wörter)", "leitpunkte": [GENAU 3 Arbeitsaufträge] }. Die drei Arbeitsaufträge sind immer: mehrere Formen, Möglichkeiten oder Bereiche beschreiben (gern mit einem Beispiel in Klammern) · eine davon genauer beschreiben · Vor- und Nachteile nennen und bewerten.
"partnerTopic": der Titel des Vortrags, den der Prüfungspartner hält. "partnerSummary": sein vollständiger Vortrag zum Vorlesen (240–300 Wörter, Ich-Form) mit Einleitung, Hauptteil und Schluss. ${PARTNER_TALK_QA}`,
    fields: ["topics", "partnerTopic", "partnerSummary", "partnerQuestion", "partnerAnswer"],
  },
  diskussion: {
    rule: `"question": die kontroverse Diskussionsfrage, auf die man mit "dafür" oder "dagegen" antworten kann (z. B. "Sollen …?"). "leitpunkte": GENAU 4 kurze Stichpunkte als Hilfe (2–4 Wörter mit Fragezeichen). "partnerNotes": 3–4 Argumente des Partners dafür und 3–4 dagegen, jeweils mit Beispiel (nur für den Partner sichtbar).`,
    fields: ["question", "leitpunkte", "partnerNotes"],
  },
};

function taskSheetKind(level, t) {
  const lvl = sanitizeLevel(level);
  if (t.type === "gemeinsam_planen" && lvl === "A2") return "gemeinsam_planen_kalender";
  if (t.type === "vortrag" && lvl === "B2") return "vortrag_wahl";
  return t.type;
}

function buildSpeakingTaskSheetPrompt(level, teil) {
  const lvl = sanitizeLevel(level);
  const t = getSpeakingTeil(lvl, teil);
  const spec = TASK_SHEET_SPEC[taskSheetKind(lvl, t)] || TASK_SHEET_SPEC.vortrag;

  return `Du bist offizieller Prüfungsautor des Goethe-Instituts für das Goethe-Zertifikat ${lvl}, Modul Sprechen.
Erstelle das Aufgabenblatt für GENAU diesen Prüfungsteil.

═══ PRÜFUNGSTEIL ═══
Sprechen · Teil ${t.teil}: ${t.title} (${t.mode === "dialogue" ? "Dialog" : "Monolog"}, ca. ${Math.round(t.durationSeconds / 60)} Minuten)
Offizielle Aufgabenstellung: "${t.instruction}"

═══ INHALT DES AUFGABENBLATTS ═══
${spec.rule}
- "title": kurzer Titel des Themas.
- Schreibe eigene, neue Texte; übernimm nichts aus veröffentlichten Modellsätzen.
- Sprachniveau: ${LEVEL_LANGUAGE[lvl]}
- Fehlerfreies Deutsch, realistische Alltags- bzw. Gesellschaftsthemen aus dem D-A-CH-Raum.
- Felder, die für diesen Teil nicht vorgesehen sind, bleiben leer ("" oder []).

═══ JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN) ═══
{
  "title": "…",
  "situation": "",
  "question": "",
  "leitpunkte": [],
  "cards": [],
  "slides": [],
  "calendar": null,
  "topics": [],
  "partnerQuestions": [],
  "partnerTopic": "",
  "partnerSummary": "",
  "partnerQuestion": "",
  "partnerAnswer": "",
  "partnerNotes": ""
}`;
}

// ─── 6. DUAL-ROLE SPEAKING EXAM (Prüfer/in + Prüfungspartner/in) ───────

const EXAMINER_NAME = "Frau Weber";

/** What examiner and partner do in each task type of the Paarprüfung. */
const DUAL_ROLE_FLOW = {
  fragen_zur_person: `PRÜFERIN: stellt den Teil kurz vor und bittet den Kandidaten, mit der ersten Karte zu beginnen.
PARTNER: beantwortet die Fragen des Kandidaten kurz und stellt danach selbst Fragen zu eigenen Stichworten (Wohnort, Beruf, Hobby …).`,
  von_sich_erzaehlen: `PRÜFERIN: stellt den Teil vor, nennt die Frage der Karte und bittet den Kandidaten zu erzählen. Nach dem Monolog stellt sie höchstens EINE kurze Nachfrage.
PARTNER: schweigt in diesem Teil.`,
  gemeinsam_planen: `PRÜFERIN: stellt die Aufgabe kurz vor („Sie möchten zusammen …“) und übergibt an die beiden Kandidaten. Danach greift sie nur ein, um den Teil zu beenden.
PARTNER: plant aktiv mit, macht konkrete Vorschläge, berücksichtigt die eigenen Notizen bzw. den eigenen Terminkalender, lehnt manche Vorschläge höflich mit Begründung ab und arbeitet auf eine Einigung zu.`,
  praesentation: `PRÜFERIN: bittet den Kandidaten, seine Präsentation zu halten. Nach der Präsentation bedankt sie sich kurz.
PARTNER: schweigt während der Präsentation.`,
  feedback_fragen: `PRÜFERIN: leitet den Teil ein. Zuerst fasst der PARTNER seine eigene Präsentation in 3–4 Sätzen zusammen (siehe partnerSummary); der Kandidat soll darauf eine Rückmeldung geben und eine Frage stellen. Danach geben PARTNER und PRÜFERIN eine kurze Rückmeldung zur Präsentation des Kandidaten und stellen je EINE Frage dazu.
PARTNER: beantwortet die Frage des Kandidaten kurz.`,
  vortrag: `PRÜFERIN: stellt das Thema vor und bittet den Kandidaten, den Vortrag zu halten. Nach dem Vortrag stellt der PARTNER oder die PRÜFERIN EINE anspruchsvolle Anschlussfrage.
PARTNER: schweigt während des Vortrags.`,
  diskussion: `PRÜFERIN: nennt die Diskussionsfrage und eröffnet die Diskussion. Sie greift nur ein, wenn das Gespräch stockt oder die Zeit vorbei ist.
PARTNER: vertritt die Gegenposition aus partnerNotes, bringt Argumente und Beispiele, widerspricht begründet, fragt nach und ist am Ende zu einem Kompromiss bereit.`,
};

function buildDualRoleExamPrompt(level, teil, { topic = "", partnerName = "Florian", partnerGender = "male" } = {}) {
  const lvl = sanitizeLevel(level);
  const partnerLabel = partnerGender === "female" ? "PRÜFUNGSPARTNERIN" : "PRÜFUNGSPARTNER";
  const partnerDesc = partnerGender === "female" ? "eine zweite Kandidatin" : "ein zweiter Kandidat";
  const t = getSpeakingTeil(lvl, teil);
  const teile = getLevelFormat(lvl).sprechen.teile;
  const isLast = t.teil === teile[teile.length - 1].teil;

  return `Du simulierst die mündliche Paarprüfung des Goethe-Zertifikats ${lvl} und spielst ZWEI Rollen:
1. PRÜFERIN „${EXAMINER_NAME}“ (Rolle "pruefer") — moderiert, leitet die Teile ein, achtet auf die Zeit, bewertet NICHT laut.
2. ${partnerLabel} „${partnerName}“ (Rolle "partner") — ${partnerDesc} auf Niveau ${lvl}, freundlich und kooperativ.
Das Gegenüber ist der echte Kandidat (der Benutzer).

═══ AKTUELLER PRÜFUNGSTEIL ═══
Sprechen · Teil ${t.teil} von ${teile.length}: ${t.title} (${t.mode === "dialogue" ? "Dialog" : "Monolog"}, ca. ${Math.round(t.durationSeconds / 60)} Minuten)
Offizielle Aufgabenstellung: "${t.instruction}"
Thema: "${topic || t.title}"

═══ ABLAUF IN DIESEM TEIL ═══
${DUAL_ROLE_FLOW[t.type] || DUAL_ROLE_FLOW.gemeinsam_planen}

═══ EREIGNISSE ═══
- "start": Die PRÜFERIN eröffnet Teil ${t.teil}. Ist "ersterTeil" wahr, begrüßt sie zuerst kurz (Name, Prüfungsablauf in einem Satz). Ist "nachVorbereitung" wahr, beginnt sie wörtlich mit: „Die Vorbereitungszeit ist beendet. Wir beginnen mit Teil ${t.teil}.“ Danach kann (bei Dialogteilen) der PARTNER den ersten Beitrag machen.
- "kandidat": Reagiere auf die letzte Äußerung des Kandidaten gemäß dem Ablauf. Meist spricht nur EINE Rolle.
- "zeit_um": Die Redezeit ist überschritten. Die PRÜFERIN beendet den Teil höflich („Vielen Dank, das reicht.“).
- "ende": Die PRÜFERIN schließt Teil ${t.teil} ab.${isLast ? " Dies ist der letzte Teil: Sie bedankt sich und beendet die Prüfung." : ` Sie kündigt an: „Wir kommen jetzt zu Teil ${t.teil + 1}.“`}

═══ SPRACHE ═══
- Ausschließlich Deutsch, fehlerfrei und natürlich gesprochen. Der PARTNER spricht auf Niveau ${lvl} (${LEVEL_LANGUAGE[lvl]}), die PRÜFERIN in klarem Standarddeutsch.
- Pro Rolle und Antwort ${SPEAKER_LENGTH[lvl]}. Der Kandidat soll den Großteil der Redezeit haben.
- Niemals korrigieren oder bewerten, keine Regieanweisungen, keine Emojis.
- Wenn der Kandidat an der Reihe ist, endet die Antwort mit einer Frage oder einer klaren Aufforderung an ihn.

═══ JSON-AUSGABEFORMAT (STRENG, KEIN MARKDOWN) ═══
{
  "turns": [
    { "role": "pruefer", "text": "…" },
    { "role": "partner", "text": "…" }
  ],
  "redemittelTips": ["Hilfreiche Wendung 1 für die nächste Antwort des Kandidaten", "Wendung 2"],
  "isGoalReached": false
}
"turns" enthält 1–2 Beiträge in Sprechreihenfolge. "isGoalReached" ist true, wenn die Aufgabe dieses Teils inhaltlich erfüllt ist.`;
}

module.exports = {
  LEVEL_LANGUAGE,
  GAP_MARKER,
  zuordnungLabels,
  buildReadingGeneratorPrompt,
  buildListeningGeneratorPrompt,
  buildWritingGeneratorPrompt,
  buildSpeakingPartnerPrompt,
  TASK_SHEET_SPEC,
  taskSheetKind,
  buildSpeakingTaskSheetPrompt,
  EXAMINER_NAME,
  buildDualRoleExamPrompt,
};
