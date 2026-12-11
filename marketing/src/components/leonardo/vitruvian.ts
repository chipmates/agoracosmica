// The Vitruvian pages' measures: Richter's two texts and our German summaries, cut one measure to a line at build
// time. Nothing is changed: each list must join back to its text, and each text must match its own hash in the data
// module, or the build stops. The fraction in the margin is read from the measure's own words.
import { createHash } from 'node:crypto';
import { vitruvianBlocks } from '../../data/texts/leonardo.mjs';
import { vitruvSummariesDe } from '../../data/texts/vitruvianischer-mensch.mjs';

type Block = { id: 'above' | 'below'; en: string; it: string; enSha256: string; itSha256: string };
type Summary = { id: 'above' | 'below'; de: string; sha256: string };

const must = (ok: unknown, what: string) => {
  if (!ok) throw new Error(`vitruvian: ${what}`);
};
const sha = (s: string) => createHash('sha256').update(s, 'utf8').digest('hex');

const blocks = vitruvianBlocks as Block[];
const summaries = vitruvSummariesDe as Summary[];
for (const b of blocks) {
  must(sha(b.en) === b.enSha256, `the English of "${b.id}" differs from its hash`);
  must(sha(b.it) === b.itSha256, `the Italian of "${b.id}" differs from its hash`);
}
for (const s of summaries) must(sha(s.de) === s.sha256, `the German summary "${s.id}" differs from its hash`);

export const block = Object.fromEntries(blocks.map((b) => [b.id, b])) as Record<'above' | 'below', Block>;
export const summaryDe = Object.fromEntries(summaries.map((s) => [s.id, s.de])) as Record<'above' | 'below', string>;

/** A text cut before each of the given words, in order. */
function cutBefore(text: string, starts: string[], what: string) {
  const at: number[] = [];
  let from = 0;
  for (const s of starts) {
    const i = text.indexOf(s, from);
    must(i >= 0 && (i === 0 || text[i - 1] === ' '), `${what}: no "${s}"`);
    at.push(i);
    from = i + s.length;
  }
  must(at[0] === 0, `${what}: the first part does not open the text`);
  const parts = at.map((a, i) => text.slice(a, i + 1 < at.length ? at[i + 1] - 1 : undefined));
  must(parts.join(' ') === text, `${what}: the parts do not join back`);
  return parts;
}
function cutAfter(text: string, re: RegExp, n: number, what: string) {
  const parts = text.split(re);
  must(parts.length === n, `${what}: ${parts.length} parts, not ${n}`);
  must(parts.join(' ') === text, `${what}: the parts do not join back`);
  return parts;
}

/** Below the figure: after Richter's own points. Above it: before each new measure. */
export const M = {
  enBelow: cutAfter(block.below.en, /(?<=[.;])\s+/, 15, 'English below'),
  itBelow: cutAfter(block.below.it, /(?<=[;:.]|·,)\s+/, 15, 'Italian below'),
  itAbove: cutBefore(block.above.it, ['Vetruuio', 'cioè · che', 'e 4 palmi', '6 palmi', '4 cubiti · fā · uno uomo', 'e 4 · cubiti', 'e 24 palmi', 'e queste misure', 'Se tu apri', 'e apri e alzi', 'sappi che', 'e lo spatio'], 'Italian above'),
  deAbove: cutBefore(summaryDe.above, ['Vitruv,', '4 Finger', '4 Handbreiten einen Fuß', '6 Handbreiten', '4 Ellen die Größe', '4 Ellen ergeben', 'und 24 Handbreiten', 'Diese Maße', 'Spreizt man', 'und breitet', 'dann liegt', 'Der Raum'], 'German above'),
  deBelow: cutBefore(summaryDe.below, ['Die Armspanne', 'Vom Haaransatz', 'von der Unterseite', 'Von der oberen Brust bis zum Scheitel', 'von der oberen Brust bis zum Haaransatz', 'von den Brustwarzen', 'Die größte Breite', 'Vom Ellbogen', 'die ganze Hand', 'Das Glied', 'Der Fuß', 'Von der Fußsohle', 'von unterhalb', 'Die Strecke'], 'German below'),
};
/** The German summary leaves out the measure of the doubtful word: Italian line 8 has no German under it. */
const DE_BELOW_AT = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14];
must(/quinta/.test(M.itBelow[7]) && /fifth part/.test(M.enBelow[7]), 'the doubtful word is not in line 8');
export const underBelowDe = M.itBelow.map((_, i) => {
  const k = DE_BELOW_AT.indexOf(i);
  return k < 0 ? '' : M.deBelow[k];
});

const FRACTIONS: [RegExp, [string, string]][] = [
  [/equal to his height|quāto · è la · sua · altezza/, ['1', '1']],
  [/\bthird\b|\bterzo\b/, ['1', '3']],
  [/\btenth\b|\bdecim[oa]\b/, ['1', '10']],
  [/\beighth\b|\boctau[oa]\b/, ['1', '8']],
  [/\bsixth\b|\bsexto\b/, ['1', '6']],
  [/\bseventh\b|\bsettima\b/, ['1', '7']],
  [/\bfourth\b|\bquarta\b/, ['1', '4']],
  [/\bfifth\b|\bquinta\b/, ['1', '5']],
  [/\bmiddle\b|\bmezzo\b/, ['1', '2']],
];
/** Our count of a measure, as a part of the man's height, from the fraction word in its line. */
export function fraction(line: string): [string, string] {
  const hit = FRACTIONS.find(([re]) => re.test(line));
  must(hit, `no count for: ${line}`);
  return hit![1];
}
must(M.enBelow.map(fraction).join() === M.itBelow.map(fraction).join(), 'the English and the Italian counts differ');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** His words as HTML. In the Italian each of Richter's dots is held to the word before it (markup only). */
export const lineHtml = (s: string, it: boolean) => (it ? esc(s).replace(/(\S+) (·[,;:.]?)/g, '<span class="lv-nb">$1 $2</span>') : esc(s));

/** Which of our notes stands under a measure. */
export const noteAt = (line: string) => ({
  slip: /\btenth of a man's height\b|il decimo dell'altezza/.test(line),
  doubt: /fifth part|quinta/.test(line),
  face: /third of the face|'l terzo del uolto/.test(line),
});

/** Richter's English above the figure with the glossed words marked; each must stand in the text. */
export function englishAboveHtml(words: string[]) {
  let html = esc(block.above.en);
  for (const w of words) {
    must(html.includes(` ${w}`), `no "${w}" in the text above`);
    html = html.replace(` ${w}`, ` <span class="lv-w">${w}</span>`);
  }
  return html;
}

export const sentences = (s: string) => s.split(/(?<=[.?!])\s+(?=[A-ZÄÖÜ„“])/);

/** The words our count quotes, read from the two texts. */
export function countWords(lang: 'en' | 'de') {
  const r =
    lang === 'de'
      ? [
          summaryDe.above.match(/4 Handbreiten einen Fuß/)?.[0],
          summaryDe.above.match(/24 Handbreiten einen Menschen/)?.[0],
          sentences(summaryDe.below).find((s) => /Der Fuß misst ein Siebtel\./.test(s)),
        ]
      : [
          block.above.en.match(/4 palms make 1 foot/)?.[0],
          block.above.en.match(/24 palms make a man/)?.[0],
          sentences(block.below.en).find((s) => /^The foot is the seventh part of the man\.$/.test(s)),
        ];
  must(r.every(Boolean), 'the words our count quotes are not in the texts');
  return r as [string, string, string];
}
