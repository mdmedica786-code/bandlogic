/** Site footer links, on the landing page and on the app's home screens. */
const LINKS = [
  ['/blog/', 'Exam guides'],
  ['/blog/ielts-speaking-test-guide.html', 'IELTS Speaking'],
  ['/blog/goethe-zertifikat-practice-test.html', 'Goethe-Zertifikat'],
  ['/books/wort-fuer-wort-goethe-a2.html', 'Free Goethe A2 book'],
  ['/books/speak-with-confidence-multilevel-cefr-speaking.html', 'Free CEFR speaking book'],
  ['/books/wort-fuer-wort-wortschatz-a1-c1.html', 'Free German vocabulary book'],
  ['/pronounce/german', 'German pronunciation'],
  ['/pronounce/english', 'English pronunciation'],
  ['/pronounce/spanish', 'Spanish pronunciation'],
  ['/about.html', 'About'],
  ['/contact.html', 'Contact'],
  ['/privacy.html', 'Privacy'],
  ['/terms.html', 'Terms'],
];

export default function SiteLinks() {
  return (
    <footer className="relative z-10 w-full px-4 py-8 text-center text-slate-500 text-sm">
      <nav aria-label="Site" className="flex flex-wrap justify-center gap-x-5 mb-3 font-semibold [&>a]:py-3 sm:[&>a]:py-1">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} className="hover:text-slate-900">{label}</a>
        ))}
      </nav>
      <p>
        © {new Date().getFullYear()} BandLogic ·{' '}
        <a href="mailto:info@bandlogic.online" className="font-semibold hover:text-slate-900">info@bandlogic.online</a>
      </p>
    </footer>
  );
}
