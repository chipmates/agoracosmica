// Virginia Woolf's look: what is the figure's own on her pages beside its colours (client/src/index.css) and its type
// (look.css): her pictures, each behind its rights switch, the key, our notes at the line, the door's tie, the
// colophon. Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source object. A picture shows only while its switch is true, and the page reads
   whole without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_PHOTO_1927 = true; // Wikimedia Commons, public domain: maker unknown, published 1927
export const SHOW_IMPRINT_1929 = true; // Wikimedia Commons, public domain, the LSE Library's copy (so every 1929 cut)
export const SHOW_OPENING_1929 = true;
export const SHOW_PAGE5_1929 = true;
export const SHOW_LINE_1929 = true;
export const SHOW_LYCIDAS_1929 = true;
export const SHOW_PROBABLY_1929 = true;
export const SHOW_TITLEPAGE_1929 = true; // the press's device stays outside every cut of the title page
export const SHOW_PRINTER_1929 = true;

const P = `${MEDIA_URL}/images/woolf`;
const LSE = 'The LSE Library’s copy, via Wikimedia Commons, public domain.';
const LSE_SHORT = 'The LSE Library’s copy.';

export type Pic = { src: string; width: number; height: number; alt: string };
type Cut = Pic & { cap: string; credit: string };

/** Her photograph of about 1927. Never beside the story door: it stands at the head with the page's documents. */
export const PHOTO = SHOW_PHOTO_1927
  ? {
      src: `${P}/woolf-c1927-600.webp`,
      small: `${P}/woolf-c1927-300.webp`,
      width: 600,
      height: 876,
      alt: 'A photograph of Virginia Woolf, head and shoulders. She rests one hand against her cheek and wears a fur stole. The ground behind her is dark and plain.',
      cap: 'About 1927. A studio photograph, its maker unknown.',
      credit: 'The Harvard Theatre Collection’s print.',
    }
  : null;

/** The foot of the 1929 title page, under the title: the press's own imprint. */
export const IMPRINT: Cut | null = SHOW_IMPRINT_1929
  ? {
      src: `${P}/title-1929-imprint.webp`,
      width: 600,
      height: 109,
      alt: 'Three printed lines: Published by Leonard and Virginia Woolf at the Hogarth Press, 52 Tavistock Square, London, W.C. 1929',
      cap: 'The title page’s foot, 1929. She and Leonard Woolf published it themselves.',
      credit: '',
    }
  : null;

/** The first three lines of page 5, over our setting of the same lines (under 1100 px). */
export const OPENING: Cut | null = SHOW_OPENING_1929
  ? {
      src: `${P}/p5-1929-lines.webp`,
      width: 580,
      height: 99,
      alt: 'Three printed lines: BUT, you may say, we asked you to speak about women and fiction—what has that got to do with a room of one’s own? I will try to explain. When you',
      cap: 'Chapter one opens so in the 1929 printing, on page 5.',
      credit: '',
    }
  : null;

/** Page 5 whole, beside the first passages from 1100 px, after paragraph 4 below that. */
export const PAGE5: Cut | null = SHOW_PAGE5_1929
  ? {
      src: `${P}/p5-1929-whole.webp`,
      width: 769,
      height: 1200,
      alt: 'A whole printed page, numbered 5 at its foot. Under the title A ROOM OF ONE’S OWN and the line CHAPTER I stand sixteen lines of text, from “BUT, you may say, we asked you to speak about women and fiction” to “or it might”. Below them, in smaller type, stands a note of four lines. The brown cloth of the binding shows at the right edge.',
      cap: 'Page 5 as the Hogarth Press printed it in 1929. Her note stands at its foot, tied to the title by a small 1. This printing sets a closed dash and no comma after “what” in the first sentence, and it heads the chapter CHAPTER I. Our text follows a later file, named under Sources.',
      credit: LSE,
    }
  : null;

/** The line on money and a room as page 6 prints it, with our note on where the line stands. */
export const LINE: Cut | null = SHOW_LINE_1929
  ? {
      src: `${P}/p6-1929-line.webp`,
      width: 562,
      height: 93,
      alt: 'Three printed lines: could do was to offer you an opinion upon one minor point—a woman must have money and a room of her own if she is to write fiction; and that,',
      cap: 'The line on page 6 of the 1929 printing.',
      credit: LSE,
    }
  : null;

/** Lines of 1929 shown at the line of hers they print otherwise. */
export const SCRAPS: Record<'lycidas' | 'probably', Cut | null> = {
  lycidas: SHOW_LYCIDAS_1929
    ? {
        src: `${P}/p11-1929-lycidas.webp`,
        width: 553,
        height: 61,
        alt: 'Two printed lines: which he saw here. It was Lycidas perhaps, and Lamb wrote how it shocked him to think it possible. The word Lycidas stands in italics.',
        cap: 'Page 11 in 1929. The title stands in italics where our file sets capitals.',
        credit: LSE_SHORT,
      }
    : null,
  probably: SHOW_PROBABLY_1929
    ? {
        src: `${P}/p28-1929-probably.webp`,
        width: 551,
        height: 66,
        alt: 'Two printed lines: We are all probably going to heaven, and Vandyck is, we hope, to meet us round the next corner—that is. The words probably and hope stand in italics.',
        cap: 'Page 28 in 1929. Two words stand in italics where our file sets capitals.',
        credit: LSE_SHORT,
      }
    : null,
};

/** The title page's head and foot, the device between them left out, beside the note on the public domain. */
export const TITLEPAGE = SHOW_TITLEPAGE_1929
  ? {
      head: { src: `${P}/title-1929-head.webp`, width: 570, height: 155, alt: 'The head of a printed title page: A ROOM OF ONE’S OWN, and under it VIRGINIA WOOLF.' } as Pic,
      foot: { src: `${P}/title-1929-foot.webp`, width: 570, height: 115, alt: 'The foot of the same page: Published by Leonard and Virginia Woolf at the Hogarth Press, 52 Tavistock Square, London, W.C. 1929' } as Pic,
      between: 'Between them stands the press’s device, not shown here.',
      cap: 'The title page of 1929, its head and its foot.',
      credit: LSE,
    }
  : null;

/** The printer's line from the back of the title page, over the colophon. */
export const PRINTER: Cut | null = SHOW_PRINTER_1929
  ? {
      src: `${P}/verso-1929-printer.webp`,
      width: 560,
      height: 62,
      alt: 'A printed line: Printed in Great Britain by R. & R. Clark, Limited, Edinburgh.',
      cap: 'The back of the title page, 1929.',
      credit: LSE_SHORT,
    }
  : null;

/** The key: whose words are whose, in the inks of the day and the night. */
export const KEY = {
  light: 'Her words stand upright in black, word for word. Ours stand in brown, our sentences in italics.',
  dark: 'Her words stand upright in the light letters, word for word. Ours stand in copper, our sentences in italics.',
};
export const HIDE = { hide: 'Hide our notes', show: 'Show our notes' };
export const LABELS = {
  sup: 'Her note to the title',
  side: 'Our notes and the pages of 1929',
  page: (n: number) => `Page ${n} of the 1929 printing`,
  para: (n: number) => `Paragraph ${n}`,
  story: 'Story 1 begins:',
};

/* Notes at the line. Each block stands after the words of hers named in `after` (found in the data's text); each
   item marks its word `m` in her line with a dotted rule, shows the name `w` and our note `t`. `side: 'r'` puts the
   block in the right column from 1400 px; `scrap` adds the 1929 lines of that name. Oxbridge has none: its note is
   held until a source a person may read carries it. */
export type Gloss = { p: number; after: string; side?: 'r'; scrap?: 'lycidas' | 'probably'; items: { w: string; m: string; t: string }[] };
export const GLOSSES: Gloss[] = [
  { p: 1, after: 'a reference to Mrs Gaskell and one would have done.', items: [
    { w: 'Fanny Burney', m: 'Fanny Burney', t: 'Frances Burney, 1752 to 1840. Her first novel, Evelina, came out without her name in 1778. Her comedies of manners led the way for Jane Austen.' },
    { w: 'Haworth Parsonage', m: 'Haworth Parsonage', t: 'the Brontë family’s home in Haworth, West Yorkshire, where the sisters grew up. Their father was the parson of Haworth church.' },
    { w: 'Miss Mitford', m: 'Miss Mitford', t: 'Mary Russell Mitford, 1787 to 1855, a writer. Among her books is Our Village.' },
    { w: 'Mrs Gaskell', m: 'Mrs Gaskell', t: 'Elizabeth Gaskell, a novelist. Her Life of Charlotte Brontë came out in 1857.' },
  ] },
  { p: 3, after: 'the gravel is the place for me.', side: 'r', items: [
    { w: 'the turf', m: 'the turf', t: 'the lawn of a college court. At Trinity College, Cambridge, only the Fellows may walk on the lawns.' },
  ] },
  { p: 4, after: 'putting a letter of Lamb\'s to his forehead.', items: [
    { w: 'Thackeray', m: 'Thackeray', t: 'William Makepeace Thackeray, 1811 to 1863, the novelist of Vanity Fair.' },
  ] },
  { p: 4, after: 'any word in LYCIDAS could have been different from what it is.', scrap: 'lycidas', items: [
    { w: 'Lycidas', m: 'LYCIDAS', t: 'a poem by Milton. His notebook with its draft is kept at Trinity College, Cambridge.' },
  ] },
  { p: 4, after: 'the manuscript of Thackeray\'s ESMOND is also preserved.', items: [
    { w: 'Esmond', m: 'ESMOND', t: 'The History of Henry Esmond, a novel by Thackeray, 1852.' },
  ] },
  { p: 26, after: 'at the end of the day\'s work breed between them.', scrap: 'probably', items: [] },
];
/** A name in her own note to the title. */
export const ODTAA = { w: 'Odtaa', t: 'a literary society at Girton College, Cambridge. Its name stood for “One Damned Thing After Another”.' };

export const NOTE_OURS = 'Her own note to the title. In the 1929 printing it stands at the foot of page 5.';
export const gapLine = (a: number, b: number) => `Left out here: the text from page ${a} to page ${b} of the 1929 printing.`;
export const srcLine = (r: [number, number][]) =>
  `: from page ${r[0][0]} to page ${r[0][1]}, from page ${r[1][0]} to page ${r[1][1]} and from page ${r[2][0]} to page ${r[2][1]} of the 1929 printing. From the text as Project Gutenberg Australia gives it.`;
export const SRC_MORE =
  'The figures in the margin are the pages of the Hogarth Press printing of 1929, read from the LSE Library’s copy. Where our file sets a word in capitals (LYCIDAS, ESMOND, PROBABLY, HOPE), the 1929 printing sets it in italics.';
export const DOOR_TIE = 'The passage above ends in the dark, with no one sitting up to light the way to bed.';

export const CREDITS_TITLE = 'The pictures';
const shownPages = [
  SHOW_TITLEPAGE_1929 ? 'the title page’s head and foot' : SHOW_IMPRINT_1929 ? 'the title page’s foot' : null,
  (() => {
    const n = [SHOW_OPENING_1929 || SHOW_PAGE5_1929 ? 5 : 0, SHOW_LINE_1929 ? 6 : 0, SHOW_LYCIDAS_1929 ? 11 : 0, SHOW_PROBABLY_1929 ? 28 : 0].filter(Boolean);
    if (!n.length) return null;
    return n.length === 1 ? `page ${n[0]}` : `pages ${n.slice(0, -1).join(', ')} and ${n.at(-1)}`;
  })(),
  SHOW_PRINTER_1929 ? 'the printer’s line' : null,
].filter(Boolean);
export const CREDITS = [
  SHOW_PHOTO_1927
    ? 'Virginia Woolf about 1927, a studio photograph, its maker unknown: the Harvard Theatre Collection’s print, Houghton Library, via Wikimedia Commons, public domain.'
    : null,
  shownPages.length
    ? `The pages of 1929 (${shownPages.join(', ')}): A Room of One’s Own, Hogarth Press, the LSE Library’s copy, via Wikimedia Commons, public domain.`
    : null,
].filter((c): c is string => c !== null);

const anyCut = SHOW_IMPRINT_1929 || SHOW_OPENING_1929 || SHOW_PAGE5_1929 || SHOW_LINE_1929 || SHOW_LYCIDAS_1929 || SHOW_PROBABLY_1929 || SHOW_TITLEPAGE_1929 || SHOW_PRINTER_1929;
/** The colophon of the A Room of One's Own page. */
export const COLOPHON = [
  'This page is set in Libre Caslon Text, a Caslon of today under the SIL Open Font License.',
  'This page takes the order of the 1929 pages: the title in spaced capitals, the first word in small capitals, the running head with its page figure and rule, her note under the text.',
  'The type file has no small capitals of its own, so that word is set in capitals one size smaller.',
  'The straight apostrophes and quotation marks of our text file are set as curved ones, as the 1929 page has them.',
  'The ground is the paper of the LSE Library’s copy as its scan shows it, the black is its ink, and the brown of our notes is the cloth of its binding.',
  anyCut
    ? 'At night the ink is the ground and the paper gives the letters, and the cuts of the 1929 pages are shown the same way, their light and dark exchanged, the whole page without its edges.'
    : 'At night the ink is the ground and the paper gives the letters.',
  SHOW_PHOTO_1927 ? 'Her photograph is only dimmed a little.' : null,
  'A scan is not a measured colour: these are the scan’s values, not the copy’s own.',
  SHOW_TITLEPAGE_1929 || SHOW_IMPRINT_1929 ? 'The press’s device in the middle of the title page is not shown.' : null,
]
  .filter(Boolean)
  .join(' ');


/** Where the pages of the 1929 printing begin in each paragraph of hers on the page: the page's figure and the
    offset in the paragraph's text, read from the LSE Library's copy. "begins" is a paragraph's first word. */
export type Turn = { page: number; at: number; kind: 'begins' | 'turn' };
export const PAGES_1929: Record<number, Turn[]> = {
  1: [{ page: 5, at: 0, kind: 'begins' }, { page: 6, at: 790, kind: 'turn' }, { page: 7, at: 2073, kind: 'turn' }],
  2: [{ page: 8, at: 0, kind: 'begins' }, { page: 9, at: 1297, kind: 'turn' }],
  3: [{ page: 9, at: 0, kind: 'begins' }, { page: 10, at: 948, kind: 'turn' }],
  4: [{ page: 10, at: 0, kind: 'begins' }, { page: 11, at: 971, kind: 'turn' }, { page: 12, at: 2235, kind: 'turn' }],
  26: [{ page: 26, at: 0, kind: 'begins' }, { page: 27, at: 436, kind: 'turn' }, { page: 28, at: 1746, kind: 'turn' }, { page: 29, at: 3065, kind: 'turn' }, { page: 30, at: 4360, kind: 'turn' }],
  33: [{ page: 36, at: 0, kind: 'begins' }, { page: 37, at: 349, kind: 'turn' }],
};
