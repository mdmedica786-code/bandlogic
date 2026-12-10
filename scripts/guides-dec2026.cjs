// Builds the December 2026 exam guides into client/public/blog/.
// Run: node scripts/guides-dec2026.cjs
const fs = require("fs");
const path = require("path");
const { render } = require("./guide-template.cjs");

const OUT = path.join(__dirname, "..", "client", "public", "blog");
const DATE = "2026-12-11";
const IELTS_NOTE = "BandLogic is an independent practice tool. It is not affiliated with or endorsed by the British Council, IDP or Cambridge University Press &amp; Assessment. \"IELTS\" is a registered trademark of its owners. AI scores are estimates, not official results.";
const GOETHE_NOTE_EN = "BandLogic is an independent practice tool and is not affiliated with or endorsed by the Goethe-Institut. Formats can change; always check the current exam rules on the Goethe-Institut website before your exam. AI scores are estimates, not official results.";
const GOETHE_NOTE_DE = "BandLogic ist ein unabhängiges Übungsangebot und steht in keiner Verbindung zum Goethe-Institut. Prüfungsformate können sich ändern – prüfen Sie vor der Prüfung die aktuellen Informationen auf der Website des Goethe-Instituts. KI-Bewertungen sind Schätzungen, keine offiziellen Ergebnisse.";

const pages = [
  // ───────────────────────────── IELTS Writing Task 2 ─────────────────────────────
  {
    slug: "ielts-writing-task-2-guide",
    lang: "en",
    date: DATE,
    dateLabel: "11 December 2026",
    title: "IELTS Writing Task 2: Essay Types, Structure, Marking Criteria and a Model Paragraph | BandLogic",
    description: "How to write an IELTS Writing Task 2 essay: the five question types, a clear four-paragraph structure, what Task Response, Coherence, Lexical Resource and Grammar mean, the most common mistakes and a model body paragraph.",
    h1: "IELTS Writing Task 2: essay types, structure and marking",
    kicker: "IELTS · Writing",
    minutes: 10,
    about: ["IELTS Writing Task 2", "IELTS Academic", "IELTS General Training"],
    lead: "Task 2 is the longer and more important IELTS writing task: you write an essay of <strong>at least 250 words</strong> responding to a point of view, argument or problem, and it counts for <strong>twice as much as Task 1</strong> in your Writing band. The task is the same type of essay in Academic and General Training. You have 60 minutes for both tasks, and most candidates should spend about 40 of them on Task 2.",
    toc: [["types", "The five question types"], ["structure", "A structure that works for every type"], ["criteria", "How the essay is marked"], ["model", "A model body paragraph"], ["mistakes", "The 8 mistakes that cost the most"], ["plan", "A 40-minute plan"]],
    body: `
      <h2 id="types">The five question types</h2>
      <p>Almost every Task 2 question belongs to one of five types. Recognising the type in the first minute tells you what your essay must contain.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Type</th><th>Typical wording</th><th>What you must do</th></tr></thead>
          <tbody>
            <tr><td><strong>Opinion</strong></td><td>To what extent do you agree or disagree?</td><td>Give a clear position early and keep it the same until the conclusion.</td></tr>
            <tr><td><strong>Discussion</strong></td><td>Discuss both views and give your own opinion.</td><td>Explain <em>both</em> views fairly, then state which you support and why.</td></tr>
            <tr><td><strong>Advantages / disadvantages</strong></td><td>Do the advantages outweigh the disadvantages?</td><td>Cover both sides and answer the comparison ("outweigh") directly.</td></tr>
            <tr><td><strong>Problem / solution</strong></td><td>What are the causes of this problem and what can be done?</td><td>Give specific causes or problems and realistic solutions that match them.</td></tr>
            <tr><td><strong>Two-part question</strong></td><td>Why is this happening? Is it a positive or negative development?</td><td>Answer each question fully, usually one body paragraph each.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="structure">A structure that works for every type</h2>
      <ol>
        <li><strong>Introduction (2 sentences):</strong> paraphrase the topic in your own words, then give your position or say what the essay will cover. Do not copy the question.</li>
        <li><strong>Body paragraph 1 (5–7 sentences):</strong> one main idea, explained, with a specific example.</li>
        <li><strong>Body paragraph 2 (5–7 sentences):</strong> the second main idea or the other side.</li>
        <li><strong>Conclusion (2 sentences):</strong> restate your position; no new ideas.</li>
      </ol>
      <p>Four paragraphs and 260–300 words is the sweet spot. Longer essays rarely score higher and give you more chances to make mistakes.</p>

      <h2 id="criteria">How the essay is marked</h2>
      <p>The examiner gives a band from 0 to 9 for four criteria of equal weight:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Criterion</th><th>What it means in practice</th></tr></thead>
          <tbody>
            <tr><td><strong>Task Response</strong></td><td>You answer every part of the question, your position is clear throughout, and your ideas are extended and supported, not just listed.</td></tr>
            <tr><td><strong>Coherence and Cohesion</strong></td><td>Logical paragraphs with one central idea each, linking words used accurately and not mechanically, clear reference words (this, these, such).</td></tr>
            <tr><td><strong>Lexical Resource</strong></td><td>Precise, topic-appropriate vocabulary, correct collocations and word forms, few spelling errors.</td></tr>
            <tr><td><strong>Grammatical Range and Accuracy</strong></td><td>A mix of simple and complex sentences, and a high proportion of error-free sentences.</td></tr>
          </tbody>
        </table>
      </div>
      <p>An essay under 250 words is penalised in Task Response, and writing that is off-topic or memorised scores very low regardless of how good the English is.</p>

      <h2 id="model">A model body paragraph</h2>
      <p><em>Question: Some people think that universities should only teach academic subjects, while others believe they should prepare students for employment. Discuss both views and give your opinion.</em></p>
      <blockquote>Those who favour a purely academic focus argue that universities exist to develop knowledge rather than to train workers. A degree in history or physics, for example, teaches students to analyse evidence and question assumptions, skills that remain valuable long after specific job techniques have become outdated. Moreover, employers can provide practical training far more efficiently than a lecture hall can, because they know exactly which tasks a new employee will perform. From this perspective, turning universities into vocational schools would weaken the very abilities that make graduates adaptable.</blockquote>
      <p>Why it works: one clear idea (the academic view), a topic sentence, two developed reasons, a concrete example and a final sentence that links back to the question. Linking is varied ("for example", "Moreover", "From this perspective") but never forced.</p>

      <h2 id="mistakes">The 8 mistakes that cost the most</h2>
      <ol>
        <li>Answering only half of a two-part or discussion question.</li>
        <li>Changing your opinion between the introduction and the conclusion.</li>
        <li>Listing many ideas without explaining any of them.</li>
        <li>Starting every sentence with a linking word ("Firstly, … Secondly, … Moreover, … Furthermore, …").</li>
        <li>Memorised phrases that don't fit ("It is a burning issue in this day and age").</li>
        <li>Article and plural errors: "the technology", "many informations", "a advice".</li>
        <li>Wrong word forms: "economical growth" instead of "economic growth", "succeed" vs "success".</li>
        <li>Writing fewer than 250 words, or spending so long on Task 2 that Task 1 is unfinished.</li>
      </ol>

      <h2 id="plan">A 40-minute plan</h2>
      <ul>
        <li><strong>0–5 min:</strong> identify the type, underline every part of the question, decide your position and two main ideas.</li>
        <li><strong>5–35 min:</strong> write the introduction, two body paragraphs and the conclusion.</li>
        <li><strong>35–40 min:</strong> check verbs (tense, -s endings), articles, plurals and spelling.</li>
      </ul>`,
    cta: { title: "Get your Task 2 essay marked", text: "Paste your essay into BandLogic to get an estimated band for each criterion, a numbered list of every mistake with its correction, and an improved version of your essay.", button: "Check my essay →" },
    faq: [
      ["How many words should an IELTS Task 2 essay have?", "At least 250 words. Essays below 250 words are penalised. Around 260–300 words is a good target."],
      ["How long should I spend on Task 2?", "About 40 minutes. Task 2 is worth twice as much as Task 1, so don't let Task 1 take more than 20 minutes."],
      ["Is Task 2 the same in Academic and General Training?", "Yes. Both modules use the same essay type and the same marking criteria for Task 2."],
      ["Should I give my opinion in every essay?", "Only when the question asks for it, as in opinion and discussion questions. If it asks, your position must be clear from the introduction to the conclusion."],
    ],
    disclaimer: IELTS_NOTE,
    related: 'Also on BandLogic: <a href="/blog/ielts-writing-task-1-guide.html">IELTS Writing Task 1 guide</a> · <a href="/blog/band-7-collocations.html">Band 7+ collocations</a>',
  },

  // ───────────────────────────── IELTS Writing Task 1 ─────────────────────────────
  {
    slug: "ielts-writing-task-1-guide",
    lang: "en",
    date: DATE,
    dateLabel: "11 December 2026",
    title: "IELTS Writing Task 1: Charts, Maps, Processes and Letters Explained | BandLogic",
    description: "IELTS Writing Task 1 for Academic and General Training: how to write the overview, describe trends and comparisons, handle maps and processes, write the GT letter, and avoid the mistakes that keep scores at Band 5–6.",
    h1: "IELTS Writing Task 1: charts, maps, processes and letters",
    kicker: "IELTS · Writing",
    minutes: 9,
    about: ["IELTS Writing Task 1", "IELTS Academic", "IELTS General Training"],
    lead: "In Task 1 you write <strong>at least 150 words in about 20 minutes</strong>. In the Academic module you describe visual information: a graph, chart, table, map or process diagram. In General Training you write a letter. In both, the first criterion is <strong>Task Achievement</strong>: did you report what matters?",
    toc: [["overview", "The overview: the most important sentence"], ["structure", "A simple Academic structure"], ["language", "Language for trends and comparisons"], ["maps", "Maps and processes"], ["letter", "General Training: the letter"], ["mistakes", "Common mistakes"]],
    body: `
      <h2 id="overview">The overview: the most important sentence</h2>
      <p>An overview is one or two sentences that summarise the main features without numbers: the biggest category, the overall trend, the main change. The public band descriptors make a clear overview a requirement for the higher bands in Task Achievement, so a report without one is held back no matter how accurate the details are.</p>
      <blockquote><strong>Overview example:</strong> Overall, car ownership rose steadily in all three countries, while the use of public transport fell, most sharply in Germany.</blockquote>

      <h2 id="structure">A simple Academic structure</h2>
      <ol>
        <li><strong>Introduction:</strong> paraphrase what the chart shows (what, where, when). One sentence.</li>
        <li><strong>Overview:</strong> two or three main features, no figures.</li>
        <li><strong>Detail paragraph 1:</strong> the first group of key data, with figures.</li>
        <li><strong>Detail paragraph 2:</strong> the second group, with comparisons.</li>
      </ol>
      <p>Do not add an opinion or explain causes that are not in the chart. Task 1 is a report, not an essay.</p>

      <h2 id="language">Language for trends and comparisons</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>To show</th><th>Useful language</th></tr></thead>
          <tbody>
            <tr><td>Increase</td><td>rose, grew, climbed, increased sharply / steadily / slightly; a sharp rise in</td></tr>
            <tr><td>Decrease</td><td>fell, dropped, declined, decreased; a gradual decline in</td></tr>
            <tr><td>No change</td><td>remained stable at, levelled off at, stayed constant</td></tr>
            <tr><td>Highest / lowest</td><td>peaked at, reached a high of, hit a low of</td></tr>
            <tr><td>Comparison</td><td>twice as many as, slightly higher than, by far the largest, whereas, while</td></tr>
            <tr><td>Approximation</td><td>just under a quarter, roughly 40%, approximately half</td></tr>
          </tbody>
        </table>
      </div>
      <p>Watch the grammar: "rose <strong>by</strong> 10%" (the amount of change) but "rose <strong>to</strong> 60%" (the final value), and "an increase <strong>in</strong> sales" but "an increase <strong>of</strong> 10%".</p>

      <h2 id="maps">Maps and processes</h2>
      <ul>
        <li><strong>Maps:</strong> compare two times or two plans. Use passive and location language: "the forest was cleared to make way for housing", "to the north of the river", "a car park was added".</li>
        <li><strong>Processes:</strong> describe every stage in order. Use the passive ("the leaves are dried", "the mixture is then heated") and sequencers ("first", "after that", "once … has", "finally"). The overview says how many stages there are and where the process starts and ends.</li>
      </ul>

      <h2 id="letter">General Training: the letter</h2>
      <p>You get a situation and three bullet points. Cover all three, and choose the right tone:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tone</th><th>When</th><th>Start / end</th></tr></thead>
          <tbody>
            <tr><td>Formal</td><td>To a company, manager you don't know, official</td><td>Dear Sir or Madam, … Yours faithfully</td></tr>
            <tr><td>Semi-formal</td><td>To someone you know but not closely (neighbour, landlord)</td><td>Dear Mr Khan, … Yours sincerely / Kind regards</td></tr>
            <tr><td>Informal</td><td>To a friend or family member</td><td>Dear Sara / Hi Sara, … Best wishes / Love</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="mistakes">Common mistakes</h2>
      <ol>
        <li>No overview, or an overview hidden at the end of a detail paragraph.</li>
        <li>Describing every single number instead of selecting the key features.</li>
        <li>Copying the title of the chart word for word.</li>
        <li>Wrong tense: use the past for past dates and future forms ("is expected to", "is predicted to") for projections.</li>
        <li>In the GT letter: missing one bullet point or mixing formal and informal language.</li>
      </ol>`,
    cta: { title: "Practise Task 1 with feedback", text: "BandLogic generates Academic Task 1 charts and marks your report on the four criteria, with every mistake listed and corrected.", button: "Practise Task 1 →" },
    faq: [
      ["How many words do I need for IELTS Task 1?", "At least 150 words. About 170–190 words is a good target in 20 minutes."],
      ["Do I need a conclusion in Task 1?", "No. You need an overview, which can come right after the introduction. A separate conclusion is not required."],
      ["Should I give my opinion in Task 1 Academic?", "No. Report only what the visual shows. Opinions and reasons that are not in the data are not rewarded."],
      ["Is Task 1 worth as much as Task 2?", "No. Task 2 counts twice as much as Task 1 in your Writing band."],
    ],
    disclaimer: IELTS_NOTE,
    related: 'Also on BandLogic: <a href="/blog/ielts-writing-task-2-guide.html">IELTS Writing Task 2 guide</a> · <a href="/blog/ielts-speaking-test-guide.html">IELTS Speaking test guide</a>',
  },

  // ───────────────────────────── IELTS Listening & Reading ─────────────────────────────
  {
    slug: "ielts-listening-reading-guide",
    lang: "en",
    date: DATE,
    dateLabel: "11 December 2026",
    title: "IELTS Listening and Reading: Format, Question Types and Score Conversion | BandLogic",
    description: "The IELTS Listening and Reading tests explained: the four Listening parts, the three Reading passages, every question type including True/False/Not Given, approximate raw-score-to-band conversion and strategies that save marks.",
    h1: "IELTS Listening and Reading: format, question types and scores",
    kicker: "IELTS · Listening · Reading",
    minutes: 10,
    about: ["IELTS Listening", "IELTS Reading"],
    lead: "Listening and Reading each have <strong>40 questions</strong>, and each correct answer is one mark. Your raw score out of 40 is converted to a band from 0 to 9. Because the marking is objective, these two skills are usually the fastest place to gain half a band.",
    toc: [["listening", "Listening format"], ["reading", "Reading format"], ["types", "Question types"], ["tfng", "True / False / Not Given"], ["scores", "Approximate score conversion"], ["tips", "Strategies that save marks"]],
    body: `
      <h2 id="listening">Listening format (about 30 minutes)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Part</th><th>Recording</th><th>Questions</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>A conversation between two people in an everyday situation (booking, enquiry)</td><td>10</td></tr>
            <tr><td>2</td><td>A monologue in an everyday context (a tour, a talk about local facilities)</td><td>10</td></tr>
            <tr><td>3</td><td>A conversation between up to four people in an education or training context</td><td>10</td></tr>
            <tr><td>4</td><td>A monologue on an academic subject, like a short lecture</td><td>10</td></tr>
          </tbody>
        </table>
      </div>
      <p>You hear each recording <strong>only once</strong>. On paper you get 10 minutes at the end to transfer your answers; on computer you get a short review time instead, so you type answers as you go. Listening is the same for Academic and General Training.</p>

      <h2 id="reading">Reading format (60 minutes)</h2>
      <ul>
        <li><strong>Academic:</strong> three long passages from books, journals, magazines and newspapers, getting more difficult.</li>
        <li><strong>General Training:</strong> texts from everyday life, the workplace and general interest, finishing with one longer text.</li>
      </ul>
      <p>There is <strong>no extra time</strong> to transfer answers in Reading. That's about 20 minutes per section, including writing your answers.</p>

      <h2 id="types">Question types</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Type</th><th>In</th><th>Key tip</th></tr></thead>
          <tbody>
            <tr><td>Form, note, table, summary, sentence completion</td><td>Both</td><td>Check the word limit ("NO MORE THAN TWO WORDS"). One extra word makes the answer wrong.</td></tr>
            <tr><td>Multiple choice</td><td>Both</td><td>Wrong options often repeat words from the text. Match the meaning, not the words.</td></tr>
            <tr><td>Matching (information, features, headings)</td><td>Both</td><td>For headings, read the first and last sentence of each paragraph first.</td></tr>
            <tr><td>Map, plan or diagram labelling</td><td>Both</td><td>Find the starting point and follow the speaker's directions.</td></tr>
            <tr><td>True / False / Not Given; Yes / No / Not Given</td><td>Reading</td><td>See below.</td></tr>
            <tr><td>Short-answer questions</td><td>Both</td><td>Spelling counts: a misspelt answer is marked wrong.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="tfng">True / False / Not Given</h2>
      <ul>
        <li><strong>True:</strong> the passage says the same thing, usually in different words.</li>
        <li><strong>False:</strong> the passage says the opposite or something that contradicts the statement.</li>
        <li><strong>Not Given:</strong> the passage doesn't say whether it is true. Don't use your own knowledge.</li>
      </ul>
      <p>"Yes / No / Not Given" works the same way, but about the <em>writer's opinions</em> rather than facts.</p>

      <h2 id="scores">Approximate score conversion</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Band</th><th>Listening (/40)</th><th>Academic Reading (/40)</th></tr></thead>
          <tbody>
            <tr><td>8.0</td><td>about 35</td><td>about 35</td></tr>
            <tr><td>7.0</td><td>about 30</td><td>about 30</td></tr>
            <tr><td>6.0</td><td>about 23</td><td>about 23</td></tr>
            <tr><td>5.0</td><td>about 16</td><td>about 15</td></tr>
          </tbody>
        </table>
      </div>
      <p>These figures are approximate and vary slightly between test versions. General Training Reading needs more correct answers for the same band, because its texts are easier (for example, roughly 34 for Band 7).</p>

      <h2 id="tips">Strategies that save marks</h2>
      <ol>
        <li><strong>Read ahead.</strong> In Listening, use every pause to read the next questions and predict the type of answer (a number, a name, a noun).</li>
        <li><strong>Don't get stuck.</strong> If you miss a Listening answer, move on immediately; the recording won't wait.</li>
        <li><strong>Skim, then scan.</strong> In Reading, skim the passage for 2–3 minutes, then scan for names, numbers and keywords from each question.</li>
        <li><strong>Answer everything.</strong> There is no penalty for a wrong answer.</li>
        <li><strong>Check spelling and plurals</strong> when you transfer answers.</li>
      </ol>`,
    cta: { title: "Practise Listening and Reading", text: "BandLogic generates new IELTS Listening and Reading practice and marks it instantly, with an explanation for every answer.", button: "Start a practice test →" },
    faq: [
      ["How long is IELTS Listening?", "About 30 minutes of recordings with 40 questions in four parts. On paper there are 10 extra minutes to transfer answers."],
      ["How many times can I hear the Listening recordings?", "Only once."],
      ["How many correct answers do I need for Band 7?", "Roughly 30 out of 40 in Listening and in Academic Reading. General Training Reading needs more, about 34. Conversion varies slightly between versions."],
      ["Is there extra time to transfer answers in Reading?", "No. The 60 minutes include writing your answers on the answer sheet."],
    ],
    disclaimer: IELTS_NOTE,
    related: 'Also on BandLogic: <a href="/blog/ielts-speaking-test-guide.html">IELTS Speaking test guide</a> · <a href="/blog/ielts-writing-task-2-guide.html">IELTS Writing Task 2 guide</a>',
  },

  // ───────────────────────────── Goethe B1 Schreiben ─────────────────────────────
  {
    slug: "goethe-b1-schreiben",
    lang: "en",
    date: DATE,
    dateLabel: "11 December 2026",
    title: "Goethe B1 Schreiben: The 3 Tasks, Useful Phrases and a Model E-Mail | BandLogic",
    description: "How to pass Goethe-Zertifikat B1 Schreiben: the informal e-mail, the forum post and the formal e-mail, how they are marked, German phrases for each task, a model answer and the grammar mistakes that cost the most points.",
    h1: "Goethe B1 Schreiben: the three tasks, phrases and a model e-mail",
    kicker: "German · Goethe-Zertifikat B1 · Schreiben",
    minutes: 9,
    about: ["Goethe-Zertifikat B1", "Schreiben", "German writing exam"],
    lead: "The B1 Schreiben module lasts <strong>60 minutes</strong> and has three tasks worth 100 points in total: an informal e-mail (40 points), a forum post with your opinion (40 points) and a short formal e-mail (20 points). You pass with 60 points. Each task has a clear pattern, so good preparation is mostly about learning that pattern and the right phrases.",
    toc: [["tasks", "The three tasks"], ["marking", "How it is marked"], ["aufgabe1", "Aufgabe 1: informal e-mail"], ["aufgabe2", "Aufgabe 2: forum post"], ["aufgabe3", "Aufgabe 3: formal e-mail"], ["mistakes", "Grammar mistakes that cost points"]],
    body: `
      <h2 id="tasks">The three tasks</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Task</th><th>Text</th><th>Length</th><th>Points</th><th>Suggested time</th></tr></thead>
          <tbody>
            <tr><td>Aufgabe 1</td><td>Informal e-mail to a friend, three content points (du)</td><td>about 80 words</td><td>40</td><td>20 min</td></tr>
            <tr><td>Aufgabe 2</td><td>Opinion post in a forum or guestbook, reacting to a short statement</td><td>about 80 words</td><td>40</td><td>25 min</td></tr>
            <tr><td>Aufgabe 3</td><td>Short formal e-mail, e.g. cancelling an appointment (Sie)</td><td>about 40 words</td><td>20</td><td>15 min</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="marking">How it is marked</h2>
      <p>Each text is marked on four criteria: <strong>Erfüllung</strong> (all content points covered in the right register and text type), <strong>Kohärenz</strong> (sentences and ideas connected logically), <strong>Wortschatz</strong> (range and accuracy of vocabulary) and <strong>Strukturen</strong> (grammar). A text that misses the topic, or is far too short, can receive 0 points for the whole task, so always answer every point, even briefly.</p>

      <h2 id="aufgabe1">Aufgabe 1: informal e-mail</h2>
      <p>You get a situation (for example, you moved to a new flat) and three points to write about: describe something, give a reason, make a suggestion. Write one or two sentences for each point and connect them.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Part</th><th>Phrases</th></tr></thead>
          <tbody>
            <tr><td>Greeting</td><td>Liebe Anna, / Lieber Tom, / Hallo Sara,</td></tr>
            <tr><td>Opening</td><td>Danke für deine Mail! · Ich habe lange nichts von mir hören lassen, entschuldige bitte.</td></tr>
            <tr><td>Connecting points</td><td>Außerdem … · Übrigens … · Deshalb …</td></tr>
            <tr><td>Suggestion</td><td>Hast du Lust, … zu …? · Wie wäre es, wenn wir …?</td></tr>
            <tr><td>Ending</td><td>Ich freue mich auf deine Antwort. · Viele Grüße / Liebe Grüße, (Name)</td></tr>
          </tbody>
        </table>
      </div>
      <blockquote><strong>Model (about 85 words):</strong><br />Liebe Anna,<br />danke für deine Mail! Stell dir vor, ich bin letzte Woche umgezogen. Die neue Wohnung ist zwar klein, aber sie hat einen Balkon und liegt direkt am Park. Ich bin umgezogen, weil ich jetzt näher an meiner Arbeit wohnen wollte. Morgens brauche ich nur noch zehn Minuten mit dem Fahrrad. Hast du Lust, mich am Samstag zu besuchen? Wir könnten zusammen kochen und danach im Park spazieren gehen.<br />Ich freue mich auf deine Antwort!<br />Liebe Grüße<br />Maria</blockquote>

      <h2 id="aufgabe2">Aufgabe 2: forum post</h2>
      <p>You read a short opinion (for example about online shopping or children and smartphones) and write your own view. There are no Leitpunkte, so you must organise the text yourself: your opinion, a reason, an example or experience, and a short conclusion. Do <strong>not</strong> use e-mail greetings.</p>
      <ul>
        <li>Meiner Meinung nach … · Ich bin der Ansicht, dass …</li>
        <li>Einerseits …, andererseits … · Zwar …, aber …</li>
        <li>Ich habe selbst erlebt, dass … · Zum Beispiel …</li>
        <li>Deshalb finde ich, dass … · Zusammenfassend kann man sagen, dass …</li>
      </ul>

      <h2 id="aufgabe3">Aufgabe 3: formal e-mail</h2>
      <p>About 40 words, usually to cancel, apologise or ask for something. Two short points are enough, but the form must be correct:</p>
      <blockquote>Sehr geehrte Frau Müller,<br />leider kann ich morgen nicht zum Kurs kommen, weil ich krank bin. Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Vielen Dank für Ihr Verständnis.<br />Mit freundlichen Grüßen<br />Ali Khan</blockquote>
      <p>Check: <em>Sehr geehrte</em> (woman) / <em>Sehr geehrter</em> (man), small letter after the comma, <em>Sie / Ihnen / Ihr</em> with capital letters, and <em>Mit freundlichen Grüßen</em> without a comma at the end.</p>

      <h2 id="mistakes">Grammar mistakes that cost points</h2>
      <ol>
        <li><strong>Verb position after weil, dass, wenn, obwohl:</strong> "weil ich habe keine Zeit" → "weil ich keine Zeit habe".</li>
        <li><strong>Verb in second position:</strong> "Morgen ich fahre nach Berlin" → "Morgen fahre ich nach Berlin".</li>
        <li><strong>Case after prepositions:</strong> "mit meine Freundin" → "mit meiner Freundin" (mit + dative).</li>
        <li><strong>Separable verbs:</strong> "Ich anrufe dich" → "Ich rufe dich an".</li>
        <li><strong>Mixing du and Sie</strong> in the same text.</li>
        <li><strong>Capitalisation:</strong> all nouns start with a capital letter.</li>
      </ol>`,
    cta: { title: "Get your German texts corrected", text: "BandLogic marks your Goethe Schreiben on Erfüllung, Kohärenz, Wortschatz and Strukturen and lists every mistake with a simple rule in German and English.", button: "Practise Schreiben →" },
    faq: [
      ["How many words do I need in Goethe B1 Schreiben?", "About 80 words for Aufgabe 1 and 2, and about 40 words for Aufgabe 3. Writing far less can cost all points for the task."],
      ["How long is the B1 writing exam?", "60 minutes for all three tasks."],
      ["What is the pass mark?", "60 out of 100 points for the Schreiben module."],
      ["Can I use du in the formal e-mail?", "No. Aufgabe 3 is formal and must use Sie throughout, with a formal greeting and closing."],
    ],
    disclaimer: GOETHE_NOTE_EN,
    related: 'Also on BandLogic: <a href="/blog/goethe-zertifikat-practice-test.html">Goethe-Zertifikat A2, B1 and B2 format</a> · <a href="/blog/goethe-b1-sprechen-pruefung.html">Goethe B1 Sprechen (German)</a>',
  },

  // ───────────────────────────── Goethe A2 Sprechen (German) ─────────────────────────────
  {
    slug: "goethe-a2-sprechen",
    lang: "de",
    date: DATE,
    dateLabel: "11. Dezember 2026",
    title: "Goethe A2 Sprechen: Teil 1, 2 und 3 mit Beispielen und Redemitteln | BandLogic",
    description: "Goethe-Zertifikat A2 Sprechen üben: Fragen zur Person mit Karten, über das eigene Leben sprechen und gemeinsam einen Termin planen. Ablauf, Beispiele, Redemittel und typische Fehler.",
    h1: "Goethe A2 Sprechen: Teil 1, 2 und 3 mit Beispielen",
    kicker: "Deutsch · Goethe-Zertifikat A2 · Sprechen",
    minutes: 7,
    about: ["Goethe-Zertifikat A2", "Mündliche Prüfung", "Deutsch als Fremdsprache"],
    lead: "Die mündliche Prüfung A2 ist eine <strong>Paarprüfung</strong> und dauert etwa <strong>15 Minuten</strong>. Sie sprechen mit einer Partnerin oder einem Partner und zwei Prüfenden. Es gibt drei Teile, und für jeden Teil gibt es feste Muster, die Sie üben können.",
    toc: [["teil1", "Teil 1: Fragen zur Person"], ["teil2", "Teil 2: Über das eigene Leben sprechen"], ["teil3", "Teil 3: Gemeinsam etwas planen"], ["fehler", "Typische Fehler"]],
    body: `
      <h2 id="teil1">Teil 1: Fragen zur Person</h2>
      <p>Sie bekommen vier Karten mit einem Wort und einem Fragezeichen, zum Beispiel <em>Geburtstag?</em>, <em>Wohnort?</em>, <em>Hobby?</em>, <em>Beruf?</em>. Sie stellen Ihrer Partnerin oder Ihrem Partner eine Frage zu jeder Karte und beantworten auch ihre oder seine Fragen.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Karte</th><th>Frage</th><th>Antwort</th></tr></thead>
          <tbody>
            <tr><td>Geburtstag?</td><td>Wann hast du Geburtstag?</td><td>Ich habe am 12. Mai Geburtstag.</td></tr>
            <tr><td>Wohnort?</td><td>Wo wohnst du?</td><td>Ich wohne in Buchara, im Zentrum.</td></tr>
            <tr><td>Hobby?</td><td>Was machst du gern in deiner Freizeit?</td><td>Ich spiele gern Fußball und lese Bücher.</td></tr>
            <tr><td>Beruf?</td><td>Was bist du von Beruf?</td><td>Ich bin Student. Ich studiere Medizin.</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Tipp:</strong> Antworten Sie mit einem ganzen Satz und noch einer kleinen Information („… und Sie?“ / „… und du?“).</p>

      <h2 id="teil2">Teil 2: Über das eigene Leben sprechen</h2>
      <p>Sie bekommen eine Karte mit einer Frage, zum Beispiel <em>„Was machen Sie am Wochenende?“</em>, und vier Stichpunkte. Sie erzählen etwa eine bis zwei Minuten zu allen Punkten. Danach stellt die prüfende Person oft eine kurze Frage.</p>
      <blockquote><strong>Beispiel:</strong> „Am Wochenende schlafe ich zuerst lange. Am Samstag kaufe ich meistens auf dem Markt ein, weil das Obst dort frisch und billig ist. Am Nachmittag treffe ich Freunde, wir gehen zusammen ins Café. Am Sonntag lerne ich Deutsch und rufe meine Familie an. Am liebsten mag ich den Sonntagabend, denn dann koche ich etwas Leckeres.“</blockquote>
      <ul>
        <li>Zuerst … · Dann … · Danach … · Am Ende …</li>
        <li>Ich … gern / lieber / am liebsten …</li>
        <li>…, weil … · …, denn …</li>
      </ul>

      <h2 id="teil3">Teil 3: Gemeinsam etwas planen</h2>
      <p>Sie und Ihre Partnerin oder Ihr Partner haben zwei verschiedene Terminkalender für denselben Tag. Sie möchten zusammen etwas machen, zum Beispiel eine Freundin im Krankenhaus besuchen, und müssen eine freie Zeit finden.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Funktion</th><th>Redemittel</th></tr></thead>
          <tbody>
            <tr><td>Vorschlagen</td><td>Hast du um zehn Uhr Zeit? · Wie wäre es um drei?</td></tr>
            <tr><td>Ablehnen</td><td>Um zehn kann ich leider nicht, da habe ich einen Arzttermin.</td></tr>
            <tr><td>Zustimmen</td><td>Um vier passt es mir gut. · Ja, das geht.</td></tr>
            <tr><td>Abschließen</td><td>Gut, dann treffen wir uns um vier vor dem Krankenhaus.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="fehler">Typische Fehler</h2>
      <ol>
        <li><strong>Verb nicht an Position 2:</strong> „Am Samstag ich gehe …“ → „Am Samstag gehe ich …“.</li>
        <li><strong>Fragen ohne Verb am Anfang:</strong> „Du hast Zeit?“ → „Hast du Zeit?“.</li>
        <li><strong>Nur einzelne Wörter:</strong> In Teil 1 und 2 bringen ganze Sätze mehr Punkte.</li>
        <li><strong>Teil 3 nicht abschließen:</strong> Am Ende muss klar sein, wann Sie sich treffen.</li>
        <li><strong>Du und Sie mischen:</strong> Mit der Partnerin oder dem Partner sprechen Sie meistens „du“.</li>
      </ol>`,
    cta: { title: "A2 Sprechen mit KI üben", text: "In BandLogic bekommen Sie Aufgabenblätter wie in der Prüfung, sprechen mit einer KI-Prüferin und einem KI-Partner und sehen danach alle Fehler mit Korrektur.", button: "Sprechen üben →" },
    faq: [
      ["Wie lange dauert die mündliche Prüfung A2?", "Etwa 15 Minuten für zwei Personen."],
      ["Gibt es in A2 Sprechen Vorbereitungszeit?", "Nein, in A2 bekommen Sie die Aufgaben direkt in der Prüfung."],
      ["Was passiert in Teil 3?", "Sie planen mit Ihrer Partnerin oder Ihrem Partner einen gemeinsamen Termin und benutzen dafür zwei verschiedene Terminkalender."],
    ],
    disclaimer: GOETHE_NOTE_DE,
    related: 'Weiterlesen: <a href="/blog/goethe-b1-sprechen-pruefung.html">Goethe B1 Sprechen</a> · <a href="/blog/goethe-zertifikat-practice-test.html">Goethe-Zertifikat A2, B1 und B2: Prüfungsformat (Englisch)</a> · <a href="/books/wort-fuer-wort-goethe-a2.html">Wort für Wort – Wortschatzbuch A2</a>',
  },
];

for (const p of pages) {
  const file = path.join(OUT, `${p.slug}.html`);
  fs.writeFileSync(file, render(p));
  console.log("wrote", path.relative(process.cwd(), file));
}
module.exports = { pages };
