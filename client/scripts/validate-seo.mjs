#!/usr/bin/env node

// SEO / brand invariant guard for the prerendered marketing pages. Run after the
// marketing build (expects built HTML in agoracosmica/marketing/dist). Exits
// non-zero on a hard failure so a regression can't ship. Codifies the invariants
// established in the 2026-06-04 SEO/landing work, so the bugs we fixed stay fixed.
//
//   node client/scripts/validate-seo.mjs

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join } from 'path';

const SCRIPTS_DIR = import.meta.dirname;
const DIST = join(SCRIPTS_DIR, '..', '..', 'marketing', 'dist');

// Pages knowingly allowed a >60-char title pending a copy decision (2026-06-04):
// the DE figures catalog. Remove from here once shortened. The DE home left the
// list once its <title> stopped repeating the locked tagline (that line now
// lives on og:title, which has no length budget).
const TITLE_OVER60_OK = new Set(['de/figures/index.html']);
// Legal pages are standalone (no EN/DE twin), so no hreflang block, matching
// the sitemap generator's deliberate omission. The 404 page is excluded too:
// hreflang annotations belong on indexable 200-status pages only, and CF Pages
// serves 404.html with HTTP 404.
const NO_HREFLANG = new Set(['privacy', 'impressum', 'datenschutz', 'cookie-policy', 'nutzungsbedingungen', '404', 'figures/emily-dickinson/poems',
  'figures/william-blake/poems', 'figures/william-shakespeare/sonnets', 'figures/rumi/poems',
  'talk-to-historical-figures', 'de/figures/plato/hoehlengleichnis', 'de/figures/plato/ideenlehre']);
// Poem, sonnet and poems-index pages have no German twin, and neither does the
// Meditations reading page. Matched by shape so a new poem needs no entry here.
// Schopenhauer's own words, in Saunders's English (Counsels and Maxims, chapter II, section 9).
const QUOTED_GREAT_MINDS = { 'figures/arthur-schopenhauer/quotes': 'To be alone is the fate of all great minds' };
const NO_HREFLANG_PATTERNS = [
  /^figures\/(emily-dickinson|william-blake)\/poems\/[^/]+$/,
  /^figures\/william-shakespeare\/sonnets\/[^/]+$/,
  /^figures\/marcus-aurelius\/meditations$/,
  /^figures\/leonardo-da-vinci\/[^/]+$/,
  /^figures\/william-shakespeare\/quotes$/,
  /^figures\/plato\/allegory-of-the-cave$/,
  /^figures\/william-shakespeare\/to-be-or-not-to-be$/,
  /^figures\/marcus-aurelius\/quotes$/,
  /^figures\/william-shakespeare\/(all-the-worlds-a-stage|macbeth-quotes)$/,
  /^figures\/laozi\/tao-te-ching$/,
  /^figures\/(friedrich-nietzsche\/amor-fati|virginia-woolf\/a-room-of-ones-own|plato\/apology-of-socrates|harriet-tubman\/quotes)$/,
  /^figures\/(siddhartha-gautama\/quotes|rumi\/quotes|plato\/socrates-quotes|friedrich-nietzsche\/quotes)$/,
  /^figures\/(albert-einstein\/quotes|mahatma-gandhi\/quotes|plato\/quotes|laozi\/quotes)$/,
  /^figures\/(william-shakespeare\/(romeo-and-juliet-quotes|hamlet-quotes)|jane-austen\/pride-and-prejudice-quotes|siddhartha-gautama\/dhammapada|plato\/symposium)$/,
  /^figures\/(friedrich-nietzsche\/(god-is-dead|thus-spoke-zarathustra|beyond-good-and-evil)|arthur-schopenhauer\/quotes|jane-austen\/quotes|virginia-woolf\/quotes)$/,
  /^figures\/(william-shakespeare\/(et-tu-brute|friends-romans-countrymen|julius-caesar-quotes|the-quality-of-mercy|othello-quotes)|plato\/republic)$/,
  /^figures\/william-shakespeare\/(all-that-glitters-is-not-gold|to-thine-own-self-be-true|once-more-unto-the-breach|now-is-the-winter-of-our-discontent|st-crispins-day-speech)$/,
  /^figures\/william-shakespeare\/(double-double-toil-and-trouble|something-is-rotten-in-the-state-of-denmark|brevity-is-the-soul-of-wit|out-damned-spot)$/,
  /^figures\/(galileo-galilei\/(eppur-si-muove|quotes)|johann-wolfgang-von-goethe\/quotes|wolfgang-amadeus-mozart\/quotes|ada-lovelace\/quotes)$/,
  /^figures\/william-shakespeare\/(tomorrow-and-tomorrow-and-tomorrow|the-lady-doth-protest-too-much|hell-is-empty|beware-the-ides-of-march|a-rose-by-any-other-name|fair-is-foul-and-foul-is-fair)$/,
  /^figures\/william-shakespeare\/(parting-is-such-sweet-sorrow|get-thee-to-a-nunnery|cry-havoc-and-let-slip-the-dogs-of-war|alas-poor-yorick|uneasy-lies-the-head-that-wears-a-crown|is-this-a-dagger)$/,
  /^figures\/(siddhartha-gautama\/four-noble-truths|virginia-woolf\/mrs-dalloway|mahatma-gandhi\/be-the-change|friedrich-nietzsche\/eternal-recurrence|plato\/(death-of-socrates|ring-of-gyges))$/,
  // German single text pages under a figure, with no English twin.
  /^de\/figures\/johann-wolfgang-von-goethe\/(erlkoenig|zauberlehrling|osterspaziergang|prometheus)$/,
  /^de\/figures\/leonardo-da-vinci\/vitruvianischer-mensch$/,
  /^poems$/,
];

function walk(dir) {
  const out = [];
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (e.endsWith('.html')) out.push(p);
  }
  return out;
}
function decode(s) {
  return s
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;/gi, "'").replace(/&middot;/g, '·')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

if (!existsSync(DIST)) {
  console.error(`No built pages at ${DIST}. Run the marketing build first.`);
  process.exit(1);
}

const files = walk(DIST);
const hard = [];
const warn = [];
const descs = new Map();

for (const f of files) {
  const rel = f.slice(DIST.length + 1);
  const slug = rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
  const html = readFileSync(f, 'utf8');
  const dhtml = decode(html);
  const isLegal = NO_HREFLANG.has(slug) || NO_HREFLANG_PATTERNS.some((re) => re.test(slug));

  // The ended chat's forwarder (/app and everything under it) is no page of its
  // own: it only has to stay out of the index.
  if (slug === 'app') {
    if (!/<meta name="robots" content="noindex/.test(html)) hard.push(`${rel}: the app forwarder lacks robots noindex`);
    continue;
  }

  // 1. At most one BreadcrumbList per page (the dup-schema bug).
  const bc = (html.match(/"BreadcrumbList"/g) || []).length;
  if (bc > 1) hard.push(`${rel}: ${bc} BreadcrumbList blocks (duplicate schema)`);

  // 2. Zero inline style="" attributes (CSP style-src has hashes voiding 'unsafe-inline').
  const inlineStyles = (html.match(/<[^>]+\sstyle="/g) || []).length;
  if (inlineStyles) hard.push(`${rel}: ${inlineStyles} inline style="" attribute(s) (CSP would block)`);

  // 3. No forbidden "greatest minds" framing (locked positioning). Plural only:
  // the collective positioning claim is always plural ("greatest minds"). The
  // singular "great mind" occurs in genuine quotes (Woolf, "the great mind is
  // androgynous") and must not trip the guard.
  // One genuine quotation holds the plural; it is taken out on its own page only.
  const framingText = QUOTED_GREAT_MINDS[slug] ? dhtml.split(QUOTED_GREAT_MINDS[slug]).join('') : dhtml;
  if (/great(est)? minds|gr(ö|oe)(ß|ss)te[nr]? (denker|geister)/i.test(framingText))
    hard.push(`${rel}: forbidden "greatest minds / größten Denker" framing`);

  // 4. Meta description: present, <=160, unique.
  const dm = html.match(/<meta name="description" content="([^"]*)"/);
  if (!dm) hard.push(`${rel}: missing meta description`);
  else {
    const d = decode(dm[1]);
    if (d.length > 160) hard.push(`${rel}: meta description ${d.length} chars (>160)`);
    // BaseHead clamps a source description over 160 chars with an ellipsis: rewrite the source.
    if (/(…|\.\.\.)$/.test(d.trim())) warn.push(`${rel}: meta description cut, ends in an ellipsis`);
    if (descs.has(d)) warn.push(`${rel}: duplicate meta description (shared with ${descs.get(d)})`);
    else descs.set(d, rel);
  }

  // 5. Title: present, <=60 (allowlisted exceptions).
  const tm = html.match(/<title>([^<]*)<\/title>/);
  if (!tm) hard.push(`${rel}: missing <title>`);
  else {
    const t = decode(tm[1]);
    if (t.length > 60 && !TITLE_OVER60_OK.has(rel)) hard.push(`${rel}: title ${t.length} chars (>60): "${t}"`);
  }

  // 6. hreflang en/de/x-default on non-legal pages.
  if (!isLegal) {
    for (const hl of ['en', 'de', 'x-default'])
      if (!html.includes(`hreflang="${hl}"`)) hard.push(`${rel}: missing hreflang="${hl}"`);
  }

  // 7. Exactly one <h1>.
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 === 0) hard.push(`${rel}: no <h1>`);
  else if (h1 > 1) warn.push(`${rel}: ${h1} <h1> tags (expected 1)`);

  // 8. og + canonical present. The 404 page answers for every unknown address
  //    (and with 200 at /404 itself): no canonical there, and robots noindex.
  for (const og of ['og:title', 'og:description', 'og:image'])
    if (!html.includes(`property="${og}"`)) hard.push(`${rel}: missing ${og}`);
  if (slug === '404') {
    if (html.includes('rel="canonical"')) hard.push(`${rel}: the 404 page names a canonical`);
    if (!/<meta name="robots" content="noindex/.test(html)) hard.push(`${rel}: the 404 page lacks robots noindex`);
  } else if (!html.includes('rel="canonical"')) hard.push(`${rel}: missing canonical`);

  // 9. Em-dash in visible body that is NOT a quote attribution. Attribution
  //    dashes ("— Rumi", "— Joseph Campbell") are an allowed typographic
  //    convention; prose em-dashes ("Lachen — und ...") are the AI marker we
  //    forbid. Heuristic: an em-dash followed by space + a capitalized word is
  //    attribution; anything else is flagged.
  const body = decode(html.replace(/<script[\s\S]*?<\/script>/g, ''));
  if (/—(?!\s+[A-ZÄÖÜ])/.test(body)) warn.push(`${rel}: non-attribution em-dash in body text`);

  // Visible body TEXT (tags stripped), shared by the content-presence guards
  // below. Hydration props="{…}" blobs and JSON-LD do not count as text.
  const text = body.replace(/<[^>]+>/g, ' ');

  // 10. Landing content-presence guard: the tagline (the h1), the label block
  //     that names the AI work, and a link to every one of the thirty figure
  //     pages survive as crawlable TEXT and markup, so a refactor that pushes
  //     the list or the label JS-only fails the deploy.
  const HOMEPAGE_TERMS = {
    'index.html': ['Short stories about life', 'Human-AI collaboration', 'AI images', 'Synthetic voice', 'The descent through time'],
    'de/index.html': ['Kurze Geschichten übers Leben', 'Mensch-KI-Zusammenarbeit', 'KI-Bilder', 'Synthetische Stimme', 'Der Abstieg durch die Zeit'],
  };
  if (HOMEPAGE_TERMS[rel]) {
    for (const term of HOMEPAGE_TERMS[rel])
      if (!text.includes(term)) hard.push(`${rel}: landing missing crawlable text "${term}"`);
    const prefix = rel === 'de/index.html' ? '/de/figures/' : '/figures/';
    const figureLinks = new Set([...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]).filter(h => h.startsWith(prefix) && /^\/(de\/)?figures\/[^/]+\/$/.test(h)));
    if (figureLinks.size !== 30) hard.push(`${rel}: landing links ${figureLinks.size} figure pages (expected 30)`);
  }

  // 11. AI-disclosure invariants (the 2026-07 Art-50 transparency revision).
  //     Codified so a copy rewrite can't silently strip the disclosure surface.
  const isDe = rel.startsWith('de/');
  const isFigureDetail = /^(de\/)?figures\/[^/]+\/index\.html$/.test(rel);
  const isThemeDetail = /^(de\/)?themes\/[^/]+\/index\.html$/.test(rel);

  // 11a. Every figure detail page, theme detail page, and hub page names the
  //      AI nature in crawlable body text ("AI Echo" / "AI-generated" and the
  //      DE equivalents, incl. the "KI-erzeugt" variant used in the notice
  //      copy). Theme pages carry it via EchoNote, hubs via their L2 lines.
  // The wisdom hub (EN + DE) was consolidated into /figures/ in 2026-07 and
  // 301s there, so it is no longer a built page.
  const HUB_PAGES = new Set([
    'ai-philosophy-tutor/index.html', 'de/philosophie-lernen/index.html',
    'open-source-philosophy-app/index.html', 'de/open-source-philosophy-app/index.html',
  ]);
  if (isFigureDetail || isThemeDetail || HUB_PAGES.has(rel)) {
    const aiWord = isDe ? /KI-Echo|KI-generiert|KI-erzeugt|KI-Stimme/ : /AI Echo|AI-generated|AI voice/;
    if (!aiWord.test(text)) hard.push(`${rel}: page has no AI disclosure in visible body text`);
  }

  // 11b. Share-card alt text labels the portrait as AI-generated on figure +
  //      theme detail pages, so the disclosure travels with the artifact
  //      off-platform.
  if (isFigureDetail || isThemeDetail) {
    const prefix = isDe ? 'KI-generiertes Porträt:' : 'AI-generated portrait:';
    const am = html.match(/<meta property="og:image:alt" content="([^"]*)"/);
    if (!am) hard.push(`${rel}: missing og:image:alt`);
    else if (!decode(am[1]).startsWith(prefix))
      hard.push(`${rel}: og:image:alt must start with "${prefix}" (got "${decode(am[1])}")`);
  }

  // 11c. Figure JSON-LD keeps the disambiguatingDescription that separates the
  //      AI Echo from the real Wikidata person.
  if (isFigureDetail && !html.includes('"disambiguatingDescription"'))
    hard.push(`${rel}: figure JSON-LD missing "disambiguatingDescription"`);

  // 11d. The entry pages (home + both catalogs, EN + DE) each carry at least
  //      one disclosure line in visible text. Matched against the disclosure
  //      vocabulary, not one exact phrase: home + themes say "AI Echo", the
  //      figures catalog's EchoNote says "AI voice" / "AI-generated images".
  const DISCLOSURE_PAGES = new Set([
    'index.html', 'de/index.html',
    'figures/index.html', 'de/figures/index.html',
    'themes/index.html', 'de/themes/index.html',
  ]);
  if (DISCLOSURE_PAGES.has(rel)) {
    const disclosure = isDe
      ? /KI-Echo|KI-Stimme|KI-generiert|KI-erzeugt|KI-Bilder|Synthetische Stimme/
      : /AI Echo|AI voice|AI-generated|AI images|Synthetic voice/;
    if (!disclosure.test(text)) hard.push(`${rel}: missing AI disclosure line in visible text`);
  }
}

// 12. Terms-of-service pair: both language versions published, both carrying
//     the version and the date the in-app consent record points at (read from
//     the one file a version step changes), and the EN convenience translation
//     naming the German text as the binding one.
const TERMS = JSON.parse(
  readFileSync(join(SCRIPTS_DIR, '..', 'src', 'utils', 'public', 'termsVersion.json'), 'utf8'),
);
const termsDate = (locale) => {
  const [y, m, d] = TERMS.date.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(y, m - 1, d)));
};
const TERMS_PAGES = [
  { rel: 'terms/index.html', mustContain: [`Version ${TERMS.version}`, `Last updated: ${termsDate('en-US')}`, 'legally binding'] },
  { rel: 'nutzungsbedingungen/index.html', mustContain: [`Version ${TERMS.version}`, `Stand: ${termsDate('de-DE')}`] },
];
for (const { rel, mustContain } of TERMS_PAGES) {
  const p = join(DIST, rel);
  if (!existsSync(p)) { hard.push(`${rel}: page missing from build`); continue; }
  const page = decode(readFileSync(p, 'utf8'));
  for (const s of mustContain)
    if (!page.includes(s)) hard.push(`${rel}: missing required text "${s}"`);
}

console.log(`validate-seo: checked ${files.length} built pages.`);
if (warn.length) {
  console.log(`\n⚠️  ${warn.length} warning(s):`);
  warn.forEach((w) => console.log('  - ' + w));
}
if (hard.length) {
  console.log(`\n❌ ${hard.length} hard failure(s):`);
  hard.forEach((h) => console.log('  - ' + h));
  process.exit(1);
}
console.log('\n✅ All SEO invariants hold.');
