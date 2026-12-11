// Gate for the figures' looks on the search pages (marketing/src/looks/).
//
// A look is a slug with three parts: its colours in src/index.css under [data-look="<slug>"] and its dark twin,
// its type in marketing/src/looks/<slug>/look.css, and the pages that name it (<Public look="<slug>">).
// This checks:
//   1. every look sets every contract colour, light and dark, inside its marked block in index.css;
//   2. every look has its folder and a look.css that sets --look-face, and every folder has its colours;
//   3. a look's look.css holds values only: custom properties and @font-face, no layout;
//   4. no colour literal (hex, rgb(), hsl()) in the families' or the looks' stylesheets: colours live in index.css;
//   5. every type file under looks/, and every type file those stylesheets load, has its licence beside it;
//   6. every look a page names on its layout (<Public look="...">) exists.
//
//   node scripts/check-looks.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const REPO = resolve(HERE, '..', '..');
const INDEX_CSS = join(REPO, 'client', 'src', 'index.css');
const MARKETING = join(REPO, 'marketing');
const LOOKS = join(MARKETING, 'src', 'looks');
const FAMILY_CSS = [
  'components/sonnets/sonnets.css',
  'components/poem-page/poem.css',
  'components/prose-page/prose.css',
  'components/poems-hub/hub.css',
  'components/tao/tao.css',
  'components/prose-page/aurelius-quotes.css',
  'components/prose-page/plato-pages.css',
  'components/prose-page/plato-texts.css',
  'components/textpage/shakespeare-pages.css',
  'components/textpage/galileo-pages.css',
  'components/textpage/lovelace-pages.css',
  'components/textpage/nietzsche-pages.css',
  'components/textpage/rumi-pages.css',
  'components/textpage/gandhi-pages.css',
  'components/textpage/goethe-pages.css',
  'components/textpage/buddha-pages.css',
  'components/textpage/austen-pages.css',
  'components/textpage/woolf-pages.css',
  'components/textpage/mozart-pages.css',
  'components/textpage/tubman-pages.css',
  'components/textpage/schopenhauer-pages.css',
  'components/textpage/einstein-pages.css',
  'components/textpage/vinci-pages.css',
  'components/textpage/vinci-reading.css',
].map((p) => join(MARKETING, 'src', p));
const PUBLIC_ROOTS = [join(MARKETING, 'public'), join(REPO, 'client', 'public')];

export const CONTRACT = ['--look-wall', '--look-ink', '--look-prose', '--look-ours', '--look-mark', '--look-rule', '--look-faint'];
// A look may set these too, in both modes or in neither: the leaf a poem stands on, and the ink of the words on it.
export const OPTIONAL = ['--look-leaf', '--look-leaf-ink'];
const TYPE_EXT = new Set(['.woff2', '.woff', '.ttf', '.otf']);

const errors = [];
const fail = (msg) => errors.push(msg);
const rel = (p) => relative(REPO, p);
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

/** The top-level rules of a stylesheet, with @media bodies opened one level: { media, selector, body }. */
function rules(css, media = null) {
  const out = [];
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf('{', i);
    if (open < 0) break;
    const head = css.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (head.startsWith('@media')) out.push(...rules(body, head));
    else out.push({ media, selector: head, body });
    i = j;
  }
  return out;
}

const declared = (body) => new Set([...body.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const isDark = (media) => !!media && /prefers-color-scheme\s*:\s*dark/.test(media);

// 1. The colours, inside each look's marked block.
const indexCss = readFileSync(INDEX_CSS, 'utf8');
const blocks = new Map();
for (const m of indexCss.matchAll(/\/\* look:([a-z0-9-]+)\b[^*]*\*\/([\s\S]*?)\/\* look:end \1 \*\//g)) {
  if (blocks.has(m[1])) fail(`index.css: the look "${m[1]}" has two marked blocks`);
  blocks.set(m[1], m[2]);
}
const outside = indexCss.replace(/\/\* look:([a-z0-9-]+)\b[^*]*\*\/[\s\S]*?\/\* look:end \1 \*\//g, '');
for (const m of stripComments(outside).matchAll(/\[data-look=["']?([a-z0-9-]+)/g)) {
  fail(`index.css: [data-look="${m[1]}"] stands outside a marked block (/* look:${m[1]} */ ... /* look:end ${m[1]} */)`);
}
if (!blocks.size) fail('index.css: no look blocks found');
for (const [slug, css] of blocks) {
  const own = rules(stripComments(css)).filter((r) => r.selector === `[data-look="${slug}"]`);
  const other = rules(stripComments(css)).filter((r) => r.selector !== `[data-look="${slug}"]`);
  for (const r of other) fail(`index.css look:${slug}: a rule for "${r.selector}" stands in this look's block`);
  const optional = { light: [], dark: [] };
  for (const [mode, pick] of [['light', (r) => !r.media], ['dark', (r) => isDark(r.media)]]) {
    const set = new Set(own.filter(pick).flatMap((r) => [...declared(r.body)]));
    optional[mode] = OPTIONAL.filter((v) => set.has(v));
    const missing = CONTRACT.filter((v) => !set.has(v));
    if (missing.length) fail(`index.css look:${slug} (${mode}): missing ${missing.join(', ')}`);
    const extra = [...set].filter((v) => !CONTRACT.includes(v) && !OPTIONAL.includes(v));
    if (extra.length) fail(`index.css look:${slug} (${mode}): ${extra.join(', ')} is not a contract value (add it to the contract and to every look, or drop it)`);
  }
  const oneMode = OPTIONAL.filter((v) => optional.light.includes(v) !== optional.dark.includes(v));
  if (oneMode.length) fail(`index.css look:${slug}: ${oneMode.join(', ')} is set in one mode only`);
}

// 2. and 3. The folders, their type values, values only.
const folders = existsSync(LOOKS) ? readdirSync(LOOKS).filter((d) => statSync(join(LOOKS, d)).isDirectory()) : [];
for (const slug of blocks.keys()) if (!folders.includes(slug)) fail(`looks/${slug}/: missing (index.css has its colours)`);
for (const slug of folders) {
  if (!blocks.has(slug)) fail(`looks/${slug}/: no colours in index.css (/* look:${slug} */ block)`);
  const file = join(LOOKS, slug, 'look.css');
  if (!existsSync(file)) { fail(`${rel(file)}: missing`); continue; }
  const css = stripComments(readFileSync(file, 'utf8'));
  let face = false;
  for (const r of rules(css)) {
    if (r.selector.startsWith('@font-face')) continue;
    if (r.selector !== `[data-look="${slug}"]`) fail(`${rel(file)}: a rule for "${r.selector}": a look's type file holds only [data-look="${slug}"] and @font-face`);
    for (const d of r.body.split(';').map((x) => x.trim()).filter(Boolean)) {
      const prop = d.split(':')[0].trim();
      if (!prop.startsWith('--')) fail(`${rel(file)}: "${prop}" is not a value: layout stays in the family's stylesheet`);
      if (prop === '--look-face') face = true;
      if (/^--look-(wall|ink|prose|ours|mark|rule|faint)$/.test(prop)) fail(`${rel(file)}: ${prop} is a colour: it lives in client/src/index.css`);
    }
  }
  if (!face) fail(`${rel(file)}: does not set --look-face`);
}

// 4. No colour literal in the families' and the looks' stylesheets.
const lookCss = [...(existsSync(LOOKS) ? walk(LOOKS) : [])].filter((p) => p.endsWith('.css'));
for (const file of [...FAMILY_CSS, ...lookCss]) {
  if (!existsSync(file)) { fail(`${rel(file)}: missing`); continue; }
  const lines = stripComments(readFileSync(file, 'utf8')).split('\n');
  lines.forEach((line, n) => {
    const noUrls = line.replace(/url\([^)]*\)/g, '');
    for (const m of noUrls.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g)) {
      fail(`${rel(file)}:${n + 1}: colour literal ${m[0]}: use a look value (--look-*) from client/src/index.css`);
    }
  });
}

// 5. Licences beside the type files.
const licenced = (font) => {
  const dir = dirname(font);
  const stem = basename(font, extname(font));
  return readdirSync(dir).some((f) => /^(OFL|LICEN[CS]E|COPYING)([._-].*)?$/i.test(f) || f.startsWith(`${stem}.OFL`) || f.startsWith(`${stem}.LICEN`));
};
const fonts = new Set([...(existsSync(LOOKS) ? walk(LOOKS) : [])].filter((p) => TYPE_EXT.has(extname(p))));
for (const file of [...FAMILY_CSS, ...lookCss]) {
  if (!existsSync(file)) continue;
  for (const m of stripComments(readFileSync(file, 'utf8')).matchAll(/url\(\s*['"]?([^'")?#]+)[^)]*\)/g)) {
    const ref = m[1];
    if (!TYPE_EXT.has(extname(ref))) continue;
    const hits = ref.startsWith('/') ? PUBLIC_ROOTS.map((r) => join(r, ref)).filter(existsSync) : [resolve(dirname(file), ref)].filter(existsSync);
    if (!hits.length) fail(`${rel(file)}: type file ${ref} not found`);
    else fonts.add(hits[0]);
  }
}
for (const font of fonts) if (!licenced(font)) fail(`${rel(font)}: no licence beside it (OFL.txt, LICENSE or ${basename(font, extname(font))}.OFL.txt)`);

// 6. Every look a page's layout names exists.
const named = new Map();
for (const file of walk(join(MARKETING, 'src'))) {
  if (extname(file) !== '.astro') continue;
  const src = readFileSync(file, 'utf8');
  for (const at of src.matchAll(/<Public\b/g)) {
    const tag = src.slice(at.index, at.index + 4000).split(/\n\s*\/?>/)[0];
    const m = tag.match(/\blook="([a-z0-9-]+)"/);
    if (m) named.set(m[1], file);
  }
}
for (const [slug, file] of named) if (!blocks.has(slug)) fail(`${rel(file)}: names the look "${slug}", which index.css does not hold`);

if (errors.length) {
  console.error(`check-looks: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`check-looks: ${blocks.size} looks (${[...blocks.keys()].join(', ')}), ${CONTRACT.length} colours each in both modes, ${fonts.size} type files licenced, ${FAMILY_CSS.length + lookCss.length} stylesheets free of colour literals, ${named.size} looks named by pages`);
