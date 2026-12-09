// Emily Dickinson's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the words the look itself says. Each sentence was read
// by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Pic } from '../../components/poem-page/paper';

/* The rights switches: one per picture whose use rests on a rights read. Each shows only while its switch is true,
   and the page reads whole without it (its caption, credit and the words that point at it go with it). */
export const SHOW_FLY_BUZZ_SHEET = true; // Amherst College: the sheet and the cut of its top
export const SHOW_DICKINSON_PORTRAIT = true; // Amherst College: the daguerreotype
export const SHOW_POEMS_1890 = true; // Poems, Boston 1890 (Commons, public domain): pages 9, 106, 138, 139, the title page
/** The cover of Poems, Boston 1890: only the Internet Archive scan of the University of California's copy (item
 *  poemssucc00dickrich), the copy the pages above come from. Its three cuts: the band of lettering, the whole cover,
 *  the flowers. No other file of this cover is used. */
export const SHOW_POEMS_1890_COVER = true;
export const SHOW_ALABASTER_SHEET = true; // Boston Public Library, Ms. Am. 1093, 2
export const SHOW_SUCCESS_SHEET = true; // Boston Public Library, Ms. Am. 1093, 10
export const SHOW_BIRD_SHEET = false; // Amherst College, Amherst Manuscript #96: off until a person reads the item's terms
export const SHOW_BRAIN_SHEET = true; // Amherst College, fascicle 84, sheet 84-6: the sheet, and the pen stroke cut from its foot
export const SHOW_FRIGATE_SHEET = false; // Amherst College, Amherst Manuscript #462: off until a person reads the item's terms
/** Her sheets at the Houghton Library: out until the notice to the library is settled. True puts each poem's live
 *  leaf where a poem has no other paper, with the library's citation, and the overview shows them too. */
export const SHOW_HOUGHTON_SHEETS = false;

const D = `${MEDIA_URL}/images/dickinson`;

/** The portrait under her paper. */
export const FACE: (Pic & { caption: string; credit: string }) | null = SHOW_DICKINSON_PORTRAIT
    ? { src: `${D}/portrait-1847-480.webp`, width: 480, height: 590, alt: 'Emily Dickinson as a girl of about sixteen, seated, a book on the table beside her. A daguerreotype.', caption: 'Emily Dickinson, daguerreotype, about 1847.', credit: 'Amherst College Archives & Special Collections.' }
    : null;

/** The second ink, as the page's words name it by mode. */
export const INK = { light: 'blue-grey', dark: 'gold' };

/** The cover of the book of 1890, each cut once: the band opens a phone page and the overview, the whole cover hangs
 *  on the wall of a wide poem page, the flowers stand in the book's part of a phone page. */
export const COVER = SHOW_POEMS_1890_COVER
  ? {
      band: {
        src: `${D}/poems-1890-cover-ia-band-1170.webp`,
        smaller: [{ src: `${D}/poems-1890-cover-ia-band-780.webp`, width: 780 }],
        width: 1170,
        height: 340,
        alt: 'The top of the cover of Poems, Boston 1890: grey cloth, a wavy gold line along a strip of darker cloth at the left, and the words POEMS and Emily Dickinson in gold lettering.',
      } as Pic,
      bandCaption: 'The cover of Poems, Boston 1890, the first book of her poems.',
      whole: {
        src: `${D}/poems-1890-cover-ia-whole-600.webp`,
        smaller: [{ src: `${D}/poems-1890-cover-ia-whole-300.webp`, width: 300 }],
        width: 600,
        height: 920,
        alt: 'The whole front cover of Poems, Boston 1890: grey cloth with POEMS and Emily Dickinson in gold lettering, a clump of nodding flowers stamped in silver below, and a strip of darker cloth behind a wavy gold line at the left.',
      } as Pic,
      wholeCaption: 'The cover of Poems, Boston 1890. The flowers stamped in silver are Indian pipes, after a painting by Mabel Loomis Todd.',
      wholeCredit: 'The University of California’s copy as the Internet Archive scanned it. Via Wikimedia Commons, public domain.',
      flowers: {
        src: `${D}/poems-1890-cover-ia-flowers-480.webp`,
        smaller: [{ src: `${D}/poems-1890-cover-ia-flowers-240.webp`, width: 240 }],
        width: 480,
        height: 647,
        alt: 'Flowers stamped in silver on the grey cloth of the same cover: nodding blooms on tall stems, with a few blades of grass at their foot.',
      } as Pic,
      flowersCaption: 'Lower on the same cover: Indian pipes stamped in silver, after a painting by Mabel Loomis Todd. Our notes take their blue-grey, a shade darker, by day and the gold of the lettering by night.',
      /** The credit in the sources of every page that shows a cut of the cover. */
      source: 'The cover: Poems by Emily Dickinson, Roberts Brothers, Boston 1890, the University of California’s copy as the Internet Archive scanned it. Via Wikimedia Commons, public domain.',
    }
  : null;

/** The title the book of 1890 gave "Because I could not stop for Death", cut from its page 138. */
export const CHARIOT_TITLE = SHOW_POEMS_1890
  ? {
      pic: { src: `${D}/poems-1890-p138-title-280.webp`, width: 280, height: 44, alt: 'A cut from a printed page: THE CHARIOT.' } as Pic,
      caption: 'The book of 1890: its cover, and the title it gave this poem.',
    }
  : null;

/** Her pen stroke, cut with its paper from the foot of her sheet of "The Brain is wider than the Sky". It closes the
 *  leaf of every poem page. `from` is that poem's key: its own page says "this poem", the others link to it. */
export const STROKE = SHOW_BRAIN_SHEET
  ? {
      pic: { src: `${D}/brain-sky-stroke-828.webp`, width: 828, height: 66, alt: 'A long pen stroke in brown ink, drawn by Emily Dickinson under a poem.' } as Pic,
      from: 'brain',
      /** After the key line, by day and by night: before the link, the link's words, after it. */
      keyDay: ['The sheet has the white of her paper and ends with her own pen stroke, both taken from ', 'another of her sheets', '.'] as const,
      keyNight: ['The pen stroke under the poem is her own, cut with its paper from the foot of ', 'another of her sheets', '.'] as const,
      keyDayOwn: 'The sheet has the white of her paper and ends with her own pen stroke, both taken from her sheet of this poem.',
      keyNightOwn: 'The pen stroke under the poem is her own, cut with its paper from the foot of her sheet of this poem.',
      credit: 'The pen stroke: from her sheet of “The Brain is wider than the Sky”. Amherst College Archives & Special Collections, Amherst Manuscript #fascicle 84, 84-6.',
    }
  : null;

/** Her hand on a page whose own sheet is not shown: the sheet of this poem, with its own credit from the poem's paper. */
export const HAND = {
  ref: 'dickinson:alabaster',
  caption: 'Her hand, on another poem. The words stand far apart, with dashes between some of them and at the end of many lines.',
  /** Only where the data module names the Houghton Library as the holder of the page's own sheet. */
  houghton: 'Her own sheet of the poem on this page is kept at the Houghton Library, Harvard, and is not shown here.',
};

/** The words of the leaf and of the control for a reading that does not exist yet. The control is no button. */
export const LEAF = {
  label: 'Set from her manuscript',
  listen: 'Listen',
  listenToCome: 'a synthetic voice, to come',
};

/** The shape of a poem, seen on its sheet: the syllables of each line as counted for the lines shown, one note at
 *  the end of the first stanza, and one note on her dashes at the end of stanza `dashAfter` (beside line `dashAt`
 *  where the sheet has a margin). The number of dashes and of lines is counted from the data at build time. */
export const SHAPE: Record<string, { syllables: number[]; word: string; gloss: string; dashAfter: number; dashAt: number; dashWord: string; dashGloss: (dashes: string, lines: string) => string }> = {
  chariot: {
    syllables: [8, 6, 8, 6, 8, 6, 8, 6, 8, 6, 8, 6, 8, 6, 8, 6, 8, 6, 8, 6],
    word: '8, 6, 8, 6',
    gloss: 'syllables to the line, as in a hymn. Each stanza shown here keeps it.',
    dashAfter: 8,
    dashAt: 5,
    dashWord: '–',
    dashGloss: (dashes, lines) => `her dash. ${dashes} stand in these ${lines} lines, and the book of 1890 printed none of them.`,
  },
};

const COLOURS = 'The type of 1890 stands here only in the book’s own pages. The colours come from the cover of that book, made lighter or darker where reading needs it: its light cloth by day and its dark cloth by night, the blue-grey of its silver flowers for our notes by day and the gold of its lettering by night. The white of the sheet is measured from the paper of one of her own sheets.';

/** The colophon on a poem page and on the overview. */
export const COLOPHON = {
  one: `Her poem and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers. ${COLOURS}`,
  all: `Her poems and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers. ${COLOURS}`,
};
