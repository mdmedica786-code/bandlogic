// German pronunciation guide (13 December 2026). Built by scripts/build-guides.cjs.
// IPA checked against de.wiktionary.org; every linked word has clips in client/public/aussprache/.
const TOOL = "/pronounce/german";
const say = (w) => `<a href="${TOOL}#${encodeURIComponent(w)}" lang="de">${w}</a>`;
const words = (rows) => `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Word (tap to hear)</th><th>IPA</th><th>Meaning</th></tr></thead>
          <tbody>
${rows.map(([w, ipa, en]) => `            <tr><td>${say(w)}</td><td>[${ipa}]</td><td>${en}</td></tr>`).join("\n")}
          </tbody>
        </table>
      </div>`;

module.exports = [
  {
    lang: "en",
    date: "2026-12-13",
    dateLabel: "13 December 2026",
    slug: "german-pronunciation-guide",
    title: "German Pronunciation Guide: 70 Words with IPA and Video | BandLogic",
    description: "How to pronounce German words: ch, r, ü, ö, z, w, v, sp, st and word endings, with 70 example words, IPA and a free search that plays each word in real YouTube videos.",
    h1: "German pronunciation guide: 70 words you can hear in real videos",
    kicker: "German · Pronunciation",
    minutes: 9,
    about: ["German phonology", "German language"],
    lead: "German spelling is regular: once you know about a dozen rules, you can read most words aloud correctly. This guide gives you the rules, with example words. <strong>Tap any word to hear native speakers say it</strong> in our free <a href=\"/pronounce/german\">German pronunciation search</a>.",
    facts: [
      ["ch", "Soft [ç] in <em>ich</em>, rough [x] in <em>Buch</em>"],
      ["w, v, z", "w = English v · v is usually f · z = ts"],
      ["sp, st", "shp and sht at the start of a word"],
      ["ei, ie, eu", "“eye”, “ee”, “oy”"],
      ["Word endings", "b, d, g sound like p, t, k"],
      ["Stress", "Usually on the first syllable"],
    ],
    toc: [["search", "How to hear any word"], ["ch", "The two ch sounds"], ["umlauts", "ä, ö and ü"], ["vowels", "ei, ie, eu and long vowels"], ["consonants", "z, w, v, s, sp, st, qu and pf"], ["r", "The German r"], ["endings", "Word endings and -ig"], ["hard", "Hard words, piece by piece"], ["doctor", "Words for the doctor and hospital"], ["regions", "Germany, Austria and Switzerland"], ["practise", "A 10-minute daily routine"]],
    body: `
      <h2 id="search">How to hear a German word in real videos</h2>
      <ol>
        <li>Open the <a href="${TOOL}">German pronunciation search</a>. It's free and needs no login.</li>
        <li>Type a word, such as ${say("Krankenhaus")}, or a phrase, such as ${say("ich glaube")}.</li>
        <li>A YouTube video starts just before the speaker says it, and the caption highlights your word.</li>
        <li>Press <strong>Next</strong> for another speaker, or choose <strong>0.75×</strong> to slow it down.</li>
        <li>Set “After the word” to <strong>repeat it</strong> and say it together with the speaker.</li>
      </ol>
      <p>For many words you also see the IPA (the sound spelling used in dictionaries), the syllables and the English meaning. On 13 December 2026 the search covered about 370 videos and 47,000 different word forms, so a rare word may have no clip yet. The page tells you when that happens.</p>

      <h2 id="ch">The two ch sounds: ich and Buch</h2>
      <p><strong>After a, o, u and au</strong>, ch is rough and comes from the back of the mouth: [x], as in Scottish <em>loch</em>. <strong>After all other vowels and after consonants</strong>, it is soft: [ç], like the first sound many people make in English <em>huge</em>. The ending <em>-chen</em> always has the soft sound.</p>${words([
        ["ich", "ɪç", "I"], ["nicht", "nɪçt", "not"], ["Milch", "mɪlç", "milk"], ["Mädchen", "ˈmɛːtçən", "girl"], ["Brötchen", "ˈbʁøːtçən", "bread roll"],
        ["acht", "axt", "eight"], ["Buch", "buːx", "book"], ["auch", "aʊ̯x", "also"], ["Nacht", "naxt", "night"],
        ["sechs", "zɛks", "six"], ["Fuchs", "fʊks", "fox"],
      ])}
      <p>In <em>sechs</em> and <em>Fuchs</em>, <strong>chs</strong> is simply “ks”. Don't replace ch with “k” or “sh”: <em>nackt</em> (naked) and <em>Nacht</em> (night) are different words.</p>

      <h2 id="umlauts">ä, ö and ü</h2>
      <p><strong>ü:</strong> say “ee”, keep your tongue there and round your lips. <strong>ö:</strong> say the German long e, as in <em>Regen</em>, and round your lips. <strong>ä</strong> is close to the e in <em>bed</em>, and it is often longer.</p>${words([
        ["über", "ˈyːbɐ", "over, about"], ["für", "fyːɐ̯", "for"], ["müde", "ˈmyːdə", "tired"], ["fünf", "fʏnf", "five"], ["München", "ˈmʏnçn̩", "Munich"],
        ["schön", "ʃøːn", "beautiful"], ["hören", "ˈhøːʁən", "to hear"], ["Köln", "kœln", "Cologne"], ["zwölf", "t͡svœlf", "twelve"], ["Österreich", "ˈøːstəʁaɪ̯ç", "Austria"],
        ["spät", "ʃpɛːt", "late"], ["Käse", "ˈkɛːzə", "cheese"],
      ])}
      <p>The dots change the meaning: ${say("schon")} [ʃoːn] means “already”, ${say("schön")} [ʃøːn] means “beautiful”.</p>

      <h2 id="vowels">ei, ie, eu and long vowels</h2>
      <p><strong>ei</strong> sounds like “eye” and <strong>ie</strong> like “ee”. A simple trick: say the English name of the second letter. <strong>eu</strong> and <strong>äu</strong> sound like “oy”, and <strong>au</strong> like “ow” in <em>now</em>.</p>${words([
        ["Zeit", "t͡saɪ̯t", "time"], ["Wein", "vaɪ̯n", "wine"], ["Liebe", "ˈliːbə", "love"], ["Bier", "biːɐ̯", "beer"], ["Spiel", "ʃpiːl", "game"],
        ["heute", "ˈhɔɪ̯tə", "today"], ["Leute", "ˈlɔɪ̯tə", "people"], ["Deutschland", "ˈdɔɪ̯t͡ʃˌlant", "Germany"], ["Euro", "ˈɔɪ̯ʁo", "euro"], ["genau", "ɡəˈnaʊ̯", "exactly"],
      ])}
      <p>A vowel is usually <strong>short before a double consonant</strong> (<em>bitte, Wasser</em>) and <strong>long before h or ß</strong> (<em>Lehrer, Straße</em>). That h is silent. A final <strong>-e</strong> is never silent: <em>danke</em> has two syllables.</p>

      <h2 id="consonants">z, w, v, s, sp, st, qu and pf</h2>${words([
        ["zusammen", "t͡suˈzamən", "together (z = ts)"], ["Wasser", "ˈvasɐ", "water (w = English v)"], ["Vater", "ˈfaːtɐ", "father (v = f)"], ["vier", "fiːɐ̯", "four (v = f)"],
        ["sprechen", "ˈʃpʁɛçn̩", "to speak (sp = shp)"], ["Straße", "ˈʃtʁaːsə", "street (st = sht, ß = s)"], ["Stadt", "ʃtat", "city"], ["Student", "ʃtuˈdɛnt", "student"],
        ["Quelle", "ˈkvɛlə", "source (qu = kv)"], ["Quatsch", "kvat͡ʃ", "nonsense (tsch = ch in church)"], ["Pferd", "p͡feːɐ̯t", "horse (pf together)"], ["Apfel", "ˈap͡fl̩", "apple"], ["Psychologie", "psyçoloˈɡiː", "psychology (say the p)"],
      ])}
      <p><strong>s before a vowel</strong> at the start of a word is voiced in standard German, like English z: <em>sechs</em>, <em>sagen</em>. In the south and in Austria it's often a plain s. In loanwords, v can sound like English v: <em>Universität</em>.</p>

      <h2 id="r">The German r</h2>
      <p>At the start of a syllable, r is made in the throat [ʁ], close to a light gargle. <strong>After a long vowel and in the ending -er</strong>, you hardly hear an r: it becomes a short “uh” sound [ɐ]. Speakers in Bavaria, Austria and Switzerland often roll the r with the tongue, and that is also correct.</p>${words([
        ["rot", "ʁoːt", "red"], ["Regen", "ˈʁeːɡn̩", "rain"], ["Rhein", "ʁaɪ̯n", "the Rhine"], ["Lehrer", "ˈleːʁɐ", "teacher"], ["Tür", "tyːɐ̯", "door"],
      ])}

      <h2 id="endings">Word endings: b, d, g and -ig</h2>
      <p>At the end of a word, <strong>b, d and g sound like p, t and k</strong>. The ending <strong>-ig</strong> is [ɪç] in standard German, the same sound as in <em>ich</em>. In the south you often hear [ɪk].</p>${words([
        ["Hund", "hʊnt", "dog"], ["Tag", "taːk", "day"], ["Weg", "veːk", "way"], ["Zug", "t͡suːk", "train"], ["König", "ˈkøːnɪç", "king"], ["wenig", "ˈveːnɪç", "little, few"],
      ])}

      <h2 id="hard">Hard German words, piece by piece</h2>
      <p>Long words are short words joined together. Practise each piece alone, then join them. The first piece usually carries the main stress.</p>${words([
        ["Eichhörnchen", "ˈaɪ̯çˌhœʁnçən", "squirrel: Eich · hörn · chen"], ["Entschuldigung", "ɛntˈʃʊldɪɡʊŋ", "sorry, excuse me: Ent · schul · di · gung"], ["Geschwindigkeit", "ɡəˈʃvɪndɪçkaɪ̯t", "speed: Ge · schwin · dig · keit"],
        ["Schmetterling", "ˈʃmɛtɐlɪŋ", "butterfly: Schmet · ter · ling"], ["tschüss", "t͡ʃʏs", "bye"],
      ])}
      <p>Words that start with <strong>be-, ge-, er-, ver-, zer-, ent-</strong> have the stress on the next syllable, as in <em>Entschuldigung</em>. Many loanwords have it near the end: <em>Student, Psychologie, Universität</em>.</p>

      <h2 id="doctor">Words for the doctor and hospital</h2>${words([
        ["Krankenhaus", "ˈkʁaŋkn̩ˌhaʊ̯s", "hospital"], ["Arzt", "aːɐ̯t͡st", "doctor (man)"], ["Ärztin", "ˈɛːɐ̯t͡stɪn", "doctor (woman)"], ["Schwester", "ˈʃvɛstɐ", "sister, nurse"], ["Schmerzen", "ˈʃmɛʁt͡sn̩", "pain"], ["Blutdruck", "ˈbluːtˌdʁʊk", "blood pressure"], ["Gesundheit", "ɡəˈzʊnthaɪ̯t", "health; also “bless you”"],
      ])}

      <h2 id="regions">Germany, Austria and Switzerland</h2>
      <p>The same word can sound different in Berlin, Vienna and Zürich. <em>China</em> and <em>Chemie</em>, for example, start with [ç] in the standard language, with “k” in the south and often with “sh” elsewhere. In the <a href="${TOOL}">search</a>, choose Germany, Austria or Switzerland to hear speakers from channels in that country. For an exam, choose one standard and stay with it.</p>

      <h2 id="practise">A 10-minute daily routine</h2>
      <ol>
        <li><strong>2 minutes:</strong> choose five words from one table above.</li>
        <li><strong>3 minutes:</strong> listen to three different speakers for each word.</li>
        <li><strong>3 minutes:</strong> repeat each word with the speaker, first at 0.75×, then at normal speed.</li>
        <li><strong>2 minutes:</strong> use every word in a sentence and record yourself on your phone. Listen again and compare.</li>
      </ol>
      <p>This also helps in exams. In the Goethe B2 speaking exam, pronunciation counts for 16 of 100 points.</p>`,
    faq: [
      ["How do you pronounce “ich” in German?", "Say [ɪç]: a short i, then a soft ch, like the first sound many people make in English “huge”. It isn't “ick” or “ish” in standard German, although you can hear both in some regions."],
      ["How do you pronounce Eichhörnchen?", "Say [ˈaɪ̯çˌhœʁnçən] in three pieces: Eich, hörn, chen. Both ch sounds are soft, as in “ich”, and the stress is on Eich."],
      ["How is the German w pronounced?", "Like English v. Wasser starts like “vase”. The German v usually sounds like f, as in Vater and vier."],
      ["What is the difference between schon and schön?", "Schon [ʃoːn] has a long o and means “already”. Schön [ʃøːn] has ö, made with rounded lips, and means “beautiful”."],
      ["Where can I hear a German word in a real video?", "Use the free <a href=\"/pronounce/german\">BandLogic German pronunciation search</a>. Type the word and it plays YouTube clips in which a speaker says it. You don't need an account."],
      ["Is German pronunciation hard?", "The spelling helps you, because the same letters nearly always sound the same. Most learners need extra practice for only a few sounds: ch, r, ö and ü."],
    ],
    sources: [["Wiktionary (IPA)", "https://de.wiktionary.org/"], ["Goethe-Institut: B2 Modellsatz (PDF)", "https://www.goethe.de/pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf"]],
    cta: { title: "Hear it from a native speaker", text: "Type any German word or phrase and listen to it in real YouTube videos. Free, no login.", button: "Open the pronunciation search", href: TOOL },
    disclaimer: "The videos play from YouTube and belong to their channels. BandLogic is an independent practice tool and is not affiliated with YouTube, Wiktionary or the Goethe-Institut.",
  },
];
