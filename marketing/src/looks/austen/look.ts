// Jane Austen's look: what is the figure's own on her pages beside its colours (client/src/index.css) and its type
// (look.css): her pictures, each behind its rights switch, the key, our reading, the glosses, the door's tie, the
// colophon. Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source object. A picture and every cut of it show only while its switch is true,
   and the page reads whole without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_TITLE_LEAF = true; // Wikimedia Commons, public domain, the Lilly Library's copy
export const SHOW_FIRST_PAGE = true; // Wikimedia Commons, public domain, the Uttarpara Jaykrishna Public Library's copy
export const SHOW_LETTER = true; // Wikimedia Commons, CC0 by its photographer
// Off until a person has read the holder's own record: a sale photograph that names no licence of its own.
export const SHOW_WATSONS = false;
/* The 1-bit scan of the first printing shows its black alone, in the page's ink. False: the plain cut on its white. */
export const FIRST_PAGE_INK_ONLY = true;

const P = `${MEDIA_URL}/images/austen`;
const LILLY = 'The Lilly Library’s copy, Indiana University, via Wikimedia Commons, public domain. On Commons a signature was removed from this picture.';
const MORGAN = 'Morgan Library & Museum, New York. Photograph: Daderot, CC0, via Wikimedia Commons.';

type Pic = { src: string; width: number; height: number };

/** The title page of volume I, 1813: the line that stands where a name would as the opening band below 1100 px,
    the whole leaf in the left column from 1100 px and at the note on the text below that. Its two rules, printed in
    the look's rule ink for the day and the night, divide the page. */
export const TITLE_LEAF = SHOW_TITLE_LEAF
  ? {
      band: { src: `${P}/title-band.webp`, width: 780, height: 264 },
      bandWide: { src: `${P}/title-band-wide.webp`, width: 1400, height: 325 },
      whole: { src: `${P}/title-leaf.webp`, width: 760, height: 1228 },
      imprint: { src: `${P}/title-imprint.webp`, width: 760, height: 453 },
      imprintAlt: 'The foot of the same title page. Printed: Vol. I. Under a double rule: London, in black letter, then: printed for T. Egerton, Military Library, Whitehall. 1813.',
      imprintCap: 'The foot of the title page: London, printed for T. Egerton, 1813.',
      openAlt: 'A printed title page on worn paper. In capitals: Pride and Prejudice: a novel. In three volumes. By the author of “Sense and Sensibility.” Vol. I. London: printed for T. Egerton, Military Library, Whitehall. 1813. A narrow screen shows only the strip between two short rules that reads: By the author of “Sense and Sensibility.”',
      alt: 'A printed title page on worn paper. In capitals: Pride and Prejudice: a novel. In three volumes. By the author of “Sense and Sensibility.” Vol. I. London: printed for T. Egerton, Military Library, Whitehall. 1813.',
      bandCap: 'The title page of 1813 names no author.',
      more: 'The whole leaf',
      cap: 'The title page of volume I, London 1813. It names no author, only the author of Sense and Sensibility.',
      credit: LILLY,
      swelled: {
        day: { src: `${P}/rule-swelled-day.webp`, width: 302, height: 30 } as Pic,
        night: { src: `${P}/rule-swelled-night.webp`, width: 302, height: 30 } as Pic,
      },
      double: {
        day: { src: `${P}/rule-double-day.webp`, width: 420, height: 40 } as Pic,
        night: { src: `${P}/rule-double-night.webp`, width: 420, height: 40 } as Pic,
      },
    }
  : null;

/** One of the two rules of the 1813 title page as markup, in the rule ink for the day and the night; nothing while
    the title leaf's switch is off. */
export const ruleHtml = (kind: 'swelled' | 'double', eager = false) => {
  if (!TITLE_LEAF) return '';
  const r = TITLE_LEAF[kind];
  return `<span class="ja-rule ja-rule--${kind}" aria-hidden="true"><picture><source media="(prefers-color-scheme: dark)" srcset="${r.night.src}" width="${r.night.width}" height="${r.night.height}"><img src="${r.day.src}" width="${r.day.width}" height="${r.day.height}" alt=""${eager ? '' : ' loading="lazy"'}></picture></span>`;
};

/** Chapter I, page 1, 1813: the first sentence as first printed, beside the first passage. */
export const FIRST_PAGE = SHOW_FIRST_PAGE
  ? {
      src: FIRST_PAGE_INK_ONLY ? `${P}/first-page-1813.webp` : `${P}/first-page-1813-scan.webp`,
      night: FIRST_PAGE_INK_ONLY ? `${P}/first-page-1813-night.webp` : null,
      width: 720,
      height: 312,
      beside: 'it-is-a-truth-universally-acknowledged',
      alt: 'A cut from a printed page with ink blots. Printed: Chapter I. It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
      cap: 'The same sentence as first printed, on the first page of Chapter I in volume I, London 1813. The first edition sets a comma after “fortune” that the 1894 text does not. In this copy a blot crosses the word.',
      credit: 'The Uttarpara Jaykrishna Public Library’s copy, digitized by the Digital Library of India, via Wikimedia Commons, public domain.',
      scan: FIRST_PAGE_INK_ONLY
        ? {
            light: 'A black and white scan. Its black is shown in this page’s ink, without the white.',
            dark: 'A black and white scan. Its black is shown in this page’s light ink, without the white.',
          }
        : { light: 'A black and white scan.', dark: 'A black and white scan.' },
    }
  : null;

/** An object beside the passage it answers: in the column after that passage below 1100 px, in the left column
    beside it from 1100 px, its top or its foot level with the passage (`align`). `narrowOnly` and `wideOnly` cuts
    show at one width only. */
export type Beside = {
  id: string;
  beside: string;
  align: 'start' | 'end';
  figures: {
    pic: Pic;
    wide?: Pic;
    alt: string;
    cap: string;
    ink?: { light: string; dark: string };
    credit: string;
    creditWideOnly?: boolean;
    narrowOnly?: boolean;
  }[];
};

/** Her hand at work: a page of The Watsons, beside Mr. Darcy at the assembly. */
export const WATSONS: Beside | null = SHOW_WATSONS
  ? {
      id: 'watsons',
      beside: 'she-is-tolerable-but-not-handsome',
      align: 'start',
      figures: [
        {
          pic: { src: `${P}/watsons-page-narrow.webp`, width: 780, height: 452 },
          wide: { src: `${P}/watsons-page-whole.webp`, width: 760, height: 1191 },
          alt: 'A manuscript page in a small upright hand, numbered 2. It begins: Lord Osborne was a very fine young man, but there was an air of Coldness, of Carelessness, even of Awkwardness about him, which seemed to speak him out of his Element in a Ball room. Several words are struck out and others are written above the line.',
          cap: 'Her own hand, in The Watsons, a novel she left unfinished. The page begins with Lord Osborne at a ball, who has “an air of Coldness, of Carelessness, even of Awkwardness about him”. No manuscript of Pride and Prejudice is known to survive.',
          credit: 'Photograph: Sotheby’s, via Wikimedia Commons, public domain. The holder is not named there.',
        },
      ],
    }
  : null;

/** Her letter of 12 and 13 May 1801: the whole sheet beside Elizabeth after Mr. Darcy's letter (with the head of its
    first page under it on a phone), and its first page beside Volume III from 1100 px. The caption names the second
    ink, so that sentence has a light and a dark form. */
const LETTER_SHEET_ALT = 'An opened letter sheet under glass, written over in a small close hand. On the left its address panel: Miss Austen, Mrs Lloyd’s, Hurstbourn Tarrant, Andover, a stamp that reads Bath, and May 12th 1801 written beside it. A round red wax seal. On the right the letter begins: Paragon Tuesday May 12th. My dear Cassandra.';
const LETTER_PAGE_ALT = 'A handwritten page in brown ink, small and close. It is headed: Paragon Tuesday May 12th. It begins: My dear Cassandra, My Mother has heard from Mary and I have heard from Frank. Three lines are written upside down across its head.';
export const LETTER: Beside | null = SHOW_LETTER
  ? {
      id: 'letter',
      beside: 'till-this-moment-i-never-knew',
      align: 'end',
      figures: [
        {
          pic: { src: `${P}/letter-1801-sheet.webp`, width: 760, height: 460 },
          alt: LETTER_SHEET_ALT,
          cap: 'The book named no author. This is the author’s hand: a letter to her sister Cassandra, written in Bath on 12 and 13 May 1801, open in its case.',
          ink: { light: 'The red of this page is the red of its seal.', dark: 'The rose of this page is its seal in the light.' },
          credit: MORGAN,
          creditWideOnly: true,
        },
        {
          pic: { src: `${P}/letter-1801-head.webp`, width: 780, height: 373 },
          alt: LETTER_PAGE_ALT,
          cap: 'The head of its first page. Three lines are written upside down across it.',
          credit: MORGAN,
          narrowOnly: true,
        },
      ],
    }
  : null;

/** The letter's first page, the left column of Volume III from 1100 px. */
export const LETTER_PAGE = SHOW_LETTER
  ? {
      pic: { src: `${P}/letter-1801-page.webp`, width: 760, height: 955 } as Pic,
      alt: LETTER_PAGE_ALT,
      cap: 'The first page of the same letter. Three lines are written upside down across its head.',
      credit: MORGAN,
    }
  : null;

/** The key: whose words are whose. One sentence for each mode, as the second ink is named in it. */
export const KEY = {
  hers: 'Her words stand upright.',
  ours: {
    light: 'Whatever is red and in italics is ours, or quoted in our notes.',
    dark: 'Whatever is rose and in italics is ours, or quoted in our notes.',
  },
  hide: 'Hide our notes',
  show: 'Show our notes',
};

/** Our reading, after the passages of Chapter I. */
export const READING = {
  title: 'Our reading',
  sentences: [
    'The first sentence sounds like a law.',
    'The novel’s next sentence says where that law is kept: in the minds of the neighbouring families, who count such a man as the property of one of their daughters.',
    'Chapter I then shows one of those families.',
    'Mrs. Bennet has heard that a rich young man has taken a house nearby and wants him for one of her five daughters.',
    'Mr. Bennet teases her and will not promise to visit him.',
    'So the sentence is not about what a rich man wants.',
    'It is about what his neighbours want from him.',
    'The narrator says it with a straight face, and that dry voice carries the whole novel.',
  ],
};

/** Old words, explained where they first stand. A row shows only with a meaning read in a dictionary of her time;
    the page reads whole without them. */
export const GLOSSES: { word: string; passage: string; meaning: string | null; source: string | null }[] = [
  { word: 'humour', passage: 'she-is-tolerable-but-not-handsome', meaning: null, source: null },
  { word: 'mortified', passage: 'i-could-easily-forgive-his-pride', meaning: null, source: null },
  { word: 'incivility', passage: 'is-not-general-incivility-the-very', meaning: null, source: null },
  { word: 'candour', passage: 'till-this-moment-i-never-knew', meaning: null, source: null },
  { word: 'prepossession', passage: 'till-this-moment-i-never-knew', meaning: null, source: null },
  {
    word: 'pin-money',
    passage: 'how-rich-and-how-great-you',
    meaning: 'money settled on a wife for her own spending. Grose’s Dictionary of the Vulgar Tongue of 1811: “An allowance settled on a married woman for her pocket expences.”',
    source: 'Francis Grose, The 1811 Dictionary of the Vulgar Tongue',
  },
];

/** The door after the passages of Chapter I: its tie to what was just read, and the line back at the page's end. */
export const DOOR = {
  tie: 'Chapter I lets us listen to a husband and a wife. Story 1 begins with the author at fourteen, in a drawing room, watching and listening:',
  again: 'The twelve stories of her life start after Chapter I.',
};

export const COLOPHON = {
  pride:
    'The title, the heads and her words are set in Old Standard, drawn by Alexey Kryukov after the modern faces of books printed in the late 19th and early 20th century, so kin to the type of the 1813 title page and younger than it. Our words are set in Literata, in italics. Both are under the SIL Open Font License. The chapter heads follow the first printing, capitals with a full point as on its first page, and the volume heads are ours in the same manner. The first letter of the first sentence stands taller than its line, as on that page. The short rules are cut from the title page of 1813 and printed in this page’s ink, and so is the black of the first printing’s scan. The grey ground follows one of the greys made for the Rijksmuseum’s walls. The black of her words is measured on the print of that title page, and the red of ours on the seal of her letter of 1801. At night the ground is the ink of that letter, her words take the paper of the title leaf and ours the seal where the light falls. The photographs of paper are dimmed at night and are otherwise as their sources show them.',
};
