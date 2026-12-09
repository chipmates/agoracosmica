// Laozi's two reading pages: the Tao Te Ching whole and the quotes. The book's Chinese, Legge's and Goddard's
// English, the quotes, the live headings, notes and sources come from the data modules and the routes; what stands
// here is ours (each sentence read by a fact check before it went live) and the leaf's layout rules.
import { COLOPHON } from '../../looks/laozi/look';

export { SHOW_OX, SHOW_PRINT_1667, OX, PRINT_1667, SILK } from '../../looks/laozi/look';
export type { Part } from '../../looks/laozi/look';

export type Block =
  | { n: number | null; kind: 'p'; text: string }
  | { n: number | null; kind: 'v'; lines: { text: string; indent?: boolean }[] };
export type Chapter = { n: number; zh: string; legge: Block[]; goddard?: { title: string; url: string; paras: string[] } };

/** A run of text: `w` marks a word where the versions part (dotted red), `zh` Chinese set in its own face. */
export type Run = { t: string; w?: boolean; zh?: boolean };

const PUNCT = '，。；：！？、';
const DIG = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
/** The chapter's number in Chinese numerals, 1 to 99. */
export const zhNum = (n: number) => (n < 10 ? DIG[n] : (n >= 20 ? DIG[Math.floor(n / 10)] : '') + '十' + DIG[n % 10]);

const senseLines = (s: string) => s.match(new RegExp(`[^${PUNCT}]+[${PUNCT}]*`, 'g')) ?? [];
/** Clause columns: sense lines packed inside one sentence, at most `max` characters, so a column breaks only where
 *  a clause ends and parallel lines start parallel columns. */
export function columns(zh: string, max = 10): string[] {
  const out: string[] = [];
  for (const sentence of zh.match(/[^。；！？]+[。；！？]*/g) ?? []) {
    let cur = '';
    for (const line of senseLines(sentence)) {
      if (cur && [...cur].length + [...line].length > max) {
        out.push(cur);
        cur = '';
      }
      cur += line;
    }
    if (cur) out.push(cur);
  }
  return out;
}
/** Nine columns to a register at most, the registers balanced, so no column stands alone. */
export function registers<T>(cols: T[], per = 9): T[][] {
  const rows = Math.ceil(cols.length / per);
  const each = Math.ceil(cols.length / rows);
  return Array.from({ length: rows }, (_, r) => cols.slice(r * each, (r + 1) * each));
}

/** The characters ringed in red: 道 in the first sentence of chapter 1, every 無 in chapter 11. */
export function ringAt(n: number, zh: string): (c: string, i: number) => boolean {
  if (n === 1) {
    const stop = zh.indexOf('。');
    return (c, i) => c === '道' && i < stop;
  }
  if (n === 11) return (c) => c === '無';
  return () => false;
}

/** A leaf: its registers of columns, each column a list of characters with their rings. */
export function leaf(zh: string, n: number) {
  const ring = ringAt(n, zh);
  const cols = columns(zh);
  let i = 0;
  const marked = cols.map((col) => [...col].map((c) => ({ c, ring: ring(c, i++) })));
  return { regs: registers(marked), g: Math.max(...cols.map((c) => [...c].length)) };
}

/** Text cut into runs: each match of `re` marked as a word where the versions part. */
export function markRuns(text: string, re?: RegExp): Run[] {
  if (!re) return [{ t: text }];
  const out: Run[] = [];
  let at = 0;
  for (const m of text.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))) {
    if (m.index! > at) out.push({ t: text.slice(at, m.index) });
    out.push({ t: m[0], w: true });
    at = m.index! + m[0].length;
  }
  if (at < text.length) out.push({ t: text.slice(at) });
  return out;
}
/** Chapter 1's first sentence: Tao and the verb marked where the versions part, the rest as it stands. */
export function markFirst(text: string, verb: string): Run[] {
  const end = text.indexOf('. ') + 1;
  if (end <= 0 || !text.slice(0, end).includes(verb)) throw new Error('tao: chapter 1 opens without its verb');
  return [...markRuns(text.slice(0, end), new RegExp(`\\bTao\\b|\\b${verb}\\b`, 'g')), { t: text.slice(end) }];
}
/** The English words marked in a chapter, Legge's and Goddard's. */
export const MARKS: Record<number, { reL?: RegExp; reG?: RegExp; first?: boolean }> = {
  1: { first: true, reG: /\bunderstood\b/g },
  11: { reL: /empty space|empty hollowness|what has not/g, reG: /emptiness|capacity|the space the walls contain|immateriality/g },
};

/** Our sentences, split so every Chinese character is set in its own face. `{w}` marks a word that is marked. */
export function zhRuns(text: string): Run[] {
  const out: Run[] = [];
  for (const part of text.split(/(\{[^}]+\})/)) {
    if (!part) continue;
    if (part.startsWith('{')) {
      out.push({ t: part.slice(1, -1), w: true });
      continue;
    }
    for (const piece of part.split(/(\p{Script=Han}+)/u)) if (piece) out.push(/\p{Script=Han}/u.test(piece) ? { t: piece, zh: true } : { t: piece });
  }
  return out;
}

/** The Chinese each quote renders, from its first characters to its last, in its chapter. */
export const QZH: Record<string, [string, string]> = {
  'ch-1': ['道可道', '非常道。'], 'ch-37': ['道常無為', '無不為。'], 'ch-11': ['三十輻', '有車之用。'], 'ch-47': ['不出戶', '見天道。'],
  'ch-48': ['為學日益', '為道日損。'], 'ch-2': ['是以聖人處無為之事', '行不言之教；'], 'ch-8': ['上善若水', '上善若水。'],
  'ch-43': ['天下之至柔', '無有入無閒，'], 'ch-76': ['人之生也柔弱', '其死也堅強。'], 'ch-78': ['天下莫柔弱於水', '以其無以易之。'],
  'ch-33-knows': ['知人者智', '自知者明。'], 'ch-33-overcomes': ['勝人者有力', '自勝者強。'], 'ch-33-satisfied': ['知足者富', '強行者有志。'],
  'ch-44': ['知足不辱', '知足不辱，'], 'ch-56': ['知者不言', '言者不知。'], 'ch-71': ['知不知上', '不知知病。'], 'ch-81': ['信言不美', '美言不信。'],
  'ch-9': ['功成身退', '天之道也。'], 'ch-17-antiquity': ['太上', '下知有之，'], 'ch-17-ourselves': ['功成事遂', '百姓皆謂我自然。'],
  'ch-22': ['不自見', '故長。'], 'ch-24': ['企者不立', '跨者不行，'], 'ch-60': ['治大國', '若烹小鮮。'],
  'ch-67': ['我有三寶', '三曰不敢為天下先。'], 'ch-63-difficult': ['圖難於其易', '為大於其細；'], 'ch-63-promises': ['夫輕諾必寡信', '多易必多難。'],
  'ch-64': ['合抱之木', '始於足下。'],
};
/** The span of a quote's Chinese in its chapter; the build stops if a mapping is not found there. */
export function quoteZh(id: string, zh: string): string {
  const pair = QZH[id];
  if (!pair) throw new Error(`tao: no Chinese mapped for ${id}`);
  const i = zh.indexOf(pair[0]);
  const j = zh.indexOf(pair[1], i);
  if (i < 0 || j < i) throw new Error(`tao: the Chinese of ${id} is not in its chapter`);
  return zh.slice(i, j + pair[1].length);
}
/** Where Legge's English follows a text other than the Chinese shown. */
export const QVAR: Record<string, string> = {
  'ch-17-antiquity': 'The Chinese on this page reads 下知有之, those below know of them, where Legge’s English says they did not know.',
  'ch-9': 'Legge’s “one’s name is becoming distinguished” has no words in the Chinese on this page, which reads 功成身退.',
};

/** The Tao page's words of ours. */
export const TAO = {
  by: ['', ', by tradition. The Chinese beside James Legge’s English of 1891.'],
  listenWhat: 'a synthetic voice, to come',
  menu: (count: number) => `${count} chapters`,
  menuNote: (n: number, part: string) => `The red dot marks chapter ${n}, where ${part} begins.`,
  railHead: (count: number) => `The ${count} chapters`,
  legge: 'James Legge, 1891',
  goddard: 'Dwight Goddard, 1919, under his title',
  how: 'The Chinese reads from the top, column by column, right to left.',
  howLink: 'The start of the chapter as printed in 1667',
  note1: (wikisource: string, gutenberg: string) =>
    `The red rings sit on 道, three times in the first six characters. Legge writes {Tao} for it twice and {${gutenberg}} once, where it is a verb. The Wikisource copy of his English prints “${wikisource}” there, and Goddard writes {understood}.`,
  note11: (times: string) =>
    `無 stands ${times} times here, each one ringed in red. Legge makes it empty space, hollowness and what has not. Goddard makes it emptiness, capacity, the space the walls contain and immateriality.`,
  readingHead: 'Our reading of chapter 1',
  reading:
    'The first line uses one character three times. 道 is the Way, then a verb, then the Way again: the Way that can be 道’d is not the lasting Way. Legge read the verb as “trodden”, Goddard as “understood”, others as “spoken”. The claim stays the same. Whatever the book says next points at the Way and is not the Way. The chapter is famous, yet the oldest copy found so far does not hold it. Bamboo slips from a tomb at Guodian, from about 300 BC, carry parts of the book but not this chapter. The silk copies from Mawangdui, buried in 168 BC, put the second part first.',
  inks: 'The Chinese and the two English versions are the book’s words. Whatever is red or in italics is ours.',
  hide: 'Hide our notes',
  doorTie: 'The chapter ends at a gate. The stories of his life begin before dawn, with an axe.',
  endTie: (opening: string) =>
    `The ox at the top of this page comes back in story 12, which begins “${opening}” The stories are written with AI from the sources and read by a synthetic voice.`,
  citeHead: 'Cite this page',
  cite: (url: string) =>
    `Laozi, by tradition. Tao Te Ching, in James Legge’s English (Oxford, 1891), with the Chinese of Project Gutenberg ebook 24039. Agora Cosmica, ${url}`,
  sourcesHead: 'Sources',
  credits: { painting: 'The painting: ', printing: 'The printing: ' },
  picturesLabel: 'Pictures',
  chaptersLabel: 'Chapters',
  chapterWord: 'Chapter ',
  colophon: COLOPHON,
};

/** The quotes page's words of ours. */
export const QUOTES = {
  beside: 'Beside each line, the Chinese it renders.',
  inks: 'Each line is Legge’s English of 1891. Whatever is red or in italics is ours.',
  doorTie: (count: number) => `These lines come from a book of ${count} short chapters. The stories of his life begin before dawn, with an axe.`,
  whole: 'The whole chapter',
  where: (n: number) => `Tao Te Ching, chapter ${n}`,
  pictureLabel: 'Picture',
};

/** The door's line on the stories, the same on both pages. */
export const doorWhat = (countWord: string, name: string) =>
  `So begins story 1 of ${countWord} short stories of ${name}’s life, written with AI from the sources and the tradition and read by a synthetic voice.`;

/** The ways out at the end of both pages. */
export const WAYS = {
  label: (name: string) => `More on ${name}`,
  figure: (name: string, countWord: string) => `${name}: his life in ${countWord} short stories`,
  figures: 'Figures',
};

/** The opening words of story 1: its first paragraph and the first sentence of the second. */
export function firstWords(text: string): string {
  const p = text.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const second = p[1]?.match(/^[^.]+\./)?.[0];
  if (!p[0] || !second) throw new Error('tao: story 1 has no opening words');
  return `${p[0]} ${second}`;
}
