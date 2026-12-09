// The /poems/ hub's own words and pictures. Verse, titles, counts, holders and source notes come from the poem
// data modules. What stands here is ours: the captions, the door's tied sentences and the foot, each read by a
// fact check before it went live.
import { MEDIA_URL } from '../../lib/urls';
import { QUARTO_MEDIA } from '../sonnets/leaves';

/* The rights switches: one per picture whose use rests on a rights read. Each shows only while its switch is true,
   and the page reads whole without it (its caption, credit and the words that point at it go with it). */
export const SHOW_BLAKE_TITLE_PLATE = true; // Songs of Innocence and of Experience, copy L, plate 2 (Yale)
export const SHOW_SICK_ROSE_PLATE = true; // copy L, plate 48 (Yale)
export const SHOW_TYGER_PLATE = true; // copy L, plate 36 (Yale): the plate and the cut of its top
export const SHOW_BLAKE_PORTRAIT = true; // C. H. Jeens after John Linnell, 1880
export const SHOW_FLY_BUZZ_SHEET = true; // Amherst College: the sheet and the cut of its top
export const SHOW_DICKINSON_PORTRAIT = true; // Amherst College: the daguerreotype

const BLAKE = `${MEDIA_URL}/images/blake`;
const DICKINSON = `${MEDIA_URL}/images/dickinson`;

export interface Picture {
  src: string;
  /** Smaller files for narrow slots, with their widths. */
  smaller?: Array<{ src: string; width: number }>;
  width: number;
  height: number;
  alt: string;
  /** A white sheet: shown a little dimmed on the dark wall. */
  paper?: boolean;
}

export type Poet = 'shakespeare' | 'blake' | 'dickinson';
export const POET_ORDER: Poet[] = ['shakespeare', 'blake', 'dickinson'];

/** Each poet's front page at the top, and how the poems reached paper. */
export const FRONT: Record<Poet, { picture: Picture | null; pron: 'his' | 'her'; who: 'man' | 'woman'; how: string; from: string; unit: string }> = {
  shakespeare: {
    picture: {
      src: `${QUARTO_MEDIA}/title-1609-880.webp`,
      smaller: [{ src: `${QUARTO_MEDIA}/title-1609-440.webp`, width: 440 }],
      width: 880,
      height: 1290,
      alt: 'Title page of a small printed book: SHAKE-SPEARES SONNETS. Neuer before Imprinted. At London, 1609.',
    },
    pron: 'his',
    who: 'man',
    how: 'set in type, London 1609',
    from: 'from the book of 1609',
    unit: 'sonnets',
  },
  blake: {
    picture: SHOW_BLAKE_TITLE_PLATE
      ? {
          src: `${BLAKE}/songs-copy-l/title-520.webp`,
          smaller: [{ src: `${BLAKE}/songs-copy-l/title-240.webp`, width: 240 }, { src: `${BLAKE}/songs-copy-l/title-360.webp`, width: 360 }],
          width: 520,
          height: 809,
          alt: 'Hand-coloured title page with lettering among flames: SONGS Of INNOCENCE and Of EXPERIENCE, Shewing the Two Contrary States of the Human Soul.',
        }
      : null,
    pron: 'his',
    who: 'man',
    how: 'etched and coloured by hand',
    from: 'from his plates',
    unit: 'poems',
  },
  dickinson: {
    picture: {
      src: `${DICKINSON}/success-sheet-760.webp`,
      smaller: [{ src: `${DICKINSON}/success-sheet-240.webp`, width: 240 }],
      width: 760,
      height: 1214,
      alt: 'A sheet of paper with a poem in Emily Dickinson’s handwriting in dark ink, beginning Success is counted sweetest.',
      paper: true,
    },
    pron: 'her',
    who: 'woman',
    how: 'written in her own hand',
    from: 'from her manuscripts',
    unit: 'poems',
  },
};

export interface Feature {
  /** The strip over the poem on a phone: the head of its real page. */
  strip?: Picture & { caption: string };
  /** The real page, whole (two pictures where the poem runs over a page turn). */
  pages: Picture[];
  /** The plate stands small beside the poem on a phone (a page with no strip of its own). */
  beside?: boolean;
  caption: string;
  /** The credit in the holder's own form where the holder asks for one; else the holder and shelfmark from the data. */
  credit?: string;
  /** What the door says the poet did, pointing at the page just seen. */
  tie: string;
  /** Where the poem was first set down, after the poet's dates. */
  when?: string;
}

const YALE = (plate: number) => `Songs of Innocence and of Experience, copy L, plate ${plate}. Yale Center for British Art, via Wikimedia Commons, public domain.`;
const BL = 'The British Library’s copy, via Wikimedia Commons, public domain.';
/** The door's words where the page it points at is not shown. */
export const TIE_PLAIN = 'wrote this poem';

/** The poems a section may open with: only those whose real page we have in hand. Keys are `<poet>:<key>`. */
export const FEATURES: Record<string, Feature> = {
  'blake:sickrose': SHOW_SICK_ROSE_PLATE
    ? {
        pages: [{
          src: `${BLAKE}/songs-copy-l/sick-rose-760.webp`,
          smaller: [{ src: `${BLAKE}/songs-copy-l/sick-rose-300.webp`, width: 300 }, { src: `${BLAKE}/songs-copy-l/sick-rose-440.webp`, width: 440 }],
          width: 760,
          height: 1168,
          alt: 'Blake’s plate of The Sick Rose: the poem lettered by hand inside a thorny stem that arches over it, a rose bent to the ground at the foot.',
        }],
        beside: true,
        caption: 'The poem as Blake made it: words and picture on one copper plate, printed, then coloured by hand. The thorns of the stem arch over the words, and the rose lies bent to the ground.',
        credit: YALE(48),
        tie: 'etched this plate',
      }
    : { pages: [], caption: '', tie: TIE_PLAIN },
  'blake:tyger': SHOW_TYGER_PLATE
    ? {
        strip: {
          src: `${BLAKE}/songs-copy-l/tyger-top-720.webp`,
          width: 720,
          height: 277,
          alt: 'The top of Blake’s plate: the title The Tyger and the first four lines in his own lettering.',
          caption: 'The title and the first lines as Blake lettered them on the plate',
        },
        pages: [{
          src: `${BLAKE}/songs-copy-l/tyger-760.webp`,
          width: 760,
          height: 1250,
          alt: 'Blake’s plate of The Tyger: six stanzas lettered by hand beside a bare tree, a striped tiger standing at the foot.',
        }],
        caption: 'The poem is full of fire and dread. The animal Blake drew at the foot of the plate looks mild.',
        credit: YALE(36),
        tie: 'drew this tiger',
      }
    : { pages: [], caption: '', tie: TIE_PLAIN },
  'dickinson:hope': {
    strip: {
      src: `${DICKINSON}/hope-top-720.webp`,
      width: 720,
      height: 244,
      alt: 'The first lines of the poem in Emily Dickinson’s handwriting on ruled paper.',
      caption: 'The first lines in her own hand',
      paper: true,
    },
    pages: [{
      src: `${DICKINSON}/hope-sheet-760.webp`,
      width: 760,
      height: 1170,
      alt: 'The whole page: the poem in Emily Dickinson’s handwriting, twelve lines, a long stroke of the pen under the last one.',
      paper: true,
    }],
    caption: 'The dashes and the capital letters are hers, and the text here keeps them. On her sheet the first line runs over, and a stroke of the pen closes the poem.',
    credit: 'Houghton Library, Harvard University, MS Am 1118.3 (46b).',
    tie: 'wrote out this sheet',
    when: 'from her manuscript',
  },
  'dickinson:dying': SHOW_FLY_BUZZ_SHEET
    ? {
        strip: {
          src: `${DICKINSON}/fly-buzz-top-720.webp`,
          width: 720,
          height: 278,
          alt: 'The first lines of the poem in Emily Dickinson’s handwriting.',
          caption: 'The first lines in her own hand',
          paper: true,
        },
        pages: [{
          src: `${DICKINSON}/fly-buzz-sheet-760.webp`,
          width: 760,
          height: 1248,
          alt: 'The whole page: the poem in Emily Dickinson’s handwriting, the lines running close to the right edge.',
          paper: true,
        }],
        caption: 'On the narrow sheet her long lines run over, with the dashes inside them. The dashes are part of the poem, so the text here keeps them.',
        credit: 'Amherst College Archives & Special Collections, Amherst Manuscript #fascicle 84.',
        tie: 'wrote out this sheet',
        when: 'from her manuscript',
      }
    : { pages: [], caption: '', tie: TIE_PLAIN, when: 'from her manuscript' },
  'shakespeare:s18': {
    strip: {
      src: `${QUARTO_MEDIA}/s18-top-720.webp`,
      width: 720,
      height: 105,
      alt: 'The number 18 and the first two lines of the sonnet as printed in 1609, with a large initial S.',
      caption: 'Sonnet 18 as first printed, London 1609',
    },
    pages: [{
      src: `${QUARTO_MEDIA}/s18-leaf-760.webp`,
      width: 760,
      height: 1151,
      alt: 'A page of the 1609 book with Sonnet 18 in the middle, between Sonnets 17 and 19.',
    }],
    caption: 'The page of 1609 that carries Sonnet 18, between Sonnets 17 and 19. The long s looks like an f with only the left half of its bar, and the old spellings stand as they were printed.',
    credit: BL,
    tie: 'wrote Sonnet 18',
    when: 'printed 1609',
  },
  'shakespeare:s29': {
    strip: {
      src: `${QUARTO_MEDIA}/s29-top-720.webp`,
      width: 720,
      height: 105,
      alt: 'The number 29 and the first two lines of the sonnet as printed in 1609, with a large initial W.',
      caption: 'Sonnet 29 as first printed, London 1609',
    },
    pages: [
      { src: `${QUARTO_MEDIA}/s29-leaf-a-760.webp`, width: 760, height: 335, alt: 'The foot of a page of the 1609 book, where Sonnet 29 begins.' },
      { src: `${QUARTO_MEDIA}/s29-leaf-b-760.webp`, width: 760, height: 499, alt: 'The head of the next page of the 1609 book, where Sonnet 29 ends.' },
    ],
    caption: 'In the book of 1609 the sonnet begins at the foot of one page and ends at the head of the next. The long s looks like an f with only the left half of its bar.',
    credit: BL,
    tie: 'wrote Sonnet 29',
    when: 'printed 1609',
  },
};

/** Where versions differ, the difference stands beside the row of the poem it concerns. */
export const ASIDES: Record<string, { section: string; picture: Picture; caption: string; credit: string }> = {
  'dickinson:chariot': {
    section: 'death',
    picture: {
      src: `${DICKINSON}/poems-1890-p138-760.webp`,
      width: 760,
      height: 588,
      alt: 'A printed page of 1890: the number XXVII, the title THE CHARIOT, and two stanzas beginning Because I could not stop for Death, set with commas and a semicolon.',
    },
    caption: 'The same poem as first printed, Boston 1890, four years after her death. The editors gave it a title and set commas where she wrote dashes.',
    credit: 'Poems by Emily Dickinson, Roberts Brothers, Boston 1890, page 138. Via Wikimedia Commons, public domain.',
  },
  'shakespeare:s116': {
    section: 'love',
    picture: {
      src: `${QUARTO_MEDIA}/s116-top-720.webp`,
      width: 720,
      height: 98,
      alt: 'The number 119 and the first two lines of Sonnet 116 as printed in 1609: Let me not to the marriage of true mindes.',
    },
    caption: 'Sonnet 116 in the book of 1609. The number printed over it is 119, a slip of the press.',
    credit: BL,
  },
};

/** The close: three faces, three ways to paper. */
export const CLOSE: Record<Poet, { face: (Picture & { caption: string }) | null; text: string }> = {
  shakespeare: {
    face: {
      src: `${QUARTO_MEDIA}/droeshout-1623-480.webp`,
      width: 480,
      height: 480,
      alt: 'Engraved portrait of William Shakespeare with a high forehead and a wide stiff collar.',
      caption: 'Martin Droeshout’s engraving of 1623, from the First Folio',
    },
    text: 'A London printer set his sonnets in metal type in 1609. The title page names the printer, the publisher and the shop where the book was sold, at Christ Church gate.',
  },
  blake: {
    face: SHOW_BLAKE_PORTRAIT
      ? {
          src: `${BLAKE}/portrait-jeens-1880-480.webp`,
          width: 480,
          height: 521,
          alt: 'Engraved portrait of William Blake in profile as an old man.',
          caption: 'engraved by C. H. Jeens after John Linnell’s miniature of 1827, printed 1880',
          paper: true,
        }
      : null,
    text: 'Blake needed no printer. He put the words and the picture on one copper plate, printed it himself and coloured the prints by hand.',
  },
  dickinson: {
    face: SHOW_DICKINSON_PORTRAIT
      ? {
          src: `${DICKINSON}/portrait-1847-480.webp`,
          width: 480,
          height: 590,
          alt: 'Photograph of Emily Dickinson as a young woman in a dark dress, seated beside a table.',
          caption: 'daguerreotype, about 1847',
        }
      : null,
    text: 'She wrote her poems out by hand. The poems here follow her own sheets, with her dashes and capital letters. In print they were smoothed after her death: the book of 1890 gave one of them a title and set commas for her dashes.',
  },
};

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const OURS = {
  lede: (count: string) => `${cap(count)} poems, and the three ways they reached paper.`,
  key: ['The poems are theirs. Whatever is ', ' or in italics is ours.'] as const,
  inks: (pron: 'his' | 'her') => [`The lines are ${pron === 'her' ? 'hers' : 'his'}. Whatever is `, ' or in italics is ours.'] as const,
  ownPage: (title: string) => `${title} on its own page`,
  begins: (who: string, tie: string, count: string) => `So begins story 1 of the life of the ${who} who ${tie}. ${cap(count)} short stories, written with AI from the sources and read by a synthetic voice.`,
  fold: (who: string, pron: string, tie: string, count: string) => `The ${who} who ${tie}: ${pron} life in ${count} short stories, written with AI from the sources and read by a synthetic voice.`,
  foldGo: 'Begin with story 1',
  more: (title: string) => `More ${title.charAt(0).toLowerCase()}${title.slice(1)}`,
  lines: (n: number) => `${n} lines`,
  threeHead: 'Three poets, three ways to paper',
  allPoems: (count: number, word: string) => (count === 8 ? 'The eight sonnets' : `All ${word} poems`),
  closeStory: (pron: string, count: string) => `${cap(pron)} life in ${count} short stories, written with AI from the sources and read by a synthetic voice: `,
  closeGo: 'begin with story 1',
  colophon: 'The headings are set in a revival of the Fell types, which Oxford bought from Holland about 1670, and on wide screens his sonnets are set in it too. Blake lettered his plates and Dickinson wrote by hand, so no type is claimed for them: their poems and all our notes are set in Literata, a reading face of today.',
  /** Dark mode only: which white sheets are dimmed. */
  dim: (blakeFace: boolean) =>
    `On the dark wall her sheets${blakeFace ? ' and the engraving of Blake are' : ' are'} shown a little dimmed. Nothing else about the pictures is changed.`,
  pictures: 'The pictures',
  texts: 'The texts',
  /** The credit of the three front pages; a page that is not shown is not named. */
  topCredit: (blakeTitle: boolean, success: string) =>
    blakeTitle
      ? `At the top: the title page of Shakespeare’s Sonnets, 1609 (the British Library’s copy), the title page of Blake’s Songs of Innocence and of Experience, copy L (Yale Center for British Art), both via Wikimedia Commons, public domain, and “Success is counted sweetest” in Dickinson’s hand (${success}).`
      : `At the top: the title page of Shakespeare’s Sonnets, 1609 (the British Library’s copy), via Wikimedia Commons, public domain, and “Success is counted sweetest” in Dickinson’s hand (${success}).`,
  faceCredit: (blakeFace: boolean, dickinsonFace: boolean) =>
    [
      blakeFace
        ? 'The portraits: Droeshout’s engraving from the First Folio of 1623 and C. H. Jeens’s engraving after John Linnell from Gilchrist’s Life of William Blake, 1880, both via Wikimedia Commons, public domain.'
        : `The portrait${dickinsonFace ? 's' : ''}: Droeshout’s engraving from the First Folio of 1623, via Wikimedia Commons, public domain.`,
      dickinsonFace ? 'The daguerreotype is at Amherst College Archives & Special Collections.' : '',
    ].filter(Boolean).join(' '),
  ways: 'Ways on from here',
  figures: 'All the figures',
};

/** A holder's name and shelfmark as the data module holds them. */
export const heldBy = (ms: { repo: string; cite: string }) => `${ms.repo.replace('&', 'and')}, ${ms.cite}`;

/** The srcset of a picture with smaller files, else none. */
export const srcsetOf = (p: Picture) => (p.smaller ? [...p.smaller.map((x) => `${x.src} ${x.width}w`), `${p.src} ${p.width}w`].join(', ') : undefined);

/** Typographic apostrophes and double quotes, as the sonnet pages set them. Nothing else is touched. */
export const typo = (t: string) => t.replace(/'/g, '’').replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”');
