// Goethe guides, batch 2 (12 December 2026). Built by scripts/build-guides.cjs.
// Format facts checked against: B1 and B2 Modellsatz Erwachsene, Durchführungsbestimmungen
// A2/B1/B2 (1 Sept 2025) and the C1 Handbuch (Goethe-Institut, 2024).
const DATE = "2026-12-12";
const EN = { lang: "en", date: DATE, dateLabel: "12 December 2026", disclaimer: "BandLogic is an independent practice tool and is not affiliated with or endorsed by the Goethe-Institut. Formats can change; always check the current exam rules on the Goethe-Institut website before your exam. AI scores are estimates, not official results." };
const DE = { lang: "de", date: DATE, dateLabel: "12. Dezember 2026", disclaimer: "BandLogic ist ein unabhängiges Übungsangebot und steht in keiner Verbindung zum Goethe-Institut. Prüfungsformate können sich ändern – prüfen Sie vor der Prüfung die aktuellen Informationen auf der Website des Goethe-Instituts. KI-Bewertungen sind Schätzungen, keine offiziellen Ergebnisse." };
const B2_MODEL = ["Goethe-Institut: B2 Modellsatz (PDF)", "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf"];
const B2_RULES = ["Goethe-Institut: B2 Durchführungsbestimmungen (PDF)", "https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B2.pdf"];
const B1_MODEL = ["Goethe-Institut: B1 Modellsatz (PDF)", "https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf"];
const B1_RULES = ["Goethe-Institut: B1 Durchführungsbestimmungen (PDF)", "https://www.goethe.de/pro/relaunch/prf/de/Durchfuehrungsbestimmungen_B1.pdf"];
const table = (head, rows) => `
      <div class="table-wrap">
        <table>
          <thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
${rows.map((r) => `            <tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;

module.exports = [
  // ───────────── Goethe B2 exam ─────────────
  {
    ...EN,
    slug: "goethe-b2-exam",
    title: "Goethe B2 Exam: Every Teil, Timing, Points and Pass Mark | BandLogic",
    description: "The Goethe-Zertifikat B2 exam in detail: all five reading parts, four listening parts, both writing tasks and the pair speaking exam, with timing, how often you hear each recording and how points are converted.",
    h1: "The Goethe B2 exam: every Teil, timing, points and pass mark",
    kicker: "German · Goethe-Zertifikat B2",
    minutes: 9,
    about: ["Goethe-Zertifikat B2", "German B2 exam"],
    lead: "The Goethe-Zertifikat B2 has <strong>four modules: Lesen, Hören, Schreiben and Sprechen</strong>. Each one is worth 100 points and you pass it with 60. You can take and repeat the modules separately. The descriptions below follow the Goethe-Institut's own B2 practice exam.",
    facts: [
      ["Lesen", "65 min · 5 Teile · 30 items"],
      ["Hören", "About 40 min · 4 Teile · 30 items"],
      ["Schreiben", "75 min · 2 texts (about 150 and 100 words)"],
      ["Sprechen", "About 15 min in pairs, plus 15 min preparation"],
      ["Pass mark", "60 of 100 points in each module"],
      ["In Lesen and Hören", "18 of 30 correct answers = 60 points"],
    ],
    toc: [["lesen", "Lesen"], ["hoeren", "Hören"], ["schreiben", "Schreiben"], ["sprechen", "Sprechen"], ["points", "How points are converted"], ["b1b2", "What changes from B1 to B2"]],
    body: `
      <h2 id="lesen">Lesen: 65 minutes, 30 items</h2>${table(["Teil", "Text", "Task", "Items", "Suggested time"], [
        ["1", "Four people write about one topic in a forum", "Which person does each statement fit? People can be chosen more than once", "9", "18 min"],
        ["2", "A magazine article with gaps", "Put the missing sentences back. Two sentences are left over", "6", "12 min"],
        ["3", "A newspaper article", "Choose a, b or c", "6", "12 min"],
        ["4", "Short opinions on one topic", "Match each opinion to a heading. One opinion doesn't fit", "6", "12 min"],
        ["5", "Rules, such as a university's study regulations", "Match headings to the paragraphs. Several headings aren't needed", "3", "6 min"],
      ])}
      <p><strong>Tip for Teil 2:</strong> look at the words just before and after each gap. <em>Deshalb, dieser, dort, außerdem</em> and pronouns such as <em>sie</em> or <em>ihn</em> must refer to something, and that usually decides the answer.</p>
      <p><strong>Tip for Teil 5:</strong> it's worth only three items, so keep it to six minutes. Read the headings first, then look for the matching idea in each paragraph, not the matching word.</p>

      <h2 id="hoeren">Hören: about 40 minutes, 30 items</h2>${table(["Teil", "Recording", "Task", "Items", "Played"], [
        ["1", "Five short conversations and statements", "One Richtig/Falsch and one a/b/c question each", "10", "<strong>once</strong>"],
        ["2", "A radio interview with a researcher or expert", "a, b or c", "6", "<strong>twice</strong>"],
        ["3", "A radio discussion with several people", "Who says it?", "6", "<strong>once</strong>"],
        ["4", "A short talk", "a, b or c", "8", "<strong>twice</strong>"],
      ])}
      <p>You get time to read the questions before each Teil: 60 seconds before Teil 3 and 90 seconds before Teil 4 in the practice exam. In Teil 3, use it to write down who the three speakers are and what role each one has.</p>

      <h2 id="schreiben">Schreiben: 75 minutes, two texts</h2>${table(["Teil", "Text", "Length", "Suggested time", "Points"], [
        ["1", "A forum post giving your opinion, with four content points", "about 150 words", "50 min", "60"],
        ["2", "A message in a work situation, for example to your manager, with four content points", "about 100 words", "25 min", "40"],
      ])}
      <p>If you write less than half of the required words, or miss the topic, the task is marked 0. Phrases and full model texts are in the <a href="/blog/goethe-b2-schreiben.html">Goethe B2 Schreiben guide</a>.</p>

      <h2 id="sprechen">Sprechen: about 15 minutes in pairs</h2>
      <ul>
        <li><strong>Teil 1, Vortrag halten:</strong> you choose one of two topics and talk for about 4 minutes, then answer questions from your partner and the examiners.</li>
        <li><strong>Teil 2, Diskussion führen:</strong> you and your partner discuss a controversial question for about 5 minutes and say at the end whether you are for or against it.</li>
      </ul>
      <p>You have 15 minutes to prepare both parts and may take your notes into the exam, but you should speak freely. See <a href="/blog/goethe-b2-sprechen.html">Goethe B2 Sprechen (in German)</a> for structure and phrases.</p>

      <h2 id="points">How points are converted</h2>
      <p>In Lesen and Hören, every correct answer is one point out of 30. The result is multiplied by 3.33 and rounded.</p>${table(["Correct answers", "30", "27", "24", "21", "18", "17"], [
        ["<strong>Points</strong>", "100", "90", "80", "70", "60 (pass)", "57 (fail)"],
      ])}

      <h2 id="b1b2">What changes from B1 to B2</h2>
      <ul>
        <li><strong>Listening is harder at the start.</strong> At B1 you hear Teil 1 twice. At B2 you hear it once.</li>
        <li><strong>Reading tests structure.</strong> The sentence-gap task doesn't exist at B1.</li>
        <li><strong>Writing needs an argument.</strong> You must give reasons, alternatives and advantages, not only describe.</li>
        <li><strong>Speaking needs a position.</strong> Planning an event together is replaced by a discussion in which you defend a view.</li>
      </ul>`,
    cta: { title: "Prepare for Goethe B2", text: "BandLogic marks your B2 writing with the official criteria, lists every mistake with a rule in German and English, and lets you practise the Vortrag and the discussion with an AI partner.", button: "Start B2 practice →" },
    faq: [
      ["How long is the Goethe B2 exam?", "Lesen 65 minutes, Hören about 40 minutes, Schreiben 75 minutes and Sprechen about 15 minutes for two candidates, plus 15 minutes of preparation."],
      ["What is the pass mark for Goethe B2?", "60 out of 100 points in each module. In Lesen and Hören that means 18 of 30 correct answers."],
      ["Can I repeat only one module?", "Yes. B2 is modular, so you can take and repeat Lesen, Hören, Schreiben and Sprechen separately."],
      ["How often do you hear the recordings in B2?", "Teil 1 and Teil 3 are played once. Teil 2 and Teil 4 are played twice."],
      ["Can I use a dictionary?", "No. Dictionaries and phones are not allowed."],
    ],
    sources: [B2_MODEL, B2_RULES],
  },

  // ───────────── Goethe B2 Schreiben ─────────────
  {
    ...EN,
    slug: "goethe-b2-schreiben",
    title: "Goethe B2 Schreiben: Model Forum Post, Model Message and Phrases | BandLogic",
    description: "Goethe B2 Schreiben step by step: how the two tasks are marked, a structure for the forum post, two complete model texts in German, useful phrases and the mistakes that cost points.",
    h1: "Goethe B2 Schreiben: model texts, structure and phrases",
    kicker: "German · Goethe-Zertifikat B2 · Schreiben",
    minutes: 9,
    about: ["Goethe-Zertifikat B2", "Schreiben", "German writing exam"],
    lead: "In B2 Schreiben you have <strong>75 minutes for two texts</strong>: a forum post with your opinion (about 150 words) and a message in a work situation (about 100 words). Both have <strong>four content points</strong>, and covering all four properly is the first thing examiners check.",
    facts: [
      ["Teil 1", "Forum post · about 150 words · 50 min · 60 points"],
      ["Teil 2", "Message · about 100 words · 25 min · 40 points"],
      ["Content points", "Four in each task"],
      ["Criteria", "Erfüllung, Kohärenz, Wortschatz, Strukturen"],
      ["0 points", "If you miss the topic or write under half the words"],
    ],
    toc: [["marking", "How it is marked"], ["teil1", "Teil 1: forum post"], ["teil2", "Teil 2: message"], ["phrases", "Phrases"], ["mistakes", "Mistakes that cost points"]],
    body: `
      <h2 id="marking">How it is marked</h2>${table(["Criterion", "What the examiner checks", "Teil 1", "Teil 2"], [
        ["Erfüllung", "All four points covered in enough detail, right tone for the reader", "14", "10"],
        ["Kohärenz", "Introduction and ending, logical order, sentences well connected", "14", "10"],
        ["Wortschatz", "Range and precision of vocabulary", "16", "10"],
        ["Strukturen", "Range and accuracy of grammar and spelling", "16", "10"],
      ])}
      <p>Each criterion gets a grade from A to E. For an A in Erfüllung, all four points must be handled fully. A single sentence for a point usually isn't enough.</p>

      <h2 id="teil1">Teil 1: the forum post</h2>
      <p>The four points typically ask you to give your opinion, name reasons, suggest alternatives and describe advantages or disadvantages. The order on the sheet already works, so use it.</p>
      <ol>
        <li><strong>Introduction</strong> (1–2 sentences): lead into the topic.</li>
        <li><strong>One short paragraph per point</strong> (2–3 sentences each).</li>
        <li><strong>Conclusion</strong> (1 sentence): repeat your position in new words.</li>
      </ol>
      <p><em>Practice task: Write a forum post about working from home. Give your opinion on it · say why it has become so common · suggest other ways to make working hours flexible · name advantages of these.</em></p>
      <blockquote lang="de">
        <p>In letzter Zeit wird viel darüber diskutiert, ob Beschäftigte weiterhin von zu Hause arbeiten sollten. Ich halte das Homeoffice grundsätzlich für sinnvoll, allerdings nicht an fünf Tagen pro Woche, weil der persönliche Kontakt im Team sonst verloren geht.</p>
        <p>Dass diese Arbeitsform so verbreitet ist, hat mehrere Gründe. Einerseits ermöglicht die Technik heute Besprechungen per Video, andererseits sparen viele Menschen dadurch lange Arbeitswege und können sich ihren Tag freier einteilen.</p>
        <p>Es gibt jedoch auch andere Möglichkeiten, die Arbeit flexibler zu gestalten. So könnten Firmen zum Beispiel Gleitzeit anbieten oder die Arbeitszeit auf vier Tage verteilen, wenn die Aufgaben das erlauben.</p>
        <p>Der größte Vorteil dieser Modelle besteht darin, dass die Kollegen sich weiterhin regelmäßig treffen. Außerdem lassen sich Beruf und Privatleben klarer trennen, was vielen zu Hause schwerfällt.</p>
        <p>Zusammenfassend bin ich der Meinung, dass eine Mischung aus Homeoffice und Büro die beste Lösung für alle Beteiligten ist.</p>
      </blockquote>
      <p><strong>Why it works:</strong> each paragraph answers one point, the connectors vary (<em>allerdings, einerseits … andererseits, jedoch, außerdem</em>), and it uses B2 structures such as <em>lassen sich … trennen</em> and <em>besteht darin, dass</em>.</p>

      <h2 id="teil2">Teil 2: the message</h2>
      <p>You write to someone you address with <em>Sie</em>, often a manager. The points aren't necessarily in the best order: the practice exam tells you to find a suitable order yourself. A safe one is: understanding → problem → details → suggestion.</p>
      <p><em>Practice task: You can't attend a training course that your manager booked for you. Apologise · explain why · show that the course matters to you · suggest a solution.</em></p>
      <blockquote lang="de">
        <p>Sehr geehrte Frau Brandt,</p>
        <p>vielen Dank, dass Sie mich für die Fortbildung am 14. März angemeldet haben. Leider muss ich Ihnen mitteilen, dass ich an diesem Tag nicht teilnehmen kann. Dafür möchte ich mich entschuldigen.</p>
        <p>Der Grund ist, dass ich am selben Tag einen Termin im Krankenhaus habe, der sich nicht verschieben lässt.</p>
        <p>Die Fortbildung ist mir trotzdem sehr wichtig, da ich die neuen Programme täglich bei meiner Arbeit brauche. Deshalb wollte ich fragen, ob ich stattdessen den Kurs im April besuchen könnte. Falls dort kein Platz mehr frei ist, würde ich die Unterlagen gern selbstständig durcharbeiten.</p>
        <p>Ich hoffe auf Ihr Verständnis und danke Ihnen im Voraus.</p>
        <p>Mit freundlichen Grüßen<br />Samir Haddad</p>
      </blockquote>

      <h2 id="phrases">Phrases</h2>${table(["Purpose", "German"], [
        ["Opening a topic", "In letzter Zeit wird viel darüber diskutiert, ob … · Das Thema … betrifft uns alle."],
        ["Opinion", "Ich halte … für sinnvoll. · Ich bin der Überzeugung, dass …"],
        ["Reasons", "Das liegt vor allem daran, dass … · Ein weiterer Grund ist …"],
        ["Alternatives", "Statt … könnte man … · Eine andere Möglichkeit wäre, … zu …"],
        ["Advantages", "Der größte Vorteil besteht darin, dass … · Davon profitieren vor allem …"],
        ["Limiting", "allerdings · jedoch · zwar …, aber · trotz (+ Genitiv)"],
        ["Polite request", "Wäre es möglich, dass …? · Ich wäre Ihnen dankbar, wenn …"],
        ["Conclusion", "Zusammenfassend bin ich der Meinung, dass …"],
      ])}

      <h2 id="mistakes">Mistakes that cost points</h2>
      <ol>
        <li><strong>Leaving out a point,</strong> or mentioning it in half a sentence.</li>
        <li><strong>E-mail greetings in the forum post.</strong> Teil 1 doesn't need "Sehr geehrte Damen und Herren".</li>
        <li><strong>Verb position after two connectors:</strong> "Ich denke, dass wenn man …" is hard to control. Split it into two sentences.</li>
        <li><strong>deshalb + verb:</strong> "Deshalb ich finde" → "Deshalb finde ich".</li>
        <li><strong>trotz / trotzdem / obwohl:</strong> <em>trotz</em> needs a noun, <em>obwohl</em> a subordinate clause, <em>trotzdem</em> a main clause.</li>
        <li><strong>Missing commas</strong> before <em>dass, weil, ob</em> and relative clauses.</li>
        <li><strong>Only simple sentences.</strong> Correct A2 German won't reach the B2 level for Strukturen.</li>
      </ol>`,
    cta: { title: "Get your B2 texts marked", text: "BandLogic marks both B2 writing tasks on Erfüllung, Kohärenz, Wortschatz and Strukturen and lists every mistake with a simple rule.", button: "Practise B2 Schreiben →" },
    faq: [
      ["How many words do I need in Goethe B2 Schreiben?", "About 150 words in Teil 1 and about 100 in Teil 2. With less than half of that, the task is marked 0."],
      ["How should I divide the 75 minutes?", "The practice exam suggests 50 minutes for Teil 1 and 25 minutes for Teil 2. Keep five minutes of each to check verbs and endings."],
      ["How is Goethe B2 Schreiben scored?", "Teil 1 is worth 60 points and Teil 2 is worth 40. You need 60 of 100 to pass the module."],
      ["Do I need to follow the order of the content points?", "In Teil 2 you're told to find a suitable order yourself. In Teil 1 the given order usually works well."],
    ],
    sources: [B2_MODEL],
  },

  // ───────────── Goethe B2 Sprechen (German) ─────────────
  {
    ...DE,
    slug: "goethe-b2-sprechen",
    title: "Goethe B2 Sprechen: Vortrag und Diskussion mit Beispiel und Redemitteln | BandLogic",
    description: "Goethe B2 Sprechen üben: Aufbau des Vortrags mit Beispiel, Ablauf der Diskussion, Redemittel für Zustimmung und Widerspruch, Themen zum Üben und Tipps für die 15 Minuten Vorbereitung.",
    h1: "Goethe B2 Sprechen: Vortrag und Diskussion",
    kicker: "Deutsch · Goethe-Zertifikat B2 · Sprechen",
    minutes: 8,
    about: ["Goethe-Zertifikat B2", "Mündliche Prüfung", "Deutsch als Fremdsprache"],
    lead: "Die mündliche Prüfung B2 hat <strong>zwei Teile</strong>: Sie halten einen kurzen <strong>Vortrag</strong> und führen danach mit Ihrer Partnerin oder Ihrem Partner eine <strong>Diskussion</strong>. Die Paarprüfung dauert etwa 15 Minuten. Vorher haben Sie 15 Minuten Zeit, um beide Teile vorzubereiten.",
    facts: [
      ["Dauer", "ca. 15 Minuten zu zweit"],
      ["Vorbereitung", "15 Minuten für beide Teile"],
      ["Teil 1", "Vortrag, ca. 4 Minuten pro Person, danach Fragen"],
      ["Teil 2", "Diskussion, ca. 5 Minuten zusammen"],
      ["Bestanden", "ab 60 von 100 Punkten"],
    ],
    toc: [["vorbereitung", "Die 15 Minuten Vorbereitung"], ["teil1", "Teil 1: Vortrag halten"], ["fragen", "Fragen stellen und beantworten"], ["teil2", "Teil 2: Diskussion führen"], ["themen", "Themen zum Üben"], ["fehler", "Typische Fehler"]],
    body: `
      <h2 id="vorbereitung">Die 15 Minuten Vorbereitung</h2>
      <ul>
        <li><strong>1 Minute:</strong> Wählen Sie eines der beiden Vortragsthemen. Nehmen Sie das, zu dem Ihnen sofort Beispiele einfallen.</li>
        <li><strong>9 Minuten:</strong> Notieren Sie Stichwörter zum Vortrag, keine ganzen Sätze.</li>
        <li><strong>5 Minuten:</strong> Sammeln Sie für die Diskussion je zwei Argumente dafür und dagegen.</li>
      </ul>
      <p>Die Notizen dürfen Sie mitnehmen. Sie sollen aber frei sprechen und nicht ablesen.</p>

      <h2 id="teil1">Teil 1: Vortrag halten</h2>
      <p>Auf dem Aufgabenblatt stehen drei Punkte: mehrere Möglichkeiten beschreiben, eine davon genauer beschreiben, Vor- und Nachteile nennen und bewerten. Dazu kommen Einleitung und Schluss.</p>${table(["Abschnitt", "Zeit", "Redemittel"], [
        ["Einleitung", "30 Sek.", "Ich spreche heute über das Thema … · Zuerst möchte ich …, danach gehe ich auf … ein."],
        ["Mehrere Möglichkeiten", "60 Sek.", "Es gibt verschiedene Möglichkeiten, … zu … · Eine davon ist … · Darüber hinaus …"],
        ["Eine Möglichkeit genauer", "60 Sek.", "Besonders interessant finde ich … · Das bedeutet konkret, dass …"],
        ["Vor- und Nachteile", "60 Sek.", "Dafür spricht, dass … · Ein Nachteil ist allerdings … · Meiner Ansicht nach überwiegen …"],
        ["Schluss", "30 Sek.", "Abschließend lässt sich sagen, dass … · Vielen Dank fürs Zuhören. Haben Sie Fragen?"],
      ])}
      <blockquote>
        <p><strong>Beispiel (Anfang eines Vortrags zum Thema „Umweltfreundlich reisen“):</strong></p>
        <p>„Ich spreche heute über das Thema ‚Umweltfreundlich reisen‘. Zuerst stelle ich einige Möglichkeiten vor, danach gehe ich genauer auf Reisen mit dem Nachtzug ein, und zum Schluss nenne ich Vor- und Nachteile.</p>
        <p>Es gibt verschiedene Möglichkeiten, im Urlaub die Umwelt zu schonen. Man kann zum Beispiel in der eigenen Region bleiben, mit dem Fahrrad reisen oder statt des Flugzeugs den Zug nehmen. Besonders interessant finde ich den Nachtzug. Das bedeutet konkret, dass man abends einsteigt, im Zug schläft und am Morgen ausgeruht in einer anderen Stadt ankommt …“</p>
      </blockquote>

      <h2 id="fragen">Fragen stellen und beantworten</h2>
      <p>Nach dem Vortrag stellen Ihnen die anderen Fragen, und auch Sie stellen Ihrer Partnerin oder Ihrem Partner eine Frage. Hören Sie deshalb aufmerksam zu und notieren Sie ein Stichwort.</p>
      <ul>
        <li>Sie haben gesagt, dass … Können Sie das genauer erklären?</li>
        <li>Wie ist das in Ihrem Heimatland?</li>
        <li>Das ist eine gute Frage. Ich denke, …</li>
        <li>Entschuldigung, meinen Sie damit, dass …?</li>
      </ul>

      <h2 id="teil2">Teil 2: Diskussion führen</h2>
      <p>Sie diskutieren über eine strittige Frage, tauschen Argumente aus, reagieren aufeinander und fassen am Ende zusammen, ob Sie dafür oder dagegen sind. Auf dem Blatt stehen einige Stichpunkte als Hilfe.</p>${table(["Funktion", "Redemittel"], [
        ["Standpunkt nennen", "Ich bin eindeutig dafür, dass … · Ich sehe das eher kritisch, weil …"],
        ["Zustimmen", "Da gebe ich Ihnen recht. · Das ist ein überzeugendes Argument."],
        ["Teilweise zustimmen", "Das stimmt zwar, aber … · Grundsätzlich ja, allerdings …"],
        ["Widersprechen", "Da bin ich anderer Meinung. · Das sehe ich nicht so, denn …"],
        ["Nachfragen", "Wie meinen Sie das genau? · Was würden Sie stattdessen vorschlagen?"],
        ["Zusammenfassen", "Wir sind uns also einig, dass … · Ich bleibe dabei, dass …"],
      ])}
      <blockquote><strong>Beispiel zur Frage „Sollte der öffentliche Nahverkehr kostenlos sein?“</strong><br />A: „Ich bin eindeutig dafür, weil dann viel mehr Menschen auf das Auto verzichten würden.“<br />B: „Das stimmt zwar, aber irgendjemand muss Busse und Bahnen bezahlen. Wie stellen Sie sich die Finanzierung vor?“<br />A: „Das ist ein wichtiger Punkt. Man könnte zum Beispiel die Parkgebühren erhöhen.“<br />B: „Grundsätzlich finde ich das gut, allerdings wäre es für Menschen auf dem Land ungerecht, denn dort fährt oft gar kein Bus.“</blockquote>
      <p>Das Wichtigste ist, dass Sie auf das Argument der anderen Person <strong>eingehen</strong>, bevor Sie Ihr eigenes nennen.</p>

      <h2 id="themen">Themen zum Üben</h2>
      <p>Diese Themen sind zum Üben gedacht und stammen nicht aus echten Prüfungen.</p>
      <p><strong>Vortrag:</strong></p>
      <ul><li>Sprachen lernen im Erwachsenenalter</li><li>Wohnen in der Großstadt</li><li>Umgang mit Stress im Beruf</li><li>Ehrenamtliche Arbeit</li><li>Neue Formen des Einkaufens</li></ul>
      <p><strong>Diskussion:</strong></p>
      <ul><li>Sollten Smartphones an Schulen verboten werden?</li><li>Sollte es für alle eine Vier-Tage-Woche geben?</li><li>Sollten Museen kostenlos sein?</li><li>Sollten Innenstädte autofrei werden?</li><li>Sollte man Lebensmittel mit viel Zucker höher besteuern?</li></ul>

      <h2 id="fehler">Typische Fehler</h2>
      <ol>
        <li><strong>Den Vortrag auswendig aufsagen.</strong> Das klingt unnatürlich, und bei Nachfragen kommt man ins Stocken.</li>
        <li><strong>Einen Punkt vergessen.</strong> Haken Sie die Punkte auf Ihrem Notizzettel ab.</li>
        <li><strong>In der Diskussion nur zustimmen.</strong> Ohne Gegenargument entsteht kein Gespräch.</li>
        <li><strong>Zu lange allein sprechen.</strong> Geben Sie das Wort weiter: „Wie sehen Sie das?“</li>
        <li><strong>Verbstellung nach „weil“ und „dass“:</strong> „…, weil das <s>ist wichtig</s>“ → „…, weil das wichtig ist“.</li>
      </ol>`,
    cta: { title: "B2 Sprechen mit KI üben", text: "In BandLogic bekommen Sie ein Aufgabenblatt, 15 Minuten Vorbereitung und einen KI-Partner für die Diskussion. Danach sehen Sie Ihre Punkte und alle Fehler mit Korrektur.", button: "B2 Sprechen üben →" },
    faq: [
      ["Wie lange dauert die mündliche Prüfung B2?", "Etwa 15 Minuten für zwei Personen. Davor haben Sie 15 Minuten Vorbereitungszeit."],
      ["Wie lang muss der Vortrag sein?", "Etwa vier Minuten. Danach beantworten Sie Fragen."],
      ["Kann ich das Thema auswählen?", "Beim Vortrag ja: Sie wählen eines von zwei Themen. Das Diskussionsthema ist vorgegeben."],
      ["Muss ich meine echte Meinung sagen?", "Nein. Bewertet wird Ihre Sprache und wie Sie argumentieren, nicht Ihre Meinung."],
      ["Darf ich meine Notizen benutzen?", "Ja, aber nur als Stütze. Sie sollen frei sprechen."],
    ],
    sources: [B2_MODEL],
  },

  // ───────────── Goethe C1 (format since 2024) ─────────────
  {
    ...EN,
    slug: "goethe-c1-exam",
    title: "Goethe C1 Exam: The New Format Since 2024 Explained | BandLogic",
    description: "The Goethe-Zertifikat C1 changed on 1 January 2024. All parts of the current exam with items, timing and points, what is different from the old C1, and how to spot outdated practice material.",
    h1: "The Goethe C1 exam: the format since 2024",
    kicker: "German · Goethe-Zertifikat C1",
    minutes: 8,
    about: ["Goethe-Zertifikat C1", "German C1 exam"],
    lead: "The Goethe-Zertifikat C1 was <strong>replaced by a new version on 1 January 2024</strong>. It kept its name, so a lot of books and websites still describe the old exam. The current C1 is <strong>modular</strong>: you can take Lesen, Hören, Schreiben and Sprechen separately, and you need 60 of 100 points in each.",
    facts: [
      ["Lesen", "65 min · 4 Teile · 30 items"],
      ["Hören", "About 40 min · 4 Teile · 30 items"],
      ["Schreiben", "75 min · 2 texts (about 230 and 120 words)"],
      ["Sprechen", "About 20 min in pairs, plus 20 min preparation"],
      ["Pass mark", "60 of 100 points in each module"],
      ["Valid since", "1 January 2024"],
    ],
    toc: [["old", "How to spot old material"], ["lesen", "Lesen"], ["hoeren", "Hören"], ["schreiben", "Schreiben"], ["sprechen", "Sprechen"], ["prepare", "How to prepare"]],
    body: `
      <h2 id="old">How to spot old practice material</h2>
      <p>The old C1 could be taken until 31 December 2023. Your material is out of date if:</p>
      <ul>
        <li>it says Lesen takes 70 minutes or Schreiben takes 80 minutes,</li>
        <li>Hören has only two parts,</li>
        <li>it treats the exam as one block that you pass or fail as a whole.</li>
      </ul>
      <p>Old texts are still good for vocabulary. Just don't use them for timing or to learn the task types.</p>

      <h2 id="lesen">Lesen: 65 minutes, 30 items</h2>${table(["Teil", "Text", "Task", "Items", "Suggested time"], [
        ["1", "A popular-science article with gaps", "Choose the right word for each gap (a, b, c or d)", "8", "10 min"],
        ["2", "A long, information-rich article", "a, b or c", "7", "20 min"],
        ["3", "A commentary or report with missing sentences", "Put sentences back. Two don't fit", "8", "20 min"],
        ["4", "Contributions by three experts on one question", "Who says it? Two statements fit nobody (0)", "7", "15 min"],
      ])}
      <p><strong>Tip:</strong> Teil 1 tests fixed combinations as much as meaning. When you learn a noun, learn the verb and preposition that go with it: <em>Einfluss nehmen auf, in Anspruch nehmen, zur Folge haben</em>.</p>

      <h2 id="hoeren">Hören: about 40 minutes, 30 items</h2>${table(["Teil", "Recording", "Task", "Items", "Played"], [
        ["1", "A podcast, for example about three new books", "Which of the three does the statement fit?", "6", "<strong>once</strong>"],
        ["2", "A radio interview with an expert", "True, not true, or nothing is said about it", "9", "<strong>twice</strong>"],
        ["3", "A radio discussion in four sections", "a, b or c, two questions per section", "8", "<strong>once</strong>"],
        ["4", "A lecture", "a, b or c", "7", "<strong>twice</strong>"],
      ])}
      <p>In Teil 2, "nothing is said about it" (<em>dazu wird nichts gesagt</em>) works like "Not Given" in IELTS. If the speaker never mentions it, that's the answer, however likely the statement sounds.</p>

      <h2 id="schreiben">Schreiben: 75 minutes, two texts</h2>${table(["Teil", "Text", "Length", "Suggested time", "Points"], [
        ["1", "A contribution to a forum discussion, four content points", "about 230 words", "50 min", "60"],
        ["2", "A formal or semi-formal e-mail in a work context, four content points", "about 120 words", "25 min", "40"],
      ])}
      <p>At C1 the content points ask for different actions: explain, argue with an example, name counter-arguments, show understanding, suggest a compromise. Read the verb in each point carefully, because the marking checks whether you did exactly that.</p>

      <h2 id="sprechen">Sprechen: about 20 minutes in pairs</h2>
      <ul>
        <li><strong>Teil 1, Vortrag:</strong> choose one of two topics, speak for about 5 minutes on four points, then answer questions for about 2 minutes.</li>
        <li><strong>Teil 2, Diskussion:</strong> discuss a controversial question with your partner for about 5 minutes, based on a short text and four points.</li>
      </ul>
      <p>You have 20 minutes to prepare both parts and may bring your notes.</p>

      <h2 id="prepare">How to prepare</h2>
      <ol>
        <li><strong>Read and listen to real German media every day:</strong> commentaries, science articles, radio interviews. The exam uses exactly these text types.</li>
        <li><strong>Rewrite simple sentences in C1 German.</strong> "Viele Leute fahren Auto, weil der Bus zu selten kommt" becomes "Aufgrund des unregelmäßigen Busverkehrs sind viele Menschen auf das Auto angewiesen".</li>
        <li><strong>Practise giving 5-minute talks</strong> from keywords, and record yourself.</li>
        <li><strong>Use the Goethe-Institut's current practice exam</strong> for timing. Check that it is the modular version.</li>
      </ol>`,
    cta: { title: "Build the skills you need for C1", text: "Practise German writing and speaking in BandLogic and get every mistake listed with its rule. Our C1 tasks are still being updated to the 2024 format, so use the official practice exam for timing.", button: "Practise German →" },
    faq: [
      ["When did the Goethe C1 exam change?", "On 1 January 2024. The previous version could be taken until 31 December 2023."],
      ["Is Goethe C1 modular now?", "Yes. You can take Lesen, Hören, Schreiben and Sprechen separately."],
      ["What is the pass mark for Goethe C1?", "60 out of 100 points in each module. In Lesen and Hören that means at least 18 of 30 correct answers."],
      ["How many words do I write in Goethe C1?", "About 230 words in Teil 1 and about 120 words in Teil 2."],
      ["How long is the C1 speaking exam?", "About 20 minutes for two candidates, with 20 minutes of preparation beforehand."],
    ],
    sources: [["Goethe-Institut: C1 Handbuch, Prüfungsziele und Testbeschreibung, 2024 (PDF)", "https://goethe.de/pro/relaunch/prf/bg/Handbuch_Pruefungsziele_Testbeschreibung_C1.pdf"]],
  },

  // ───────────── Goethe B1 Lesen & Hören ─────────────
  {
    ...EN,
    slug: "goethe-b1-lesen-hoeren",
    title: "Goethe B1 Lesen and Hören: Strategy for Every Teil | BandLogic",
    description: "How to get 18 of 30 in Goethe B1 Lesen and Hören: suggested minutes for each Teil, what each task really tests, typical traps with German examples and a points table.",
    h1: "Goethe B1 Lesen and Hören: a strategy for every Teil",
    kicker: "German · Goethe-Zertifikat B1 · Lesen · Hören",
    minutes: 9,
    about: ["Goethe-Zertifikat B1", "Lesen", "Hören"],
    lead: "In both modules you need <strong>18 of 30 correct answers</strong> to reach the 60 points for a pass. You don't have to understand every word. You have to know what each Teil is testing and where its traps are.",
    facts: [
      ["Lesen", "65 min · 5 Teile · 30 items"],
      ["Hören", "About 40 min · 4 Teile · 30 items"],
      ["Pass", "18 of 30 correct = 60 points"],
      ["Played once", "Hören Teil 2 and Teil 3"],
      ["Played twice", "Hören Teil 1 and Teil 4"],
    ],
    toc: [["lesen", "Lesen: time plan"], ["lesentips", "Lesen: Teil by Teil"], ["hoeren", "Hören: overview"], ["hoerentips", "Hören: Teil by Teil"], ["points", "Points table"], ["week", "A one-week plan"]],
    body: `
      <h2 id="lesen">Lesen: time plan</h2>${table(["Teil", "Text and task", "Items", "Suggested time"], [
        ["1", "A blog post or e-mail · Richtig/Falsch", "6", "10 min"],
        ["2", "Two press articles · a/b/c", "6", "20 min"],
        ["3", "Situations and adverts · match", "7", "10 min"],
        ["4", "Readers' comments · for or against? Ja/Nein", "7", "15 min"],
        ["5", "House or course rules · a/b/c", "4", "10 min"],
      ])}
      <p>The times come from the official practice exam and add up to the full 65 minutes. Writing your answers on the answer sheet is included, so try to save a minute or two in each Teil.</p>

      <h2 id="lesentips">Lesen: Teil by Teil</h2>
      <p><strong>Teil 1.</strong> The statements follow the order of the text. Watch small words: <em>nur, schon, noch nicht, fast, erst</em>. "Er hat <em>erst</em> zwei Monate gearbeitet" is not the same as "Er hat <em>schon</em> zwei Monate gearbeitet".</p>
      <p><strong>Teil 2.</strong> The first question is often about the main topic. Answer it last, once you've understood the details. Wrong options tend to repeat words from the article, while the correct one usually paraphrases it.</p>
      <p><strong>Teil 3.</strong> Underline the hard condition in each situation: a day, a price, an age, a place. Each advert can be used once, and for one situation there is no advert, so you write 0. Do the easy ones first and cross the adverts out.</p>
      <p><strong>Teil 4.</strong> You don't need the details, only the opinion. Look for the turn after <em>aber, trotzdem, allerdings</em>: what comes after it is normally what the writer really thinks.</p>
      <blockquote lang="de">„Natürlich ist Lärm auf dem Spielplatz manchmal störend. <strong>Aber</strong> Kinder brauchen Platz zum Spielen, und das sollte wichtiger sein.“</blockquote>
      <p>Is this person in favour of banning playgrounds near houses? <strong>Nein</strong>, although the first sentence sounds negative.</p>
      <p><strong>Teil 5.</strong> Read the questions first, then look for the right paragraph by its heading. Learn the language of rules: <em>verpflichtet sein, gestattet / untersagt, spätestens, ausschließlich, es sei denn</em>.</p>

      <h2 id="hoeren">Hören: overview</h2>${table(["Teil", "Recording", "Task", "Items", "Played"], [
        ["1", "Five short texts: messages, announcements, radio", "One Richtig/Falsch and one a/b/c each", "10", "<strong>twice</strong>"],
        ["2", "A talk or guided tour", "a/b/c", "5", "<strong>once</strong>"],
        ["3", "A conversation between two people", "Richtig/Falsch", "7", "<strong>once</strong>"],
        ["4", "A radio discussion with a presenter and two guests", "Who says what?", "8", "<strong>twice</strong>"],
      ])}

      <h2 id="hoerentips">Hören: Teil by Teil</h2>
      <p><strong>Teil 1.</strong> Expect a correction: "Der Zug fährt um neun … nein, Entschuldigung, um halb zehn." The first number you hear is often the wrong one. Use the first hearing to answer and the second to check.</p>
      <p><strong>Teil 2.</strong> You hear it once, so use the reading time to underline one keyword per question. The questions follow the talk. If you miss one, go to the next immediately.</p>
      <p><strong>Teil 3.</strong> Also once. Turn each statement into a question while you read: "Anna hat die Wohnung gekauft" becomes "Gekauft or only rented?"</p>
      <p><strong>Teil 4.</strong> Write the three names down and listen for each person's general position in the first hearing. The presenter can be an answer too. The statements are paraphrased, so you won't hear the exact words.</p>
      <p>Half past and quarter to are worth practising on their own: <em>halb acht</em> is 7:30, not 8:30.</p>

      <h2 id="points">Points table</h2>${table(["Correct answers", "30", "27", "24", "21", "18", "15"], [
        ["<strong>Points</strong>", "100", "90", "80", "70", "60 (pass)", "50 (fail)"],
      ])}
      <p>Wrong answers don't cost points, so never leave a field empty.</p>

      <h2 id="week">A one-week plan</h2>
      <ol>
        <li><strong>Day 1:</strong> full Lesen test, timed. Note your points for each Teil.</li>
        <li><strong>Day 2:</strong> full Hören test, with Teil 2 and 3 played only once.</li>
        <li><strong>Days 3–4:</strong> two extra exercises for your weakest reading part.</li>
        <li><strong>Days 5–6:</strong> the same for your weakest listening part. Listen again with the transcript and mark what you didn't catch.</li>
        <li><strong>Day 7:</strong> repeat both tests with new texts and compare the points.</li>
      </ol>`,
    cta: { title: "Practise B1 Lesen and Hören", text: "BandLogic creates new B1 reading and listening parts, plays Teil 2 and 3 only once, as in the exam, and explains every answer.", button: "Start B1 practice →" },
    faq: [
      ["How many correct answers do I need in Goethe B1 Lesen?", "18 of 30, which is 60 points. The same applies to Hören."],
      ["How often do you hear the recordings in B1 Hören?", "Teil 1 and Teil 4 are played twice. Teil 2 and Teil 3 are played once."],
      ["Do wrong answers lose points?", "No. Each correct answer gives one point and a wrong answer gives none, so always guess."],
      ["Can I pass Lesen and fail Hören?", "Yes. B1 is modular. You keep the module you passed and can repeat the other one."],
    ],
    sources: [B1_MODEL, B1_RULES],
  },
];
