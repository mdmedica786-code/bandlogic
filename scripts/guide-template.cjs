// Shared HTML template for the static exam guides in client/public/blog/.
// Usage: require("./guide-template.cjs").render(page) -> HTML string.

const PUB = "ca-pub-1697901001823758";
const SITE = "https://bandlogic.online";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const stripTags = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const LABELS = {
  en: { guides: "Guides", cta: "Practise free", read: "min read", by: "By", updated: "Updated", faq: "Frequently asked questions", contents: "On this page", facts: "Quick facts", sources: "Sources", home: "Home", footer: ["App", "Guides", "About", "Contact", "Privacy", "Terms"] },
  de: { guides: "Ratgeber", cta: "Kostenlos üben", read: "Min. Lesezeit", by: "Von", updated: "Aktualisiert am", faq: "Häufige Fragen", contents: "Inhalt", facts: "Das Wichtigste in Kürze", sources: "Quellen", home: "Startseite", footer: ["App", "Ratgeber", "Über uns", "Kontakt", "Datenschutz", "AGB"] },
};

function render(p) {
  const L = LABELS[p.lang] || LABELS.en;
  const url = `${SITE}/blog/${p.slug}.html`;
  const graph = [
    {
      "@type": "Article",
      headline: p.h1,
      description: p.description,
      image: `${SITE}/bandlogic-logo.png`,
      datePublished: p.date,
      dateModified: p.modified || p.date,
      inLanguage: p.lang,
      about: p.about || [],
      author: { "@type": "Person", "@id": `${SITE}/founder.html#ilyas`, name: "Ilyas Muhammad", url: `${SITE}/founder.html` },
      publisher: { "@type": "Organization", name: "BandLogic", logo: { "@type": "ImageObject", url: `${SITE}/bandlogic-logo.png` } },
      mainEntityOfPage: url,
    },
  ];
  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: L.home, item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: L.guides, item: `${SITE}/blog/` },
      { "@type": "ListItem", position: 3, name: stripTags(p.h1), item: url },
    ],
  });
  if (p.faq && p.faq.length) {
    graph.push({
      "@type": "FAQPage",
      inLanguage: p.lang,
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: stripTags(a) } })),
    });
  }
  const toc = (p.toc || []).map(([id, label]) => `          <li><a href="#${id}">${label}</a></li>`).join("\n");
  const faqHtml = (p.faq || []).map(([q, a]) => `        <h3>${q}</h3>\n        <p>${a}</p>`).join("\n");
  const factsHtml = (p.facts || []).length
    ? `
      <section class="facts" aria-label="${L.facts}">
        <h2>${L.facts}</h2>
        <dl>
${p.facts.map(([k, v]) => `          <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
        </dl>
      </section>
`
    : "";
  const sourcesHtml = (p.sources || []).length
    ? `
      <p class="sources"><strong>${L.sources}:</strong> ${p.sources.map(([label, href]) => `<a href="${href}" rel="noopener">${label}</a>`).join(" · ")}</p>
`
    : "";
  const footerLinks = ["/", "/blog/", "/about.html", "/contact.html", "/privacy.html", "/terms.html"]
    .map((href, i) => `<a href="${href}">${L.footer[i]}</a>`)
    .join(" · ");

  return `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${p.title}</title>
  <meta name="description" content="${esc(p.description)}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index, follow, max-snippet:-1" />
  <link rel="icon" href="/favicon.svg" />
  <link rel="stylesheet" href="/blog/blog.css" />
  <meta property="og:type" content="article" />${p.lang === "de" ? '\n  <meta property="og:locale" content="de_DE" />' : ""}
  <meta property="og:title" content="${esc(p.h1)}" />
  <meta property="og:description" content="${esc(p.description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/bandlogic-logo.png" />
  <meta name="twitter:card" content="summary" />
  <script type="application/ld+json">
${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2)}
  </script>
  <meta name="google-adsense-account" content="${PUB}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUB}" crossorigin="anonymous"></script>
</head>
<body>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="/"><img src="/bandlogic-logo-96.png" alt="BandLogic logo" /> BandLogic</a>
      <nav class="nav">
        <a href="/blog/">${L.guides}</a>
        <a href="/about.html">${L.footer[2]}</a>
        <a class="nav-contact" href="/contact.html">${L.footer[3]}</a>
        <a class="cta-btn" href="/">${L.cta}</a>
      </nav>
    </div>
  </header>

  <main>
    <article>
      <h1>${p.h1}</h1>
      <p class="meta">${p.kicker} · ${p.minutes} ${L.read} · ${L.by} <a href="/founder.html">Ilyas Muhammad</a> · ${L.updated} ${p.dateLabel}</p>

      <p class="lead">${p.lead}</p>
${factsHtml}${toc ? `
      <nav class="toc" aria-label="${L.contents}">
        <strong>${L.contents}</strong>
        <ol>
${toc}
        </ol>
      </nav>
` : ""}
${p.body}

      <div class="appcta">
        <h3>${p.cta.title}</h3>
        <p>${p.cta.text}</p>
        <a href="${p.cta.href || "/"}">${p.cta.button}</a>
      </div>
${faqHtml ? `
      <section class="faq" id="faq">
        <h2>${L.faq}</h2>
${faqHtml}
      </section>
` : ""}
${sourcesHtml}
      <p class="note">${p.disclaimer}</p>

      ${p.related}
    </article>
  </main>

  <footer class="site-footer">
    <div class="wrap">
      <span>© 2026 BandLogic</span>
      <span>${footerLinks}</span>
    </div>
  </footer>
</body>
</html>
`;
}

module.exports = { render };
