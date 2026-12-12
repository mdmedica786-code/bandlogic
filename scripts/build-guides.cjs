// Builds every generated exam guide and keeps the pages that list them in sync:
// "Keep reading" links, blog/index.html cards, sitemap.xml and llms.txt.
// Run from the repo root: node scripts/build-guides.cjs
//
// To add a guide: add the page to a guides-*.cjs file and one line to GUIDES below.
const fs = require("fs");
const path = require("path");
const { render } = require("./guide-template.cjs");

const PUB = path.join(__dirname, "..", "client", "public");
const BLOG = path.join(PUB, "blog");
const SITE = "https://bandlogic.online";
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");

// slug, group, tag, title, description, date, related slugs
const GUIDES = [
  ["german-pronunciation-guide", "goethe", "German · Pronunciation", "German pronunciation guide: 70 words with IPA and video clips", "How to say ch, r, ü, ö, z, w, v, sp and st, with example words you can hear in real videos.", "2026-12-13", ["goethe-a2-sprechen", "goethe-b1-sprechen-pruefung", "goethe-b2-sprechen", "goethe-zertifikat-practice-test"]],
  ["goethe-zertifikat-practice-test", "goethe", "Goethe A2 · B1 · B2", "Goethe-Zertifikat A2, B1 and B2: the exam formats compared", "Lesen, Hören, Schreiben and Sprechen in clear tables: item types, listening rules, times and pass marks.", "2026-12-12", ["goethe-b2-exam", "goethe-c1-exam", "goethe-b1-lesen-hoeren", "goethe-a2-sprechen"]],
  ["goethe-c1-exam", "goethe", "Goethe C1", "The Goethe C1 exam: the format since 2024", "All parts of the current C1, what changed from the old exam and how to spot outdated material.", "2026-12-12", ["goethe-b2-exam", "goethe-b2-schreiben", "goethe-b2-sprechen", "goethe-zertifikat-practice-test"]],
  ["goethe-b2-exam", "goethe", "Goethe B2", "The Goethe B2 exam: every Teil, timing and pass mark", "Five reading parts, four listening parts, two texts and a discussion, with points and timing.", "2026-12-12", ["goethe-b2-schreiben", "goethe-b2-sprechen", "goethe-c1-exam", "goethe-zertifikat-practice-test"]],
  ["goethe-b2-schreiben", "goethe", "Goethe B2 · Schreiben", "Goethe B2 Schreiben: model texts, structure and phrases", "A model forum post, a model message, phrases and the mistakes that cost points.", "2026-12-12", ["goethe-b2-exam", "goethe-b2-sprechen", "goethe-b1-schreiben"]],
  ["goethe-b2-sprechen", "goethe", "Goethe B2 · Sprechen · Deutsch", "Goethe B2 Sprechen: Vortrag und Diskussion", "Aufbau des Vortrags, Redemittel für die Diskussion und Themen zum Üben.", "2026-12-12", ["goethe-b2-exam", "goethe-b2-schreiben", "goethe-b1-sprechen-pruefung", "german-pronunciation-guide"], "de"],
  ["goethe-b1-lesen-hoeren", "goethe", "Goethe B1 · Lesen · Hören", "Goethe B1 Lesen and Hören: a strategy for every Teil", "Suggested minutes, typical traps and how to reach 18 of 30.", "2026-12-12", ["goethe-b1-schreiben", "goethe-b1-sprechen-pruefung", "goethe-zertifikat-practice-test"]],
  ["goethe-b1-schreiben", "goethe", "Goethe B1 · Schreiben", "Goethe B1 Schreiben: the three tasks, phrases and a model e-mail", "Informal e-mail, forum post and formal e-mail: how they are marked and what costs points.", "2026-12-11", ["goethe-b1-lesen-hoeren", "goethe-b1-sprechen-pruefung", "goethe-b2-schreiben"]],
  ["goethe-b1-sprechen-pruefung", "goethe", "Goethe B1 · Sprechen · Deutsch", "Goethe B1 Sprechen: Teil 1, 2 und 3 mit Redemitteln", "Ablauf der Paarprüfung, Bewertung, Redemittel und die häufigsten Fehler.", "2026-12-12", ["goethe-b1-schreiben", "goethe-b1-lesen-hoeren", "goethe-b2-sprechen", "goethe-a2-sprechen", "german-pronunciation-guide"], "de"],
  ["goethe-a2-sprechen", "goethe", "Goethe A2 · Sprechen · Deutsch", "Goethe A2 Sprechen: Teil 1, 2 und 3 mit Beispielen", "Fragen zur Person, über das eigene Leben sprechen und einen Termin planen – mit Redemitteln.", "2026-12-12", ["goethe-b1-sprechen-pruefung", "goethe-zertifikat-practice-test", "german-pronunciation-guide"], "de"],
  ["ielts-exam-guide", "ielts", "IELTS · Complete guide", "The IELTS test explained: format, timing and band scores", "The four papers, Academic vs General Training, how the overall band is rounded and an 8-week plan.", "2026-12-12", ["ielts-speaking-test-guide", "ielts-writing-task-2-guide", "ielts-listening-reading-guide", "ielts-general-writing-letters"]],
  ["ielts-speaking-test-guide", "ielts", "Speaking", "The IELTS Speaking test: format, marking and how to practise", "The three parts, the four criteria, what Band 6, 7 and 8 sound like, and a 4-week routine.", "2026-12-12", ["ielts-speaking-part-1-questions", "ielts-speaking-part-2-cue-cards", "ielts-speaking-part-3-questions", "ielts-exam-guide"]],
  ["ielts-speaking-part-1-questions", "ielts", "Speaking Part 1", "IELTS Speaking Part 1: 40 practice questions and sample answers", "Ten common topics, a simple answer pattern and the habits that lower your band.", "2026-12-12", ["ielts-speaking-part-2-cue-cards", "ielts-speaking-part-3-questions", "ielts-speaking-test-guide"]],
  ["ielts-speaking-part-2-cue-cards", "ielts", "Speaking Part 2", "IELTS Speaking Part 2: a 4-step method for the cue card", "Turn the one-minute preparation into a structured two-minute answer, with a worked example.", "2026-12-12", ["ielts-speaking-part-1-questions", "ielts-speaking-part-3-questions", "band-7-collocations"]],
  ["ielts-speaking-part-3-questions", "ielts", "Speaking Part 3", "IELTS Speaking Part 3: question types, structures and samples", "Six question types, useful phrases, 30 practice questions and sample answers.", "2026-12-12", ["ielts-speaking-part-2-cue-cards", "ielts-speaking-part-1-questions", "band-7-collocations"]],
  ["ielts-writing-task-2-guide", "ielts", "Writing Task 2", "IELTS Writing Task 2: essay types, structure and marking", "Five question types, one structure that works for all of them and a model paragraph.", "2026-12-11", ["ielts-writing-task-1-guide", "ielts-general-writing-letters", "band-7-collocations", "ielts-exam-guide"]],
  ["ielts-writing-task-1-guide", "ielts", "Writing Task 1", "IELTS Writing Task 1: charts, maps, processes and letters", "How to write the overview, language for trends, maps and processes.", "2026-12-11", ["ielts-general-writing-letters", "ielts-writing-task-2-guide", "ielts-exam-guide"]],
  ["ielts-general-writing-letters", "ielts", "Writing · General Training", "IELTS General Training letters: three model letters", "Formal, semi-formal and informal models with phrases and a checklist.", "2026-12-12", ["ielts-writing-task-2-guide", "ielts-writing-task-1-guide", "ielts-exam-guide"]],
  ["ielts-listening-reading-guide", "ielts", "Listening · Reading", "IELTS Listening and Reading: question types and scores", "Every question type, approximate score conversion and strategies that save marks.", "2026-12-11", ["true-false-not-given-ielts", "ielts-exam-guide", "ielts-speaking-test-guide"]],
  ["true-false-not-given-ielts", "ielts", "Reading", "IELTS True, False, Not Given: method and practice with answers", "A three-step method, trap words and an original passage with eight explained answers.", "2026-12-12", ["ielts-listening-reading-guide", "ielts-exam-guide", "band-7-collocations"]],
  ["band-7-collocations", "ielts", "Vocabulary", "Band 7+ vocabulary: why collocations beat word lists", "What collocations are, why examiners reward them and how to remember them.", "2026-12-12", ["ielts-speaking-part-3-questions", "ielts-writing-task-2-guide", "ielts-speaking-test-guide"]],
  ["how-ai-scores-ielts-speaking", "ielts", "AI scoring", "How AI scores IELTS Speaking (and where it gets it wrong)", "From transcript to band score, and the honest limits of AI scoring.", "2026-12-12", ["ielts-speaking-test-guide", "ielts-speaking-part-1-questions", "ielts-exam-guide"]],
].map(([slug, group, tag, title, desc, date, related, lang = "en"]) => ({ slug, group, tag, title, desc, date, related, lang }));

const bySlug = new Map(GUIDES.map((g) => [g.slug, g]));

function relatedBlock(slug) {
  const g = bySlug.get(slug);
  if (!g) throw new Error(`Not in GUIDES: ${slug}`);
  const items = g.related.map((s) => {
    const r = bySlug.get(s);
    if (!r) throw new Error(`Unknown related guide ${s} in ${slug}`);
    return `          <li><a href="/blog/${r.slug}.html"${r.lang !== g.lang ? ` hreflang="${r.lang}"` : ""}>${r.title}</a></li>`;
  });
  return `<nav class="related" aria-label="${g.lang === "de" ? "Weiterlesen" : "Keep reading"}">
        <h2>${g.lang === "de" ? "Weiterlesen" : "Keep reading"}</h2>
        <ul>
${items.join("\n")}
        </ul>
      </nav>`;
}

// 1. Generated pages
const generated = new Set();
for (const file of ["./guides-dec2026.cjs", "./guides-ielts-2.cjs", "./guides-goethe-2.cjs", "./guide-pronunciation.cjs"]) {
  const mod = require(file);
  for (const page of mod.pages || mod) {
    const g = bySlug.get(page.slug);
    if (!g) throw new Error(`Add ${page.slug} to GUIDES`);
    fs.writeFileSync(path.join(BLOG, `${page.slug}.html`), render({ ...page, modified: g.date, related: relatedBlock(page.slug) }));
    generated.add(page.slug);
  }
}

// 2. Hand-written pages: only their "Keep reading" block is managed here
for (const g of GUIDES.filter((x) => !generated.has(x.slug))) {
  const file = path.join(BLOG, `${g.slug}.html`);
  let s = read(file);
  const block = relatedBlock(g.slug);
  if (s.includes('<nav class="related"')) s = s.replace(/<nav class="related"[\s\S]*?<\/nav>/, () => block);
  else if (/\n\s*<p>(Also on BandLogic|Weiterlesen|Related|Next):?[\s\S]*?<\/p>\n\s*<\/article>/.test(s))
    s = s.replace(/<p>(Also on BandLogic|Weiterlesen|Related|Next):?(?:(?!<p>)[\s\S])*?<\/p>(\n\s*<\/article>)/, (_, __, end) => block + end);
  else s = s.replace(/\n(\s*)<\/article>/, (_, sp) => `\n      ${block}\n${sp}</article>`);
  fs.writeFileSync(file, s);
}

// 3. Guides list
{
  const file = path.join(BLOG, "index.html");
  let s = read(file);
  const cards = (group) =>
    GUIDES.filter((g) => g.group === group)
      .map((g) => `    <a class="card" href="/blog/${g.slug}.html"${g.lang === "de" ? ' hreflang="de"' : ""}>
      <span class="tag">${g.tag}</span>
      <h3>${g.title}</h3>
      <p>${g.desc}</p>
    </a>`)
      .join("\n\n");
  const block = `<!-- guides:start (built by scripts/build-guides.cjs) -->
    <h2 id="ielts">IELTS</h2>
${cards("ielts")}

    <h2 id="goethe">Goethe-Zertifikat (German)</h2>
${cards("goethe")}
    <!-- guides:end -->`;
  if (s.includes("<!-- guides:start")) s = s.replace(/<!-- guides:start[\s\S]*?<!-- guides:end -->/, () => block);
  else {
    const a = s.indexOf("<h2>Goethe-Zertifikat (German)</h2>");
    const b = s.indexOf('<div class="appcta">');
    if (a < 0 || b < 0) throw new Error("blog/index.html: markers not found");
    s = `${s.slice(0, a)}${block}\n\n    ${s.slice(b)}`;
  }
  fs.writeFileSync(file, s);
}

// 4. Sitemap: add or re-date guide URLs, leave everything else alone
{
  const file = path.join(PUB, "sitemap.xml");
  let s = read(file);
  for (const [loc, date] of [...GUIDES.map((g) => [`${SITE}/blog/${g.slug}.html`, g.date]), [`${SITE}/blog/`, GUIDES.map((g) => g.date).sort().pop()]]) {
    const re = new RegExp(`(<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>\\s*<lastmod>)[^<]*(</lastmod>)`);
    if (re.test(s)) s = s.replace(re, `$1${date}$2`);
    else s = s.replace("</urlset>", `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>`);
  }
  fs.writeFileSync(file, s);
}

// 5. llms.txt guide list
{
  const file = path.join(PUB, "llms.txt");
  const list = (group) =>
    GUIDES.filter((g) => g.group === group)
      .map((g) => `- [${g.title}](${SITE}/blog/${g.slug}.html): ${g.desc}${g.lang === "de" ? " (in German)" : ""}`)
      .join("\n");
  const s = read(file).replace(/## (Guides|IELTS guides)\n[\s\S]*?(?=\n## Free books)/, () => `## IELTS guides\n${list("ielts")}\n\n## Goethe-Zertifikat guides\n${list("goethe")}\n`);
  fs.writeFileSync(file, s);
}

console.log(`${GUIDES.length} guides (${generated.size} generated), index, sitemap and llms.txt updated`);
