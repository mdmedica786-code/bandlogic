// IELTS guides, batch 2 (12 December 2026). Built by scripts/build-guides.cjs.
const DATE = "2026-12-12";
const LABEL = "12 December 2026";
const NOTE = "BandLogic is an independent practice tool. It is not affiliated with or endorsed by the British Council, IDP or Cambridge University Press &amp; Assessment. \"IELTS\" is a registered trademark of its owners. AI scores are estimates, not official results.";
const table = (head, rows) => `
      <div class="table-wrap">
        <table>
          <thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
${rows.map((r) => `            <tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;
const base = { lang: "en", date: DATE, dateLabel: LABEL, disclaimer: NOTE };

module.exports = [
  // ───────────── Full exam guide ─────────────
  {
    ...base,
    slug: "ielts-exam-guide",
    title: "IELTS Test Explained: Format, Timing, Band Scores, Academic vs General | BandLogic",
    description: "The whole IELTS test on one page: the four papers and their timing, Academic vs General Training, how the overall band is calculated with worked examples, and an 8-week study plan.",
    h1: "The IELTS test explained: format, timing and band scores",
    kicker: "IELTS · Complete guide",
    minutes: 9,
    about: ["IELTS", "IELTS Academic", "IELTS General Training"],
    lead: "IELTS is an English test with <strong>four papers: Listening, Reading, Writing and Speaking</strong>. It takes about 2 hours 45 minutes, there is no pass or fail, and you get a band from 0 to 9 for each paper plus an overall band. This page shows how the parts fit together and links to a detailed guide for each one.",
    facts: [
      ["Papers", "Listening, Reading, Writing, Speaking"],
      ["Total time", "About 2 hours 45 minutes"],
      ["Scores", "Band 0–9 per paper, in half bands, plus an overall band"],
      ["Pass mark", "None. Each university, employer or visa office sets its own minimum"],
      ["Two versions", "Academic and General Training. Listening and Speaking are identical"],
    ],
    toc: [["papers", "The four papers"], ["versions", "Academic or General Training?"], ["overall", "How the overall band is calculated"], ["bands", "What each band means"], ["plan", "An 8-week study plan"]],
    body: `
      <h2 id="papers">The four papers</h2>${table(["Paper", "Time", "What you do", "Guide"], [
        ["Listening", "About 30 min", "4 recordings, 40 questions, each recording played once", '<a href="/blog/ielts-listening-reading-guide.html">Listening and Reading</a>'],
        ["Reading", "60 min", "3 sections, 40 questions, no extra time for the answer sheet", '<a href="/blog/true-false-not-given-ielts.html">True/False/Not Given practice</a>'],
        ["Writing", "60 min", "Task 1 (150+ words) and Task 2 (250+ words). Task 2 counts double", '<a href="/blog/ielts-writing-task-1-guide.html">Task 1</a> · <a href="/blog/ielts-writing-task-2-guide.html">Task 2</a>'],
        ["Speaking", "11–14 min", "A recorded interview with an examiner in three parts", '<a href="/blog/ielts-speaking-test-guide.html">Speaking</a>'],
      ])}
      <p>Listening, Reading and Writing are taken one after the other, with no break. Speaking may be on the same day or on another day close to it; your test centre tells you which.</p>

      <h2 id="versions">Academic or General Training?</h2>${table(["", "Academic", "General Training"], [
        ["<strong>Usually for</strong>", "University study, professional registration", "Migration, work, training below degree level"],
        ["<strong>Reading</strong>", "3 long texts from books, journals and magazines", "Shorter everyday and workplace texts, then one long text"],
        ["<strong>Writing Task 1</strong>", "Describe a chart, table, map or process", 'Write a <a href="/blog/ielts-general-writing-letters.html">letter</a>'],
        ["<strong>Writing Task 2</strong>", "Essay", "Essay"],
        ["<strong>Listening, Speaking</strong>", "Same test", "Same test"],
      ])}
      <p>Don't choose by difficulty. Choose the version your university, employer or immigration office asks for in writing, because most of them accept only one.</p>

      <h2 id="overall">How the overall band is calculated</h2>
      <p>The overall band is the average of your four scores, with each paper counting equally. An average ending in <strong>.25 rounds up to the next half band</strong>, and one ending in <strong>.75 rounds up to the next whole band</strong>. Anything else goes to the nearest half or whole band.</p>${table(["Listening", "Reading", "Writing", "Speaking", "Average", "Overall"], [
        ["6.5", "6.5", "5.0", "7.0", "6.25", "<strong>6.5</strong>"],
        ["7.5", "7.0", "6.0", "6.5", "6.75", "<strong>7.0</strong>"],
        ["6.5", "6.0", "6.0", "6.0", "6.125", "<strong>6.0</strong>"],
      ])}
      <p>The second row shows why this matters: a Writing 6.0 can still give an overall 7.0. Check whether your university also asks for a minimum in <em>each</em> paper, because many do, and a high overall band won't replace a missing one.</p>

      <h2 id="bands">What each band means</h2>${table(["Band", "Level", "In practice"], [
        ["9", "Expert", "Full command of the language"],
        ["8", "Very good", "Only occasional, unsystematic mistakes"],
        ["7", "Good", "Handles complex language well, with some mistakes"],
        ["6", "Competent", "Generally effective despite mistakes and misunderstandings"],
        ["5", "Modest", "Copes with overall meaning, makes many mistakes"],
        ["4", "Limited", "Basic competence in familiar situations"],
      ])}

      <h2 id="plan">An 8-week study plan</h2>
      <ol>
        <li><strong>Week 1: measure.</strong> Do one timed test of each paper. Write down your weakest paper and the gap to your target.</li>
        <li><strong>Weeks 2–3: learn the question types.</strong> In Reading and Listening, marks are lost to the format as often as to the language.</li>
        <li><strong>Weeks 4–5: write and speak with correction.</strong> Two essays and three recorded speaking answers a week, each checked for repeated mistakes.</li>
        <li><strong>Week 6: fix your top five mistakes.</strong> Rewrite old answers instead of only producing new ones.</li>
        <li><strong>Week 7: full timed tests.</strong> Listening, Reading and Writing in a row, without a break.</li>
        <li><strong>Week 8: light practice.</strong> One section a day, and check your ID and test-day instructions.</li>
      </ol>
      <p>Eight weeks of steady work usually sharpens your exam technique. Moving your actual English up a level takes longer, so plan for several months if you need more than half a band.</p>`,
    cta: { title: "Find your starting band", text: "Record a speaking answer or paste an essay in BandLogic. You get an estimated band for each criterion and a numbered list of your mistakes. Free to start.", button: "Start practising →" },
    faq: [
      ["How long is the IELTS test?", "About 2 hours 45 minutes: Listening about 30 minutes, Reading 60, Writing 60 and Speaking 11 to 14."],
      ["Can you fail IELTS?", "No. There is no pass or fail. You get a band score, and each organisation decides which score it accepts."],
      ["How is the overall IELTS band rounded?", "The four scores are averaged. An average ending in .25 goes up to the next half band, and one ending in .75 goes up to the next whole band."],
      ["Is General Training easier than Academic?", "The General Training reading texts are easier, but you need more correct answers for the same band. Speaking and Listening are identical."],
    ],
    sources: [["IELTS: scoring in detail", "https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail"], ["British Council: how IELTS is assessed", "https://takeielts.britishcouncil.org/results/how-is-ielts-assessed"]],
  },

  // ───────────── True/False/Not Given ─────────────
  {
    ...base,
    slug: "true-false-not-given-ielts",
    title: "IELTS True, False, Not Given: Method and Practice With Answers | BandLogic",
    description: "How to tell False from Not Given in IELTS Reading: a three-step method, the trap words to check, and an original practice passage with eight questions and explained answers.",
    h1: "IELTS True, False, Not Given: a method and practice with answers",
    kicker: "IELTS · Reading",
    minutes: 8,
    about: ["IELTS Reading", "True False Not Given"],
    lead: "Most people lose marks on True/False/Not Given for one reason: they mix up <strong>False</strong> and <strong>Not Given</strong>. The test is simple. If the passage <em>contradicts</em> the statement, it's False. If the passage <em>doesn't say</em>, it's Not Given, even when you are sure what the answer is in real life.",
    facts: [
      ["True", "The passage says the same thing in other words"],
      ["False", "The passage says something that can't be true at the same time"],
      ["Not Given", "The passage doesn't tell you either way"],
      ["Yes / No / Not Given", "Same logic, but about the writer's opinions or claims"],
      ["Order", "The answers come in the same order as the text"],
    ],
    toc: [["method", "The three-step method"], ["traps", "Words that change the answer"], ["practice", "Practice passage"], ["answers", "Answers explained"]],
    body: `
      <h2 id="method">The three-step method</h2>
      <ol>
        <li><strong>Find the place.</strong> Use names, numbers and unusual words in the statement to find the one or two sentences about it.</li>
        <li><strong>Find the claim.</strong> Underline what the statement says <em>about</em> that topic: how many, when, who, always or sometimes.</li>
        <li><strong>Ask one question:</strong> "Could this statement be true if the passage is true?"
          <ul>
            <li>It must be true → <strong>True</strong></li>
            <li>It can't be true → <strong>False</strong></li>
            <li>It might be, you can't tell → <strong>Not Given</strong></li>
          </ul>
        </li>
      </ol>
      <p>Finding the topic in the text is not enough. Not Given statements are nearly always about something the passage mentions, with one detail the passage never covers.</p>

      <h2 id="traps">Words that change the answer</h2>${table(["Type", "Examples", "Why it matters"], [
        ["Quantity", "all, most, some, few, the only", '"Some farmers" in the text makes "all farmers" wrong or unproven'],
        ["Frequency", "always, usually, rarely, never", '"Usually" does not mean "always"'],
        ["Certainty", "will, may, is thought to", "A possibility is not a fact"],
        ["Comparison", "more than, the largest, as … as", "Both things must actually be compared in the text"],
        ["Cause", "because of, led to, results in", "Two events next to each other are not cause and effect"],
      ])}

      <h2 id="practice">Practice passage</h2>
      <p class="note">This passage was written for practice. The place and the figures are invented.</p>
      <blockquote>
        <p><strong>The bicycle library of Harwell Bay</strong></p>
        <p>In 2014 the small coastal town of Harwell Bay opened what it called a bicycle library. Residents could borrow a bicycle for up to three weeks, free of charge, in the same way that they borrowed books. The idea came from a retired teacher, Ellen Marsh, who had noticed how many bicycles were standing unused in garages around the town.</p>
        <p>The library began with 22 donated bicycles, most of which needed repair. Students from the local technical college did the work as part of their training. Within two years the collection had grown to 140, including a small number of cargo bicycles that could carry shopping or children. These quickly became the most requested items, and borrowers often had to wait several weeks for one.</p>
        <p>The council had hoped that the scheme would reduce car traffic in the town centre. A survey in 2017 found that a third of borrowers had used a car less often, although most of them described the change as slight. The project's effect on health was not measured. Even so, three neighbouring towns have since opened bicycle libraries of their own, and Harwell Bay now lends out tools and camping equipment as well.</p>
      </blockquote>
      <p>Are these statements True, False or Not Given?</p>
      <ol>
        <li>Residents paid a small fee to borrow a bicycle.</li>
        <li>Ellen Marsh had worked as a teacher.</li>
        <li>Most of the first bicycles were in good condition.</li>
        <li>The students were paid for repairing the bicycles.</li>
        <li>Cargo bicycles were in greater demand than other bicycles.</li>
        <li>Most borrowers said they used their car much less.</li>
        <li>The scheme improved the health of residents.</li>
        <li>Harwell Bay now lends other things besides bicycles.</li>
      </ol>

      <h2 id="answers">Answers explained</h2>
      <ol>
        <li><strong>False.</strong> The bicycles were lent "free of charge".</li>
        <li><strong>True.</strong> She was "a retired teacher".</li>
        <li><strong>False.</strong> Most of them "needed repair".</li>
        <li><strong>Not Given.</strong> The work was part of their training, but the text doesn't say whether they were paid. If you answered False, you guessed.</li>
        <li><strong>True.</strong> They were "the most requested items".</li>
        <li><strong>False.</strong> Only a third used a car less often, and most of those called the change "slight".</li>
        <li><strong>Not Given.</strong> The effect on health "was not measured", so we don't know. It is not False, because the text never says that health stayed the same.</li>
        <li><strong>True.</strong> It also lends "tools and camping equipment".</li>
      </ol>
      <p>Questions 4 and 7 are the typical traps. In both, the topic is in the text and your common sense offers an answer, but the passage doesn't.</p>`,
    cta: { title: "Practise with new passages", text: "BandLogic creates new IELTS Reading passages and explains every answer, so you can see exactly why a statement was Not Given.", button: "Practise Reading →" },
    faq: [
      ["What is the difference between False and Not Given in IELTS?", "False means the passage contradicts the statement. Not Given means the passage doesn't contain enough information to decide, even if the topic is mentioned."],
      ["Are True/False/Not Given answers in order?", "Yes. The answers appear in the passage in the same order as the statements, so each answer comes after the previous one."],
      ["Can I write T, F and NG?", "Follow the instructions on your question paper. Writing the full words TRUE, FALSE or NOT GIVEN is the safest choice."],
      ["What is the difference between True/False/Not Given and Yes/No/Not Given?", "True/False/Not Given is about facts in the passage. Yes/No/Not Given is about the writer's views or claims. The method is the same."],
    ],
    sources: [["IELTS: sample test questions", "https://ielts.org/take-a-test/preparation-resources/sample-test-questions"]],
  },

  // ───────────── Speaking Part 1 ─────────────
  {
    ...base,
    slug: "ielts-speaking-part-1-questions",
    title: "IELTS Speaking Part 1: 40 Practice Questions and Sample Answers | BandLogic",
    description: "40 IELTS Speaking Part 1 practice questions on ten common topics, a simple answer pattern, sample answers with notes on what makes them work, and the habits that lower your band.",
    h1: "IELTS Speaking Part 1: 40 practice questions and sample answers",
    kicker: "IELTS · Speaking",
    minutes: 7,
    about: ["IELTS Speaking Part 1"],
    lead: "Part 1 lasts <strong>4 to 5 minutes</strong>. The examiner asks short questions about you: your home, your work or studies, and everyday topics. Aim for <strong>two to four sentences</strong> per answer: answer directly, add a reason or a detail, then stop.",
    facts: [
      ["Time", "4–5 minutes"],
      ["Topics", "Home, work or study, then everyday topics"],
      ["Good answer length", "2–4 sentences, about 10–20 seconds"],
      ["Preparation time", "None"],
      ["Marked on", "Fluency, vocabulary, grammar and pronunciation, across all three parts"],
    ],
    toc: [["pattern", "A pattern that works"], ["samples", "Sample answers"], ["questions", "40 practice questions"], ["mistakes", "Habits that lower your band"]],
    body: `
      <h2 id="pattern">A pattern that works</h2>
      <p><strong>Answer → reason or detail → small extra.</strong> The extra can be an example, a contrast or a feeling. You don't need all three every time; using the same pattern for every answer starts to sound mechanical.</p>

      <h2 id="samples">Sample answers</h2>
      <blockquote><strong>Do you work or are you a student?</strong><br />"I'm a student, actually. I'm in my third year of civil engineering, so at the moment I spend most of my time on a bridge design project, which is harder than it sounds."</blockquote>
      <p><em>Why it works:</em> a direct answer, one specific detail and a natural comment. "Harder than it sounds" is simple but idiomatic.</p>
      <blockquote><strong>Do you like cooking?</strong><br />"Not really, to be honest. I can make a few simple things like omelettes, but I usually get bored halfway through. My sister's the cook in our family."</blockquote>
      <p><em>Why it works:</em> a negative answer is fine. It uses a contrast with "but" and moves naturally from the speaker to the family.</p>
      <blockquote><strong>Has your hometown changed much?</strong><br />"Yes, quite a lot. When I was a child there was only one main road, and now there's a ring road and a huge shopping centre. I do miss the old market, though."</blockquote>
      <p><em>Why it works:</em> the answer moves between past and present correctly, which shows grammatical range without trying to.</p>

      <h2 id="questions">40 practice questions</h2>
      <p>These are typical of the style of Part 1. Nobody can tell you the exact questions in your test, so practise answering freely instead of memorising.</p>
      <h3>Home and hometown</h3>
      <ol><li>Do you live in a house or a flat?</li><li>Which room do you like most?</li><li>What is your area like?</li><li>Would you like to live somewhere else one day?</li></ol>
      <h3>Work and study</h3>
      <ol start="5"><li>What do you do, or what are you studying?</li><li>Why did you choose it?</li><li>What is the most difficult part?</li><li>What would you like to do in the future?</li></ol>
      <h3>Daily routine</h3>
      <ol start="9"><li>What time do you usually get up?</li><li>Which part of the day do you like best?</li><li>Is your weekend different from your weekdays?</li><li>Would you like to change anything in your routine?</li></ol>
      <h3>Food</h3>
      <ol start="13"><li>What is your favourite meal?</li><li>Do you often eat out?</li><li>Did you like different food as a child?</li><li>Who does the cooking in your home?</li></ol>
      <h3>Music and films</h3>
      <ol start="17"><li>What kind of music do you listen to?</li><li>Have you ever learnt an instrument?</li><li>Do you prefer films at home or in the cinema?</li><li>Do you watch films more than once?</li></ol>
      <h3>Technology</h3>
      <ol start="21"><li>What do you use your phone for most?</li><li>Could you live without the internet for a week?</li><li>Do you prefer calling or sending messages?</li><li>Is there an app you use every day?</li></ol>
      <h3>Travel and transport</h3>
      <ol start="25"><li>How do you travel to work or class?</li><li>Do you enjoy long journeys?</li><li>Where did you last go on holiday?</li><li>Do you prefer to travel alone or with others?</li></ol>
      <h3>Weather and nature</h3>
      <ol start="29"><li>What kind of weather do you like?</li><li>Does the weather change your mood?</li><li>Are there parks near your home?</li><li>Did you spend much time outdoors as a child?</li></ol>
      <h3>Reading and learning</h3>
      <ol start="33"><li>Do you read much?</li><li>Do you prefer paper books or a screen?</li><li>What was your favourite subject at school?</li><li>Is there a skill you would like to learn?</li></ol>
      <h3>Friends and free time</h3>
      <ol start="37"><li>How often do you see your friends?</li><li>What do you usually do together?</li><li>Do you prefer a busy or a quiet weekend?</li><li>Have your hobbies changed over the years?</li></ol>

      <h2 id="mistakes">Habits that lower your band</h2>
      <ul>
        <li><strong>One-word answers.</strong> "Yes, I do." gives the examiner nothing to mark.</li>
        <li><strong>Memorised speeches.</strong> Examiners are trained to notice them, and they usually don't fit the question.</li>
        <li><strong>Repeating the question</strong> at the start of every answer.</li>
        <li><strong>Ignoring the tense.</strong> "Did you…?" needs a past answer, "Would you like to…?" needs "I'd like to" or "I would".</li>
        <li><strong>Talking too long.</strong> If the examiner interrupts you, it isn't a bad sign, but save your long answers for <a href="/blog/ielts-speaking-part-2-cue-cards.html">Part 2</a> and <a href="/blog/ielts-speaking-part-3-questions.html">Part 3</a>.</li>
      </ul>`,
    cta: { title: "Answer out loud and get corrected", text: "Choose a Part 1 question in BandLogic, record your answer and see your transcript, estimated bands and every mistake.", button: "Practise Part 1 →" },
    faq: [
      ["How long should my answers be in IELTS Speaking Part 1?", "About two to four sentences, or 10 to 20 seconds. Answer directly and add one reason or detail."],
      ["Can I give a negative answer?", "Yes. You are marked on your English, not your opinions. \"Not really\" followed by a reason is a perfectly good answer."],
      ["What if I don't understand the question?", "Ask the examiner to repeat it, for example \"Sorry, could you say that again, please?\". Asking once or twice is normal."],
      ["Are Part 1 questions the same for Academic and General Training?", "Yes. The Speaking test is the same in both versions."],
    ],
  },

  // ───────────── Speaking Part 3 ─────────────
  {
    ...base,
    slug: "ielts-speaking-part-3-questions",
    title: "IELTS Speaking Part 3: Questions, Answer Structures and Samples | BandLogic",
    description: "IELTS Speaking Part 3 explained: the six question types, a structure for each, useful phrases for opinions, comparison and speculation, 30 practice questions and sample answers.",
    h1: "IELTS Speaking Part 3: question types, structures and sample answers",
    kicker: "IELTS · Speaking",
    minutes: 8,
    about: ["IELTS Speaking Part 3"],
    lead: "Part 3 is a <strong>4 to 5 minute discussion</strong> linked to your Part 2 topic. The questions are no longer about you. They're about people in general, society and the future. Good answers are <strong>four to six sentences</strong>: an opinion, a reason, an example, and often a limit such as \"it depends on…\".",
    facts: [
      ["Time", "4–5 minutes"],
      ["Topic", "Linked to your Part 2 cue card, but more abstract"],
      ["Good answer length", "4–6 sentences, about 30–45 seconds"],
      ["What it tests", "Explaining, comparing, evaluating and speculating"],
      ["Follow-up questions", "Normal. The examiner reacts to what you say"],
    ],
    toc: [["types", "Six question types"], ["structure", "How to build an answer"], ["samples", "Sample answers"], ["phrases", "Useful phrases"], ["questions", "30 practice questions"]],
    body: `
      <h2 id="types">Six question types</h2>${table(["Type", "Example", "What to do"], [
        ["Opinion", "Should schools teach cooking?", "State your view, then give your best reason"],
        ["Comparison", "How is shopping different from 30 years ago?", "Use both sides: then and now, A and B"],
        ["Cause", "Why do people move to big cities?", "Give two causes and explain one properly"],
        ["Effect", "How does tourism affect small towns?", "Name a good and a bad effect"],
        ["Solution", "How can cities reduce noise?", "Suggest something and say who should do it"],
        ["Future", "Will people still read paper books in 50 years?", "Speculate: might, is likely to, I doubt"],
      ])}

      <h2 id="structure">How to build an answer</h2>
      <ol>
        <li><strong>Position:</strong> "I think so, at least in big cities."</li>
        <li><strong>Reason:</strong> "The main reason is that…"</li>
        <li><strong>Example, about people in general:</strong> "For instance, a lot of young families…"</li>
        <li><strong>Limit or contrast:</strong> "That said, it's different in the countryside, where…"</li>
      </ol>
      <p>The last step is what many candidates leave out. It gives you a natural reason to use a complex sentence.</p>

      <h2 id="samples">Sample answers</h2>
      <blockquote><strong>Why do some people prefer to live in small towns?</strong><br />"I think it's mainly about the pace of life. In a small town you can get everywhere in ten minutes, so people don't lose two hours a day in traffic. There's also a stronger sense of community, because neighbours tend to know each other. Having said that, it probably suits people with stable jobs more than someone who's just starting a career."</blockquote>
      <p><em>What to copy:</em> two reasons, with the first one explained. "Tend to" avoids claiming that it's always true. The last sentence adds a limit.</p>
      <blockquote><strong>Will robots replace teachers in the future?</strong><br />"Not completely, I'd say. They might take over routine things like marking tests, and that could actually be useful. But children also learn from how an adult reacts to them, and I doubt a machine could do that convincingly. If anything, teachers will probably spend less time on paperwork and more time with individual students."</blockquote>
      <p><em>What to copy:</em> three different ways to speculate: "might", "I doubt" and "will probably".</p>

      <h2 id="phrases">Useful phrases</h2>${table(["Purpose", "Phrases"], [
        ["Opinion", "I'd say… · As far as I can see… · I'm not convinced that…"],
        ["Generalising", "Generally speaking… · People tend to… · In most cases…"],
        ["Comparing", "Compared with… · whereas… · far more … than…"],
        ["Conceding", "That said… · Having said that… · It depends on…"],
        ["Speculating", "It's likely that… · might well… · I wouldn't be surprised if…"],
        ["Buying time", "That's not something I've thought about before, but…"],
      ])}
      <p>Learn five or six of these well. Using a phrase you can't control is worse than using a simple one correctly.</p>

      <h2 id="questions">30 practice questions</h2>
      <h3>Education</h3>
      <ol><li>Should university be free for everyone?</li><li>What makes a good teacher?</li><li>Is learning online as effective as learning in a classroom?</li><li>Why do some children dislike school?</li><li>How might schools change in the next 20 years?</li></ol>
      <h3>Technology</h3>
      <ol start="6"><li>Do people rely too much on their phones?</li><li>How has technology changed the way families communicate?</li><li>Should young children use tablets?</li><li>Why do older people sometimes avoid new technology?</li><li>Which jobs will disappear because of technology?</li></ol>
      <h3>Environment</h3>
      <ol start="11"><li>Who is responsible for protecting the environment, individuals or governments?</li><li>Why is recycling difficult in some places?</li><li>How can cities encourage people to drive less?</li><li>Are young people more interested in the environment than their parents?</li><li>Will people change how they travel in the future?</li></ol>
      <h3>Work</h3>
      <ol start="16"><li>Is a high salary more important than enjoying your job?</li><li>What are the advantages of working from home?</li><li>Why do people change jobs more often now?</li><li>Should people retire later?</li><li>What makes a good manager?</li></ol>
      <h3>Society and culture</h3>
      <ol start="21"><li>Why are traditional festivals important?</li><li>How does tourism change local culture?</li><li>Do people have less free time than in the past?</li><li>Why do some people enjoy living alone?</li><li>Are famous people good role models?</li></ol>
      <h3>Health and cities</h3>
      <ol start="26"><li>Why do people know what is healthy but not do it?</li><li>Should governments tax unhealthy food?</li><li>What makes a city pleasant to live in?</li><li>Why are public parks important?</li><li>Will big cities keep growing?</li></ol>`,
    cta: { title: "Practise Part 3 with feedback", text: "Record a Part 3 answer in BandLogic and get your transcript, an estimated band for each criterion and corrections for every mistake.", button: "Practise Part 3 →" },
    faq: [
      ["How long should IELTS Speaking Part 3 answers be?", "About four to six sentences, or 30 to 45 seconds. Give an opinion, explain one reason well and add an example or a limit."],
      ["Can I talk about my own experience in Part 3?", "Briefly, as an example. Most questions are about people in general, so return to the general point afterwards."],
      ["What if I have no opinion on the topic?", "Say so naturally and then think aloud, for example \"I haven't really thought about that, but I suppose…\". You are marked on language, not knowledge."],
      ["Why does the examiner keep asking \"why\"?", "It's normal. Follow-up questions give you the chance to extend your answer and show more language."],
    ],
  },

  // ───────────── General Training letters ─────────────
  {
    ...base,
    slug: "ielts-general-writing-letters",
    title: "IELTS General Training Letters: 3 Model Letters and Phrases | BandLogic",
    description: "IELTS General Training Writing Task 1: how to choose between a formal, semi-formal and informal letter, three full model letters, opening and closing phrases and a checklist.",
    h1: "IELTS General Training letters: formal, semi-formal and informal models",
    kicker: "IELTS General Training · Writing Task 1",
    minutes: 8,
    about: ["IELTS General Training Writing Task 1", "letter writing"],
    lead: "In General Training Writing Task 1 you write a letter of <strong>at least 150 words in about 20 minutes</strong>. You get a situation and three bullet points. Two things decide most of your score: <strong>cover all three points</strong>, and <strong>use the right tone</strong> for the person you're writing to.",
    facts: [
      ["Length", "At least 150 words; 160–190 is a good target"],
      ["Time", "About 20 minutes"],
      ["Must include", "All three bullet points"],
      ["Addresses", "Not needed. Start with \"Dear …\""],
      ["Weight", "Task 2 counts twice as much as this letter"],
    ],
    toc: [["tone", "Choose the tone first"], ["formal", "Model 1: formal"], ["semi", "Model 2: semi-formal"], ["informal", "Model 3: informal"], ["phrases", "Phrases by purpose"], ["check", "Two-minute checklist"]],
    body: `
      <h2 id="tone">Choose the tone first</h2>${table(["Tone", "You write to", "Start", "End"], [
        ["Formal", "Someone whose name you don't know: a company, a council", "Dear Sir or Madam,", "Yours faithfully,"],
        ["Semi-formal", "Someone you know by name but not privately: a landlord, a manager", "Dear Mrs Cole,", "Yours sincerely, / Kind regards,"],
        ["Informal", "A friend or relative", "Dear Sam, / Hi Sam,", "Best wishes, / See you soon,"],
      ])}

      <h2 id="formal">Model 1: formal</h2>
      <p><em>You bought a kettle online and it arrived damaged. Write to the shop. Say what you bought and when · describe the problem · say what you want the shop to do.</em></p>
      <blockquote>
        <p>Dear Sir or Madam,</p>
        <p>I am writing to complain about an electric kettle which I ordered from your website on 3 May and received yesterday.</p>
        <p>Unfortunately, the product was damaged when it arrived. The lid is cracked and does not close properly, so steam escapes while the water is heating. In addition, the power cable is loose, and I am concerned that the kettle may not be safe to use. The box itself was in good condition, which suggests that the fault occurred before delivery.</p>
        <p>I contacted your customer service team by telephone this morning, but I was told that I would have to pay for the return myself. I do not consider this reasonable, as the item was faulty.</p>
        <p>I would therefore be grateful if you could arrange for the kettle to be collected at your expense and send me a replacement within the next ten days. If this is not possible, I would like a full refund.</p>
        <p>I look forward to hearing from you.</p>
        <p>Yours faithfully,<br />Daniel Reyes</p>
      </blockquote>

      <h2 id="semi">Model 2: semi-formal</h2>
      <p><em>You rent a flat and would like to keep a small pet. Write to your landlord. Explain the situation · say why it will not cause problems · ask for permission.</em></p>
      <blockquote>
        <p>Dear Mrs Cole,</p>
        <p>I hope you are well. I am writing to ask whether you would allow me to keep a cat in the flat at 14 Mill Street.</p>
        <p>My aunt is moving abroad next month and cannot take her cat with her. He is seven years old and very calm, and I have looked after him many times in the past, so I would be happy to give him a home.</p>
        <p>I understand that you may be worried about damage or noise. He is used to living indoors, he does not scratch furniture, and as you know, the floors in the flat are wooden and easy to clean. I would of course pay for any damage, and I would be willing to increase the deposit if that would help.</p>
        <p>Would you be able to let me know by the end of the month? If you would like to meet the cat first, you are welcome to visit at any time that suits you.</p>
        <p>Thank you for considering this.</p>
        <p>Kind regards,<br />Amira Hassan</p>
      </blockquote>

      <h2 id="informal">Model 3: informal</h2>
      <p><em>A friend is coming to your town for the first time. Write to your friend. Say how you feel about the visit · suggest what you could do together · tell them what to bring.</em></p>
      <blockquote>
        <p>Hi Lena,</p>
        <p>I've just read your message and I'm so happy you're finally coming! It's been nearly two years since we last saw each other, so we've got a lot to catch up on.</p>
        <p>I've already got a few ideas. On Saturday morning we could walk up to the old fort, because the view is amazing before it gets too hot. After that I'd love to take you to my favourite café by the river. They do a lemon cake you'll never forget! In the evening there's an open-air concert in the park, and if you're not too tired, we could go to that too.</p>
        <p>You don't need to pack much, but do bring comfortable shoes, as we'll be walking quite a bit. It can also get surprisingly cold at night, so don't forget a jacket. Oh, and leave some space in your bag for the market on Sunday!</p>
        <p>Let me know what time your train gets in and I'll pick you up.</p>
        <p>Can't wait to see you!</p>
        <p>Love,<br />Nora</p>
      </blockquote>

      <h2 id="phrases">Phrases by purpose</h2>${table(["Purpose", "Formal", "Informal"], [
        ["Why you're writing", "I am writing to enquire about…", "Just a quick note to…"],
        ["Asking", "I would be grateful if you could…", "Could you…? / Any chance you could…?"],
        ["Apologising", "Please accept my apologies for…", "I'm really sorry about…"],
        ["Complaining", "I was disappointed to find that…", "I wasn't too happy about…"],
        ["Suggesting", "May I suggest that…", "How about…? / Why don't we…?"],
        ["Closing", "I look forward to hearing from you.", "Write soon! / Let me know."],
      ])}

      <h2 id="check">Two-minute checklist</h2>
      <ul>
        <li>Is every bullet point covered with at least two sentences?</li>
        <li>Is the reason for writing clear in the first sentence or two?</li>
        <li>Is the tone the same from start to finish? No "I'm gonna" in a formal letter and no "I would be grateful" to a friend.</li>
        <li>Do the opening and closing match? "Dear Sir or Madam" goes with "Yours faithfully".</li>
        <li>Is it over 150 words?</li>
      </ul>`,
    cta: { title: "Get your writing corrected", text: "Paste your answer into BandLogic to see an estimated band for each criterion and a numbered list of every mistake with its correction.", button: "Check my writing →" },
    faq: [
      ["How many words should an IELTS General letter have?", "At least 150. Around 160 to 190 words is enough to cover all three points without losing time for Task 2."],
      ["Do I have to write my address?", "No. Begin with the greeting, for example \"Dear Sir or Madam,\"."],
      ["Can I use contractions in the letter?", "Yes in an informal letter. Avoid them in a formal one."],
      ["Can I invent details?", "Yes. You are expected to invent names, dates and reasons, as long as they fit the situation."],
    ],
  },
];
