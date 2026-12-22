"""Generate the public book pages at client/public/books/*.html (one per book).

Run from the repo root:  python scripts/make_book_pages.py
Edit the BOOKS list below, then re-run; the pages are plain static HTML.
"""
import html
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "client" / "public" / "books"
SITE = "https://bandlogic.online"
AUTHOR_ID = f"{SITE}/founder.html#ilyas"

BOOKS = [
    {
        "slug": "wort-fuer-wort-goethe-a2",
        "title": "Wort für Wort: Goethe-Zertifikat A2",
        "short": "Wort für Wort (Goethe A2)",
        "cover": "/founder/wort-fuer-wort-goethe-a2-cover.jpg",
        "doi": "10.5281/zenodo.25525036",
        "zenodo": "https://zenodo.org/records/25525036",
        "wikidata": "https://www.wikidata.org/wiki/Q142318181",
        "date": "2026-12-22",
        "edition": "Second edition",
        "pages": 1035,
        "langs": ["de", "en"],
        "lang_names": "German and English",
        "subject": "German as a foreign language · Goethe-Zertifikat A2 exam preparation",
        "meta": "Free Goethe A2 self-study book by Ilyas Muhammad: 1,035 pages of glossed German texts, vocabulary, grammar and two mock exams. Free PDF.",
        "lead": "A free self-study book for the Goethe-Zertifikat A2 German exam. It takes learners through the exam word for word: German texts glossed in English, with the vocabulary, grammar and practice you need for A2.",
        "points": [
            "1,035 pages, German with English glosses",
            "Exam-format practice for Lesen, Schreiben and Sprechen, plus a guide to the Hören part",
            "Vocabulary and grammar explained in plain English",
            "Two full mock exams at exact exam length, with keys and model answers",
            "New in the second edition: “Jetzt Sie!” speaking tasks and a “Step to B1” section in all 22 units",
        ],
        "note": "Independent study book. Not affiliated with or endorsed by the Goethe-Institut; “Goethe-Zertifikat” is used only to name the exam. The texts were written with the help of AI tools.",
        "keywords": "Goethe-Zertifikat A2, German A2, Deutsch A2, Goethe A2 book, free German book PDF, Wort für Wort",
    },
    {
        "slug": "speak-with-confidence-multilevel-cefr-speaking",
        "title": "Speak with Confidence: Multilevel CEFR Speaking (B2, C1, C2 Model Answers)",
        "short": "Speak with Confidence (Multilevel CEFR Speaking)",
        "cover": "/founder/speak-with-confidence-cover.jpg",
        "doi": "10.5281/zenodo.24618696",
        "zenodo": "https://zenodo.org/records/24618696",
        "wikidata": "https://www.wikidata.org/wiki/Q142318186",
        "pages": 321,
        "langs": ["en", "uz"],
        "lang_names": "English, with notes in Uzbek",
        "subject": "English speaking · Uzbekistan Multilevel CEFR exam preparation",
        "meta": "Free Multilevel CEFR speaking book by Ilyas Muhammad: B2, C1 and C2 model answers for all four parts, 37 full tests. Free PDF.",
        "lead": "A free speaking book for the Uzbekistan Multilevel CEFR English exam. It gives B2, C1 and C2 model answers for all four parts of the speaking test, so learners can hear what a higher-level answer sounds like and borrow its words.",
        "points": [
            "37 full speaking tests, all four parts",
            "169 model answers at B2, C1 and C2 level",
            "845 key words and collocations",
            "Notes in English and Uzbek; pictures created with AI tools",
        ],
        "note": "Independent study book. Not affiliated with or endorsed by any official exam body.",
        "keywords": "Multilevel CEFR speaking, CEFR speaking book, Uzbekistan Multilevel exam, B2 speaking model answers, free English speaking book PDF",
    },
    {
        "slug": "wort-fuer-wort-wortschatz-a1-c1",
        "title": "Wort für Wort: Wortschatz A1–C1",
        "short": "Wort für Wort (Wortschatz A1–C1)",
        "cover": "/founder/wort-fuer-wort-wortschatz-a1-c1-cover.jpg",
        "doi": "10.5281/zenodo.25397996",
        "zenodo": "https://zenodo.org/records/25397996",
        "wikidata": "https://www.wikidata.org/wiki/Q142825580",
        "date": "2026-12-18",
        "pages": 684,
        "langs": ["de", "en"],
        "lang_names": "German and English",
        "subject": "German vocabulary A1–C1 · chunks, phrases and Redemittel",
        "meta": "Free German vocabulary book by Ilyas Muhammad: 11,208 words A1–C1 with chunks and examples, 1,016 phrases and 1,176 Redemittel, including medical German (FSP). Free PDF.",
        "lead": "A free German vocabulary book from A1 to C1, English → German, with the most common words of each level first. Words come with their article, plural and chunks, so you learn how they are really used.",
        "points": [
            "11,208 words: 9,284 with chunks, 9,027 with an example sentence",
            "1,016 everyday phrases, by level",
            "1,176 Redemittel for speaking and writing, including the medical Fachsprachprüfung (FSP)",
            "German A–Z index; 684 pages, A5",
        ],
        "note": "Independent study book. Not affiliated with or endorsed by the Goethe-Institut or any publisher. Example sentences were written with the help of AI tools.",
        "keywords": "German vocabulary A1-C1, Deutsch Wortschatz, Redemittel, German chunks, Fachsprachprüfung, free German book PDF, Wort für Wort",
    },
]

CSS = """
  :root { --bg:#0f172a; --card:#111c33; --text:#e2e8f0; --muted:#94a3b8; --accent:#a78bfa; }
  * { box-sizing:border-box }
  body { margin:0; background:var(--bg); color:var(--text); font:16px/1.65 system-ui,-apple-system,Segoe UI,Roboto,sans-serif }
  main { max-width:820px; margin:0 auto; padding:40px 16px 56px }
  a { color:var(--accent) }
  .crumb { font-size:.85rem; color:var(--muted); margin-bottom:20px }
  .top { display:flex; gap:28px; align-items:flex-start; flex-wrap:wrap }
  .top img { width:220px; height:auto; border-radius:6px; box-shadow:0 6px 24px #0009; flex:none }
  .top div { flex:1; min-width:260px }
  h1 { font-size:1.75rem; line-height:1.25; margin:0 0 6px }
  .by { color:var(--muted); margin:0 0 16px }
  .btn { display:inline-block; background:var(--accent); color:#0f172a; font-weight:600; text-decoration:none; padding:10px 18px; border-radius:8px; margin:4px 8px 4px 0 }
  .btn.alt { background:transparent; color:var(--accent); border:1px solid var(--accent) }
  h2 { font-size:1.1rem; margin:32px 0 8px; color:var(--accent) }
  section { background:var(--card); border-radius:12px; padding:18px 20px; margin-top:12px }
  ul { padding-left:20px; margin:0 } li { margin:5px 0 }
  table { border-collapse:collapse; width:100% } td { padding:6px 0; vertical-align:top; border-bottom:1px solid #1e293b }
  td:first-child { color:var(--muted); width:38%; padding-right:12px }
  .note { color:var(--muted); font-size:.85rem }
"""


def page(b, others):
    date = b.get("date", "2026-11-28")
    url = f"{SITE}/books/{b['slug']}.html"
    doi_url = f"https://doi.org/{b['doi']}"
    e = html.escape
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Book",
                "@id": f"{url}#book",
                "name": b["title"],
                "url": url,
                "author": {
                    "@type": "Person",
                    "@id": AUTHOR_ID,
                    "name": "Ilyas Muhammad",
                    "alternateName": "Muhammad Ilyas",
                    "url": f"{SITE}/founder.html",
                },
                "publisher": {"@type": "Organization", "name": "NERD_MEDICA"},
                "datePublished": date,
                "inLanguage": b["langs"],
                "numberOfPages": b["pages"],
                "bookFormat": "https://schema.org/EBook",
                "bookEdition": b.get("edition", "First edition"),
                "image": SITE + b["cover"],
                "description": b["lead"],
                "about": b["subject"],
                "keywords": b["keywords"],
                "isAccessibleForFree": True,
                "license": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
                "identifier": {"@type": "PropertyValue", "propertyID": "DOI", "value": b["doi"]},
                "sameAs": [u for u in (doi_url, b["zenodo"], b["wikidata"]) if u],
                "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD",
                           "availability": "https://schema.org/InStock", "url": doi_url},
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Ilyas Muhammad", "item": f"{SITE}/founder.html"},
                    {"@type": "ListItem", "position": 2, "name": b["short"], "item": url},
                ],
            },
        ],
    }
    points = "".join(f"<li>{e(p)}</li>" for p in b["points"])
    also = " · ".join(f'<a href="/books/{o["slug"]}.html">{e(o["title"])}</a>' for o in others)
    wd = f' · <a href="{b["wikidata"]}">Wikidata</a>' if b["wikidata"] else ""
    pub = f"{int(date[8:])} {['January','February','March','April','May','June','July','August','September','October','November','December'][int(date[5:7]) - 1]} {date[:4]}"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(b['title'])} – free book by Ilyas Muhammad</title>
<meta name="description" content="{e(b['meta'])}">
<meta name="author" content="Ilyas Muhammad">
<link rel="canonical" href="{url}">
<meta property="og:type" content="book">
<meta property="og:title" content="{e(b['title'])}">
<meta property="og:description" content="{e(b['meta'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{b['cover']}">
<meta property="book:author" content="{SITE}/founder.html">
<meta property="book:release_date" content="{date}">
<meta name="citation_title" content="{e(b['title'])}">
<meta name="citation_author" content="Ilyas, Muhammad">
<meta name="citation_publication_date" content="{date.replace('-', '/')}">
<meta name="citation_doi" content="{b['doi']}">
<meta name="citation_publisher" content="NERD_MEDICA">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=2)}
</script>
<style>{CSS}</style>
</head>
<body>
<main>
  <p class="crumb"><a href="/founder.html">Ilyas Muhammad</a> › Books</p>
  <div class="top">
    <img src="{b['cover']}" alt="Cover of {e(b['title'])} by Ilyas Muhammad" width="642" height="909">
    <div>
      <h1>{e(b['title'])}</h1>
      <p class="by">by <a href="/founder.html">Ilyas Muhammad</a> (Muhammad Ilyas) · NERD_MEDICA, 2026</p>
      <p>{e(b['lead'])}</p>
      <a class="btn" href="{doi_url}">Download free PDF</a>
      <a class="btn alt" href="{b['zenodo']}">View on Zenodo</a>
    </div>
  </div>

  <h2>What's inside</h2>
  <section><ul>{points}</ul></section>

  <h2>Details</h2>
  <section><table>
    <tr><td>Author</td><td><a href="/founder.html">Ilyas Muhammad</a> (Muhammad Ilyas), Bukhara State Medical Institute</td></tr>
    <tr><td>Publisher</td><td>NERD_MEDICA, Bukhara, Uzbekistan</td></tr>
    <tr><td>Published</td><td>{pub} · {b.get("edition", "First edition").lower()}</td></tr>
    <tr><td>Pages</td><td>{b['pages']:,}</td></tr>
    <tr><td>Language</td><td>{e(b['lang_names'])}</td></tr>
    <tr><td>Subject</td><td>{e(b['subject'])}</td></tr>
    <tr><td>DOI</td><td><a href="{doi_url}">{b['doi']}</a></td></tr>
    <tr><td>Licence</td><td><a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a>: free to read, print and share, non-commercial, unchanged, with credit</td></tr>
    <tr><td>Also on</td><td><a href="{b['zenodo']}">Zenodo</a>{wd}</td></tr>
  </table></section>

  <h2>About the author</h2>
  <section>
    <p>Ilyas Muhammad (also Muhammad Ilyas) is a final-year medical student at Bukhara State Medical Institute named after Abu Ali ibn Sino, Uzbekistan, founder of <a href="/">BandLogic</a>, an AI coach for IELTS and Goethe exams, and co-founder of MediVance AI. <a href="/founder.html">More about the author</a>.</p>
    <p>Also by Ilyas Muhammad: {also}</p>
  </section>

  <p class="note">{e(b['note'])}</p>
  <p class="note"><a href="/">BandLogic</a> · <a href="/blog/">Guides</a> · <a href="/about.html">About</a> · <a href="/contact.html">Contact</a> · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a></p>
</main>
</body>
</html>
"""


OUT.mkdir(parents=True, exist_ok=True)
for i, b in enumerate(BOOKS):
    others = [x for x in BOOKS if x is not b]
    (OUT / f"{b['slug']}.html").write_text(page(b, others), encoding="utf-8", newline="\n")
    print("wrote", OUT / f"{b['slug']}.html")
