// The poem pages' and the two poets' overviews' own words and pictures: the poet's paper beside our setting of the
// poem, a slip of that paper at a line where it reads otherwise, the notes at the lines. Verse, titles, years,
// holders, shelfmarks and source notes come from the poem data modules; what stands here is ours, each sentence
// read by a fact check before it went live.
import { MEDIA_URL } from '../../lib/urls';
import { numberWord } from '../../lib/figureWorld';
import { dickinsonFacsimileLeaves } from '../../data/poems/dickinson.mjs';
import {
  SHOW_BLAKE_PORTRAIT,
  SHOW_BLAKE_TITLE_PLATE,
  SHOW_DICKINSON_PORTRAIT,
  SHOW_FLY_BUZZ_SHEET,
  SHOW_SICK_ROSE_PLATE,
  SHOW_TYGER_PLATE,
} from '../poems-hub/hub';

/* The rights switches. The pictures the hub shows too keep the hub's switch (imported above), so one change
   governs both pages. Each picture shows only while its switch is true, and the page reads whole without it. */
export const SHOW_POEMS_1890 = true; // Poems, Boston 1890 (Commons, public domain): pages 9, 106, 138, 139, the title page
export const SHOW_ALABASTER_SHEET = true; // Boston Public Library, Ms. Am. 1093, 2
export const SHOW_SUCCESS_SHEET = true; // Boston Public Library, Ms. Am. 1093, 10
export const SHOW_BIRD_SHEET = false; // Amherst College, Amherst Manuscript #96: off until a person reads the item's terms
export const SHOW_BRAIN_SHEET = true; // Amherst College, fascicle 84
export const SHOW_FRIGATE_SHEET = false; // Amherst College, Amherst Manuscript #462: off until a person reads the item's terms
/** Her sheets at the Houghton Library: out until the notice to the library is settled. True puts each poem's live
 *  leaf where a poem has no other paper, with the library's citation, and the overview shows them too. */
export const SHOW_HOUGHTON_SHEETS = false;

const D = `${MEDIA_URL}/images/dickinson`;
const B = `${MEDIA_URL}/images/blake`;

export type Poet = 'dickinson' | 'blake';

export interface Pic {
  src: string;
  smaller?: Array<{ src: string; width: number }>;
  width: number;
  height: number;
  alt: string;
  /** A white sheet: shown a little dimmed on the dark wall. */
  paper?: boolean;
  /** Where a link on the picture opens it whole (the live file of the sheet). */
  full?: string;
  /** The sheet's further pages, as live files: linked under the caption. */
  more?: string[];
}

/** One poem's paper: the book's pages, the plate or her sheet, set beside our text. */
export interface Paper {
  kind: 'print' | 'plate' | 'sheet';
  cuts: Pic[];
  caption: string;
  credit: string;
  /** Only where the line places on the cuts are measured: pointing at a line lights it there. */
  hint?: string;
  /** Per verse line: which cut and the top and bottom of the line as a share of the cut's height. */
  lines?: Array<[number, number, number]>;
  /** The bars at lines that read otherwise, one class each in poem.css (the place on the cut). */
  bars?: Array<{ cut: number; cls: string }>;
  /** The head of the paper, over the title on a phone. */
  head?: Pic & { caption: string };
  /** While the paper stands in the text's place, the first cut starts below what the head already shows. */
  clipFirst?: boolean;
  /** The control below 1100 px: the paper in the text's place, and back. */
  asPaper: string;
  asText: string;
}

/** A note at a line: words marked in the verse, glosses, a slip of the paper, or one sentence of ours. */
export interface LineNote {
  line: number;
  marks: string[];
  glosses?: Array<{ word: string; note: string; link?: { words: string; ref: string } }>;
  slip?: { pic: Pic; label: string; cls: string };
  say?: string;
}

const book1890 = (cuts: Pic[], caption: string, credit: string, extra: Partial<Paper> = {}): Paper | null =>
  SHOW_POEMS_1890 ? { kind: 'print', cuts, caption, credit, asPaper: 'As printed in 1890', asText: 'From her manuscript', ...extra } : null;

/** Where her poem runs over more than one page, the cut shows the first page and the caption says so. */
const inHand = (key: string) => {
  const pages = (dickinsonFacsimileLeaves as Record<string, string[]>)[key]?.length ?? 1;
  return pages > 1 ? `The first of ${numberWord(pages, 'en')} pages of the poem in her hand.` : 'The poem in her hand.';
};

const sheet = (key: string, file: string, h760: number, _h440: number, firstLine: string, credit: string, full: string, caption = inHand(key)): Paper => ({
  kind: 'sheet',
  cuts: [{
    src: `${D}/${file}-760.webp`,
    smaller: [{ src: `${D}/${file}-440.webp`, width: 440 }],
    width: 760,
    height: h760,
    alt: `A sheet in Emily Dickinson’s handwriting: “${firstLine}”.`,
    paper: true,
    full: `${D}/${full}.webp`,
    more: ((dickinsonFacsimileLeaves as Record<string, string[]>)[key] ?? []).slice(1).map((leaf) => `${D}/${leaf}.webp`),
  }],
  caption,
  credit,
  asPaper: 'In her hand',
  asText: 'In type',
});

/** The holder and number of one of her sheets, in the holder's own form, from the data module's record. */
export const heldAs = (ms: { repo: string; cite: string }) => {
  if (ms.repo.startsWith('Amherst')) return `Amherst College Archives & Special Collections, ${ms.cite.startsWith('fascicle') ? `Amherst Manuscript #${ms.cite}` : ms.cite}.`;
  if (ms.repo.startsWith('Houghton')) return `${ms.cite.replace(/, (\w+)$/, ' ($1)')}. Houghton Library, Harvard University.`;
  return `${ms.repo}, ${ms.cite}.`;
};

const p138: Pic = {
  src: `${D}/poems-1890-p138-poem-940.webp`,
  smaller: [{ src: `${D}/poems-1890-p138-poem-480.webp`, width: 480 }],
  width: 940,
  height: 1005,
  alt: 'From page 138 of Poems, 1890. XXVII. THE CHARIOT. Because I could not stop for Death, He kindly stopped for me; The carriage held but just ourselves And Immortality. We slowly drove, he knew no haste, And I had put away My labor, and my leisure too, For his civility. We passed the school where children played, Their lessons scarcely done; We passed the fields of gazing grain, We passed the setting sun.',
};
const p139: Pic = {
  src: `${D}/poems-1890-p139-poem-940.webp`,
  width: 940,
  height: 650,
  alt: 'From page 139 of Poems, 1890. We paused before a house that seemed A swelling of the ground; The roof was scarcely visible, The cornice but a mound. Since then ’t is centuries; but each Feels shorter than the day I first surmised the horses’ heads Were toward eternity.',
};
const tygerPlate: Pic = {
  src: `${B}/songs-copy-l/tyger-plate-1000.webp`,
  smaller: [{ src: `${B}/songs-copy-l/tyger-plate-660.webp`, width: 660 }],
  width: 1000,
  height: 1692,
  alt: 'Blake’s plate of The Tyger: the title and six stanzas in his own lettering, a bare tree up the right edge, washes of pink and yellow behind the words, and a striped tiger walking under them.',
};
const YALE = (plate: number) => `Songs of Innocence and of Experience, copy L, plate ${plate}. Yale Center for British Art, via Wikimedia Commons, public domain.`;
const POEMS_1890 = 'Poems, Boston 1890. Via Wikimedia Commons, public domain.';
const letterAlt = 'The poem as printed in 1890, in italic type, with one dash kept after the second line: This is my letter to the world, That never wrote to me, The simple news that Nature told, With tender majesty. Her message is committed To hands I cannot see; For love of her, sweet countrymen, Judge tenderly of me!';
const slantAlt = 'The poem as printed in 1890 under the number XXXI: There’s a certain slant of light, On winter afternoons, That oppresses, like the weight Of cathedral tunes.';

const band = (centres: number[], top: number, height: number, half: number, cut: number) =>
  centres.map((y): [number, number, number] => [cut, (y - top - half) / height, (y - top + half) / height]);

/** Each poem's paper on its own page, by `<poet>:<key>`. A poem without one reads whole without it. */
export const PAPER: Record<string, Paper | null> = {
  'dickinson:chariot': book1890(
    [p138, p139],
    'The poem as first printed, on pages 138 and 139 of Poems, Boston 1890, four years after her death. The poem’s part of each page is cut out here and set one under the other. The editors gave it a number and a title, set commas and full stops for her dashes and took most of her capital letters down. Four lines are reworded, and a {ink} bar marks them.',
    'Poems by Emily Dickinson, Roberts Brothers, Boston 1890, pages 138 and 139. Via Wikimedia Commons, public domain.',
    {
      hint: 'Pointing at a line of the poem lights the same line in the book.',
      lines: [
        ...band([838, 890, 942, 990, 1101, 1150, 1205, 1254, 1366, 1415, 1471, 1519], 555, 1005, 27, 0),
        ...band([349, 403, 452, 503, 607, 658, 710, 762], 193, 650, 27, 1),
      ],
      bars: [{ cut: 0, cls: 'pp-mk-ed-9' }, { cut: 1, cls: 'pp-mk-ed-16' }, { cut: 1, cls: 'pp-mk-ed-17' }],
      head: {
        src: `${D}/poems-1890-p138-head-720.webp`,
        width: 720,
        height: 150,
        alt: 'A cut from a printed page: the number XXVII and the title THE CHARIOT.',
        caption: 'From the first printing, Boston 1890. The editors gave the poem this number and this title.',
      },
      clipFirst: true,
    },
  ),
  'dickinson:letter': book1890(
    [{ src: `${D}/poems-1890-letter-760.webp`, smaller: [{ src: `${D}/poems-1890-letter-440.webp`, width: 440 }], width: 760, height: 582, alt: letterAlt }],
    'As the book of 1890 printed it: in italics, with commas for most of her dashes. One dash stays, after the second line.',
    POEMS_1890,
  ),
  'dickinson:slant': book1890(
    [{ src: `${D}/poems-1890-slant-760.webp`, smaller: [{ src: `${D}/poems-1890-slant-440.webp`, width: 440 }], width: 760, height: 1320, alt: slantAlt }],
    'In the book of 1890 it is number XXXI, without a title. The editors printed weight where she wrote Heft.',
    POEMS_1890,
  ),
  'dickinson:dying': SHOW_FLY_BUZZ_SHEET
    ? {
        kind: 'sheet',
        cuts: [{ src: `${D}/fly-buzz-sheet-760.webp`, width: 760, height: 1248, alt: 'The whole page: the poem in Emily Dickinson’s handwriting, the lines running close to the right edge.', paper: true, full: `${D}/fly-buzz.webp` }],
        caption: 'On the narrow sheet her long lines run over, with the dashes inside them. The dashes are part of the poem, so the text here keeps them.',
        credit: 'Amherst College Archives & Special Collections, Amherst Manuscript #fascicle 84.',
        head: { src: `${D}/fly-buzz-top-720.webp`, width: 720, height: 278, alt: 'The top of the sheet in her handwriting: the first three lines of the poem, the first of them running over onto a second row.', caption: 'The first lines in her own hand.', paper: true },
        asPaper: 'In her hand',
        asText: 'In type',
      }
    : null,
  'dickinson:alabaster': SHOW_ALABASTER_SHEET ? sheet('alabaster', 'alabaster-sheet', 1199, 694, 'Safe in their Alabaster Chambers', 'Boston Public Library, Ms. Am. 1093, 2.', 'safe-alabaster-1') : null,
  'dickinson:success': SHOW_SUCCESS_SHEET
    ? { ...sheet('success', 'success-sheet', 1214, 383, 'Success is counted sweetest', 'Boston Public Library, Ms. Am. 1093, 10.', 'success-1'), cuts: [{ src: `${D}/success-sheet-760.webp`, smaller: [{ src: `${D}/success-sheet-240.webp`, width: 240 }], width: 760, height: 1214, alt: 'A sheet in Emily Dickinson’s handwriting: “Success is counted sweetest”.', paper: true, full: `${D}/success-1.webp`, more: [`${D}/success-2.webp`] }] }
    : null,
  'dickinson:garden': SHOW_BIRD_SHEET ? sheet('garden', 'bird-walk-sheet', 1242, 719, 'A Bird, came down the Walk', 'Amherst College Archives & Special Collections, Amherst Manuscript #96.', 'bird-walk-1') : null,
  'dickinson:brain': SHOW_BRAIN_SHEET ? sheet('brain', 'brain-sky-sheet', 1232, 713, 'The Brain – is wider than the Sky', 'Amherst College Archives & Special Collections, Amherst Manuscript #fascicle 84.', 'brain-sky') : null,
  'dickinson:frigate': SHOW_FRIGATE_SHEET ? sheet('frigate', 'frigate-book-sheet', 636, 368, 'There is no Frigate like a Book', 'Amherst College Archives & Special Collections, Amherst Manuscript #462.', 'frigate-book') : null,
  'blake:tyger': SHOW_TYGER_PLATE
    ? {
        kind: 'plate',
        cuts: [tygerPlate],
        caption: 'The poem as Blake made it: words and picture on one copper plate, printed, then coloured by hand. The poem is full of fire and dread. The animal Blake drew at the foot of the plate looks mild. A {ink} bar marks three of the lines that read differently on the plate than in the printed text set here.',
        credit: YALE(36),
        hint: 'Pointing at a line of the poem lights it on the plate.',
        lines: band([360, 408, 456, 502, 592, 640, 688, 732, 820, 870, 920, 968, 1060, 1110, 1160, 1210, 1304, 1354, 1400, 1452, 1540, 1590, 1636, 1686], 0, 2420, 27, 0),
        bars: [{ cut: 0, cls: 'pp-mk-wb-1' }, { cut: 0, cls: 'pp-mk-wb-8' }, { cut: 0, cls: 'pp-mk-wb-20' }],
        head: { src: `${B}/songs-copy-l/tyger-foot-720.webp`, width: 720, height: 289, alt: 'A hand-coloured tiger walking to the left under a tree, with a mild, almost puzzled face.', caption: 'The animal under the poem, cut from Blake’s own plate.' },
        asPaper: 'As on the plate',
        asText: 'In type',
      }
    : null,
  'blake:sickrose': SHOW_SICK_ROSE_PLATE
    ? {
        kind: 'plate',
        cuts: [{
          src: `${B}/songs-copy-l/sick-rose-760.webp`,
          smaller: [{ src: `${B}/songs-copy-l/sick-rose-300.webp`, width: 300 }, { src: `${B}/songs-copy-l/sick-rose-440.webp`, width: 440 }],
          width: 760,
          height: 1168,
          alt: 'Blake’s plate of The Sick Rose: the poem lettered by hand inside a thorny stem that arches over it, a rose bent to the ground at the foot.',
        }],
        caption: 'The poem as Blake made it: words and picture on one copper plate, printed, then coloured by hand. The thorns of the stem arch over the words, and the rose lies bent to the ground.',
        credit: YALE(48),
        asPaper: 'As on the plate',
        asText: 'In type',
      }
    : null,
};

/** The overview sets a poem beside a shorter cut where its own page shows more. */
export const OVERVIEW_PAPER: Record<string, Paper | null> = {
  'dickinson:chariot': book1890(
    [{ src: `${D}/poems-1890-p138-poem-480.webp`, width: 480, height: 513, alt: 'The poem’s first three stanzas as printed in 1890, under the number XXVII and the title THE CHARIOT.' }],
    'In the book of 1890 it is number XXVII and has a title that is the editors’, The Chariot.',
    'Poems, Boston 1890, page 138. Via Wikimedia Commons, public domain.',
  ),
};

/** Her sheet at the Houghton Library, only while its switch is on: the live leaf with the library's citation. */
export const houghtonPaper = (ms: { leaves: string[]; repo: string; cite: string } | null, firstLine: string): Paper | null =>
  SHOW_HOUGHTON_SHEETS && ms && ms.repo.startsWith('Houghton')
    ? {
        kind: 'sheet',
        cuts: [{ src: `${D}/${ms.leaves[0]}.webp`, width: 1400, height: 2200, alt: `A sheet in Emily Dickinson’s handwriting: “${firstLine}”.`, paper: true, full: `${D}/${ms.leaves[0]}.webp` }],
        caption: 'The poem in her hand.',
        credit: heldAs(ms),
        asPaper: 'In her hand',
        asText: 'In type',
      }
    : null;

const slip = (file: string, width: number, height: number, alt: string, label: string, cls: string, base = D) => ({
  pic: { src: `${base}/${file}.webp`, width, height, alt },
  label,
  cls,
});

/** Notes at the lines, by `<poet>:<key>`. Each marked word stands in that line of the data. */
export const NOTES: Record<string, LineNote[]> = {
  'dickinson:chariot': [
    { line: 8, marks: ['Civility'], glosses: [{ word: 'Civility', note: 'politeness, good manners' }] },
    { line: 9, marks: ['strove'], glosses: [{ word: 'strove', note: 'tried hard, struggled' }] },
    {
      line: 10,
      marks: ['Recess', 'Ring'],
      glosses: [{ word: 'Recess', note: 'the break between lessons' }, { word: 'Ring', note: 'a circle, here of children at play' }],
      ...(SHOW_POEMS_1890 && { slip: slip('poems-1890-slip-10', 822, 104, 'We passed the school where children played, Their lessons scarcely done;', 'the book of 1890 prints', 'pp-sw-822') }),
    },
    { line: 14, marks: ['Swelling'], glosses: [{ word: 'Swelling', note: 'a rise, a low mound' }] },
    { line: 16, marks: ['Cornice'], glosses: [{ word: 'Cornice', note: 'the ledge along the top of a wall' }], ...(SHOW_POEMS_1890 && { slip: slip('poems-1890-slip-16', 540, 50, 'The cornice but a mound.', '1890 prints', 'pp-sw-540') }) },
    ...(SHOW_POEMS_1890 ? [{ line: 17, marks: ['and yet'], slip: slip('poems-1890-slip-17', 660, 50, 'Since then ’t is centuries; but each', '1890 prints', 'pp-sw-660') }] : []),
    { line: 19, marks: ['surmised'], glosses: [{ word: 'surmised', note: 'guessed' }] },
  ],
  'dickinson:dying': [
    { line: 4, marks: ['Heaves'], glosses: [{ word: 'Heaves', note: 'risings, swells' }] },
    { line: 7, marks: ['Onset'], glosses: [{ word: 'Onset', note: 'an attack' }] },
    { line: 9, marks: ['Keepsakes'], glosses: [{ word: 'Keepsakes', note: 'things kept to remember a person by' }] },
    { line: 11, marks: ['Assignable'], glosses: [{ word: 'Assignable', note: 'able to be signed over to someone else' }] },
    { line: 12, marks: ['interposed'], glosses: [{ word: 'interposed', note: 'came in between' }] },
  ],
  'blake:tyger': [
    { line: 1, marks: ['Tyger, tyger'], ...(SHOW_TYGER_PLATE && { slip: slip('songs-copy-l/tyger-slip-1', 822, 81, 'Tyger Tyger. burning bright,', 'on the plate', 'pp-sw-822', B) }) },
    { line: 4, marks: ['Could', 'frame', 'symmetry'], glosses: [{ word: 'frame', note: 'make, give a shape to' }, { word: 'symmetry', note: 'balanced, matching form' }] },
    { line: 7, marks: ['aspire'], glosses: [{ word: 'aspire', note: 'rise, reach upward' }] },
    ...(SHOW_TYGER_PLATE ? [{ line: 8, marks: ['seize'], slip: slip('songs-copy-l/tyger-slip-8', 920, 62, 'What the hand, dare sieze the fire?', 'on the plate', 'pp-sw-920', B) }] : []),
    { line: 10, marks: ['sinews'], glosses: [{ word: 'sinews', note: 'tough cords of the body, here of the heart' }] },
    { line: 15, marks: ['anvil'], glosses: [{ word: 'anvil', note: 'the iron block a smith hammers on' }] },
    {
      line: 20,
      marks: ['lamb'],
      glosses: [{ word: 'lamb', note: 'a young sheep, as in his poem The Lamb, in Songs of Innocence', link: { words: 'his poem The Lamb', ref: 'blake:lamb' } }],
      ...(SHOW_TYGER_PLATE && { slip: slip('songs-copy-l/tyger-slip-20', 1028, 62, 'Did he who made the Lamb make thee?', 'on the plate', 'pp-sw-1028', B) }),
    },
    { line: 24, marks: ['Dare'], say: 'The last stanza repeats the first with one word changed: Could becomes Dare.' },
  ],
};

/** The portraits, each under its poet's paper. */
export const FACE: Record<Poet, (Pic & { caption: string; credit: string }) | null> = {
  dickinson: SHOW_DICKINSON_PORTRAIT
    ? { src: `${D}/portrait-1847-480.webp`, width: 480, height: 590, alt: 'Emily Dickinson as a girl of about sixteen, seated, a book on the table beside her. A daguerreotype.', caption: 'Emily Dickinson, daguerreotype, about 1847.', credit: 'Amherst College Archives & Special Collections.' }
    : null,
  blake: SHOW_BLAKE_PORTRAIT
    ? { src: `${B}/portrait-jeens-1880-480.webp`, width: 480, height: 521, alt: 'William Blake as an old man, head and shoulders, turned to the left, in a dark coat. An engraving.', caption: 'William Blake in 1827. Engraved by C. H. Jeens (1827 to 1879) after the miniature John Linnell (1792 to 1882) painted of him from life.', credit: 'The plate of 1880, from Gilchrist’s Life of William Blake.', paper: true }
    : null,
};

/** Our notes after a poem, where we have more to say than the data's introduction. */
export const OUR_NOTE: Record<string, string[]> = {
  'dickinson:chariot': [
    'Death comes as a polite caller with a carriage, and the speaker puts work and leisure away to go with him. Immortality rides with them. They pass a school, fields of grain and the setting sun. Then they stop at a house that is hardly more than a swelling of the ground, its roof scarcely visible. Only the last stanza says how long ago this was: centuries, which still feel shorter than that one day.',
    'The poem was not printed while she lived. It first appeared in 1890, four years after her death, under a title her editors gave it, The Chariot, with commas and full stops for her dashes and four lines reworded. One stanza of her manuscript is missing there. It is left out here too, for the reason given in its place.',
  ],
  // After the data's own introduction.
  'blake:tyger': [
    'The questions move through a smith’s workshop: hammer, chain, furnace, anvil. Then they ask whether the maker smiled at the work, and whether the one who made the lamb made this too. The Lamb is a poem in Blake’s Songs of Innocence of 1789, and The Tyger stands in his Songs of Experience of 1794. At the end the first stanza comes back with one word changed, from Could to Dare. Under the questions, at the foot of his plate, Blake drew a tiger that looks mild.',
  ],
};

export const POET: Record<Poet, {
  pron: 'her' | 'his';
  who: 'woman' | 'man';
  back: string;
  key: readonly [string, string];
  keyAll: readonly [string, string];
  colophon: string;
  colophonAll: string;
  /** What the door says the poet did, on a poem page with or without the paper beside it. */
  tie: (paper: Paper | null) => string;
}> = {
  dickinson: {
    pron: 'her',
    who: 'woman',
    back: 'All her poems',
    key: ['The poem is hers. Whatever is ', ' or in italics is ours.'],
    keyAll: ['The poems are hers. Whatever is ', ' or in italics is ours.'],
    colophon: 'Her poem and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers.',
    colophonAll: 'Her poems and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers.',
    tie: () => 'the woman who wrote this poem',
  },
  blake: {
    pron: 'his',
    who: 'man',
    back: 'All his poems',
    key: ['The poem is his. Whatever is ', ' or in italics is ours.'],
    keyAll: ['The poems are his. Whatever is ', ' or in italics is ours.'],
    colophon: 'His poem and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his.',
    colophonAll: 'His poems and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his.',
    // "this plate" only where the plate's head opens the page, so the plate is seen before the door.
    tie: (paper) => (paper?.kind === 'plate' && paper.head ? 'the man who etched this plate' : 'the man who wrote this poem'),
  },
};

/** The overviews: the first screen and the foot. */
export const OVERVIEW: Record<Poet, {
  by: string;
  lede: (count: string) => string;
  trio: Array<{ pic: Pic; label: string }>;
  /** The poem set whole at the top, beside its paper. */
  first: string;
  above: (paper: boolean) => string;
  tie: string;
  printHead?: string;
  print?: string[];
  title?: (Pic & { caption: string; credit: string }) | undefined;
}> = {
  dickinson: {
    by: '1830 to 1886, Amherst, Massachusetts',
    lede: (count) => `${count} poems, set from her own handwritten sheets, with her dashes kept.`,
    trio: [
      ...(SHOW_DICKINSON_PORTRAIT ? [{ pic: { src: `${D}/portrait-1847-480.webp`, width: 480, height: 590, alt: 'Emily Dickinson as a girl of about sixteen, seated, a book on the table beside her. A daguerreotype.' }, label: 'Her face, about 1847' }] : []),
      ...(SHOW_SUCCESS_SHEET ? [{ pic: { src: `${D}/success-sheet-240.webp`, width: 240, height: 383, alt: 'A sheet in Emily Dickinson’s handwriting: “Success is counted sweetest”, the words wide apart, with dashes between them.', paper: true }, label: 'Her hand' }] : []),
      ...(SHOW_POEMS_1890 ? [{ pic: { src: `${D}/poems-1890-title-300.webp`, width: 300, height: 433, alt: 'The title page of Poems by Emily Dickinson, edited by two of her friends, Mabel Loomis Todd and T. W. Higginson. Boston, Roberts Brothers, 1890.', paper: true }, label: 'Poems, Boston 1890' }] : []),
    ],
    first: 'dying',
    above: (paper) => (paper ? 'stands at the top of this page, beside her sheet.' : 'stands at the top of this page.'),
    tie: 'the woman who wrote these poems',
    printHead: 'How they reached print',
    print: [
      'She wrote her poems out by hand. The poems here follow her own sheets, with her dashes and capital letters. In print they were smoothed after her death: the book of 1890 gave some of them titles and set commas for her dashes.',
      ...(SHOW_POEMS_1890 ? ['Its title page names the editors as two of her friends, Mabel Loomis Todd and T. W. Higginson.'] : []),
    ],
    title: SHOW_POEMS_1890
      ? { src: `${D}/poems-1890-title-760.webp`, smaller: [{ src: `${D}/poems-1890-title-300.webp`, width: 300 }], width: 760, height: 1096, alt: 'The title page of Poems by Emily Dickinson, edited by two of her friends, Mabel Loomis Todd and T. W. Higginson. Boston, Roberts Brothers, 1890.', paper: true, caption: 'The title page of Poems, Boston, Roberts Brothers, 1890. The line in black letter reads “Edited by two of her Friends”.', credit: 'Via Wikimedia Commons, public domain.' }
      : undefined,
  },
  blake: {
    by: '1757 to 1827, London',
    lede: (count) => `${count} poems from his Songs of Innocence and of Experience.`,
    trio: [
      ...(SHOW_BLAKE_PORTRAIT ? [{ pic: { src: `${B}/portrait-jeens-1880-480.webp`, width: 480, height: 521, alt: 'William Blake as an old man, head and shoulders, turned to the left, in a dark coat. An engraving.', paper: true }, label: 'His face, 1827' }] : []),
      ...(SHOW_BLAKE_TITLE_PLATE ? [{ pic: { src: `${B}/songs-copy-l/title-360.webp`, smaller: [{ src: `${B}/songs-copy-l/title-240.webp`, width: 240 }], width: 360, height: 560, alt: 'Hand-coloured title page with lettering among flames: SONGS Of INNOCENCE and Of EXPERIENCE, Shewing the Two Contrary States of the Human Soul.' }, label: 'His title page, etched and coloured by hand' }] : []),
    ],
    first: 'tyger',
    above: (paper) => (paper ? 'stands at the top of this page, beside his plate.' : 'stands at the top of this page.'),
    tie: 'the man who wrote these poems',
    printHead: 'How he made them',
    print: ['Blake needed no printer. He put the words and the picture on one copper plate, printed it himself and coloured the prints by hand.'],
    title: SHOW_BLAKE_TITLE_PLATE
      ? { src: `${B}/songs-copy-l/title-520.webp`, smaller: [{ src: `${B}/songs-copy-l/title-240.webp`, width: 240 }, { src: `${B}/songs-copy-l/title-360.webp`, width: 360 }], width: 520, height: 809, alt: 'Hand-coloured title page with lettering among flames: SONGS Of INNOCENCE and Of EXPERIENCE, Shewing the Two Contrary States of the Human Soul.', caption: 'The title page of Songs of Innocence and of Experience, copy L, plate 2.', credit: 'Yale Center for British Art, via Wikimedia Commons, public domain.' }
      : undefined,
  },
};

export const WORDS = {
  inkLight: 'red',
  inkDark: 'gold',
  hide: 'Hide our notes',
  show: 'Show our notes',
  ourNote: 'Our note.',
  cite: 'Cite this page.',
  copy: 'Copy',
  print: 'Print one page',
  copied: 'Copied',
  copyFailed: 'Copy did not work here',
  next: 'Read next',
  before: 'The poem before',
  figures: 'Figures',
  ways: (name: string) => `More by ${name}`,
  /** The house's sentence, with the tie to what was just read set into it. */
  begins: (n: number, count: string, tie: string) => `So begins story ${n} of the life of ${tie}, told in ${count} short stories, written with AI from the sources and read by a synthetic voice.`,
  door: (n: number, minutes: string) => `story ${n}, ${minutes}`,
  listen: 'Listen',
  pause: 'Pause',
  voice: 'a synthetic voice',
  contents: (count: string) => `The ${count}, by first line`,
  lines: (n: number) => `${n} lines`,
  printed: (year: number, died: number) => (year <= died ? `first printed ${year}, while she lived` : `first printed ${year}`),
  own: (title: string) => `${title}, on its own page`,
  returnLine: (pron: string, count: string) => `${pron === 'her' ? 'Her' : 'His'} life in ${count} short stories, written with AI from the sources and read by a synthetic voice.`,
  returnLink: 'To story 1, above',
  full: 'Open the sheet full size',
  page: (n: number) => `Page ${n}`,
  poemsToRead: 'Poems to read',
};

/** German labels for a German twin of these pages: the live site has none yet. */
export const WORDS_DE = {
  back: { her: 'Alle ihre Gedichte', his: 'Alle seine Gedichte' },
  asPlate: 'Wie auf der Platte',
};

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export { cap };

/** Typographic apostrophes and double quotes, as the sonnet pages and the hub set them. Nothing else is touched. */
export const typo = (t: string) => t.replace(/'/g, '’').replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”');

/** The srcset of a picture with smaller files, else none. */
export const srcsetOf = (p: Pic) => (p.smaller ? [...p.smaller.map((x) => `${x.src} ${x.width}w`), `${p.src} ${p.width}w`].join(', ') : undefined);
