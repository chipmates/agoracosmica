// Harriet Tubman's look: what is the figure's own on her page beside its colours (client/src/index.css) and its type
// (look.css): her pictures, each behind its rights switch, the key, the glosses and the marks, our reading, the
// door's tie, the credits, the colophon. Each sentence was read by a fact check before it went live; a new one needs
// the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source object. A picture shows only while its switch is true, and the page reads
   whole without it: its caption and its credit go with it. */
export const SHOW_COVER = true; // PDF p. 1 of the New York Public Library's copy: the cloth and the gold stamp
export const SHOW_FRONTISPIECE = true; // the Commons file of another copy, its holder not named, a United States tag only
export const SHOW_TITLE_PAGE = true; // PDF p. 9 of the library's copy
export const SHOW_PRINTED_PAGES = true; // PDF pp. 26, 31, 32, 33, 37: the running heads and lines of pages 14, 19, 20, 21, 25
export const SHOW_SUBSCRIBERS = true; // PDF p. 143 of the library's copy

const P = `${MEDIA_URL}/images/tubman`;
export const NYPL = 'The New York Public Library’s copy, via Wikimedia Commons, public domain.';

export type Img = { src: string; width: number; height: number };
const img = (name: string, width: number, height: number): Img => ({ src: `${P}/${name}`, width, height });

/** The passage that opens the page, under its running head, with its printed page beside it. */
export const FIRST = 'crossing';

/** The cloth cover across the phone, the stamp between the two pages from 1100 px. */
export const COVER = SHOW_COVER
  ? {
      small: img('cover-band-390.webp', 390, 171),
      mid: img('cover-band-780.webp', 780, 341),
      large: img('cover-band-1170.webp', 1170, 512),
      alt: 'Dark red book cloth with a gold stamp in an ornate frame, lettered: Harriet Tubman.',
      cap: 'Her name in gold on the cloth cover of the 1869 book.',
      capNarrow: SHOW_FRONTISPIECE
        ? 'The cover of 1869, her name in gold, and the frontispiece.'
        : 'Her name in gold on the cloth cover of the 1869 book.',
      credit: NYPL,
    }
  : null;

export const FRONTISPIECE = SHOW_FRONTISPIECE
  ? {
      small: img('frontispiece-300.webp', 300, 482),
      large: img('frontispiece-640.webp', 640, 1027),
      alt: 'A wood engraving of a woman standing in the open, seen full length. She wears a patterned head wrap, a long dark coat over a striped skirt and a satchel at her side, and holds a long rifle upright with both hands. Behind her stand tents and trees. Lettered below: HARRIET TUBMAN.',
      cap: 'The frontispiece of the 1869 book. Its introduction calls it a woodcut likeness of her in her costume as scout.',
      credit: 'From another copy, its holder not named in the file. Wikimedia Commons, public domain in the United States.',
    }
  : null;

export const TITLE_PAGE = SHOW_TITLE_PAGE
  ? {
      pic: img('title-1869.webp', 760, 1234),
      alt: 'A printed title page: SCENES in the life of HARRIET TUBMAN. By Sarah H. Bradford. Auburn: W. J. Moses, Printer. 1869.',
      cap: 'The title page. The book is about Harriet Tubman and by Sarah H. Bradford, printed by W. J. Moses in Auburn in 1869.',
      credit: `${NYPL} The scan of this copy shows no frontispiece.`,
    }
  : null;

type Printed = { head: Img; headAlt: string; lines: Img; alt: string; cap: string };
const headAlt = (p: number, t: string) => `The running head of printed page ${p}: ${t}`;
const printAlt = (p: number, t: string) => `The printed lines on page ${p} of the 1869 book: ${t}`;

/** Each 1869 line beside the page that prints it. A caption names the words that page sets in italics. */
export const PAGES: Record<number, Printed> | null = SHOW_PRINTED_PAGES
  ? {
      14: {
        head: img('print-p14-head.webp', 716, 45),
        headAlt: headAlt(14, '14, SOME SCENES IN THE'),
        lines: img('print-p14.webp', 716, 176),
        alt: printAlt(14, 'after the manner of her people. “An’ so,” said she, “I prayed all night long for master, till the first of March; an’ all the time he was bringing people to look at me, an’ trying to sell me. Den'),
        cap: 'Page 14 as printed in 1869, under its running head. The words before and after hers belong to the sentences around them.',
      },
      19: {
        head: img('print-p19-head.webp', 716, 49),
        headAlt: headAlt(19, 'LIFE OF HARRIET TUBMAN. 19'),
        lines: img('print-p19.webp', 716, 213),
        alt: printAlt(19, '“When I found I had crossed dat line,” she said, “I looked at my hands to see if I was de same pusson. There was such a glory ober ebery ting; de sun came like gold through the trees, and ober the fields, and I felt like I was in Heaben.”'),
        cap: 'Page 19 as printed in 1869, under its running head. It sets “line” in italics, marked in her words with a dotted line. The transcription we copy sets it upright.',
      },
      20: {
        head: img('print-p20-head.webp', 716, 40),
        headAlt: headAlt(20, '20, SOME SCENES IN THE'),
        lines: img('print-p20.webp', 716, 394),
        alt: printAlt(20, '“So it was with me,” she said. “I had crossed the line. I was free; but there was no one to welcome me to the land of freedom. I was a stranger in a strange land; and my home, after all, was down in Maryland; because my father, my mother, my brothers, and sisters, and friends were there. But I was free, and they should be free. I would make a home in the North and bring them there, God helping me. Oh, how I prayed then,” she'),
        cap: 'Page 20 as printed in 1869. It sets “free” and “they” in italics, each marked with a dotted line. The transcription we copy sets them upright.',
      },
      21: {
        head: img('print-p21-head.webp', 716, 44),
        headAlt: headAlt(21, 'LIFE OF HARRIET TUBMAN. 21'),
        lines: img('print-p21.webp', 716, 258),
        alt: printAlt(21, 'the Lord. She said, “I started with this idea in my head, ‘Dere’s two things I’ve got a right to, and dese are, Death or Liberty, one or tother I mean to have. No one will take me back alive; I shall fight for my liberty, and when de time has come for me to go, de Lord will let dem kill me.”'),
        cap: 'Page 21 as printed in 1869. It sets “two” and “right” in italics, each marked with a dotted line. The transcription we copy sets them upright.',
      },
      25: {
        head: img('print-p25-head.webp', 716, 38),
        headAlt: headAlt(25, 'LIFE OF HARRIET TUBMAN. 25'),
        lines: img('print-p25.webp', 716, 45),
        alt: printAlt(25, '“Go on or die;” and so she compelled them to'),
        cap: 'Page 25 as printed in 1869, one line of it. The sentence left out stands on the line above.',
      },
    }
  : null;

/** The last printed line of the page 21 passage, beside our reading. */
export const PAGE_21_LINE = SHOW_PRINTED_PAGES
  ? {
      pic: img('print-p21-last.webp', 716, 43),
      alt: 'One printed line of page 21 of the 1869 book: come for me to go, de Lord will let dem kill me.”',
      cap: 'The end of the passage on page 21 of the 1869 book.',
    }
  : null;

export const SUBSCRIBERS = SHOW_SUBSCRIBERS
  ? {
      pic: img('subscribers.webp', 716, 627),
      alt: 'The head of a printed list: LIST OF SUBSCRIBERS to the PUBLISHING FUND. The first rows: Gerrit Smith, Peterboro, N. Y., 25 dollars. Wendell Phillips, Boston, Mass., 25 dollars. Then J. S. Seymour, D. M. Osborne, Chas. P. Wood, Wm. H. Seward, Jr., J. N. Knapp and Rufus Sargent of Auburn, N. Y., and H. Ivison of New York, 25 dollars each, and Timothy L. Barker of San Francisco, Cal., 20 dollars.',
      cap: 'The list of subscribers to the publishing fund, at the end of the book. It begins with Gerrit Smith and Wendell Phillips, at 25 dollars each.',
    }
  : null;

/** The key names the inks, which change with the device's setting; `said` is Bradford's own words on page 14. */
export const KEY = {
  light: (said: string) =>
    `The black letters are what Sarah Bradford printed. The large ones are Harriet Tubman’s words as Bradford set them down, the small ones among them, like “${said}”, are Bradford’s own. The red is ours: the heads, the story button and every word in italics.`,
  dark: (said: string) =>
    `The pale letters are what Sarah Bradford printed. The large ones are Harriet Tubman’s words as Bradford set them down, the small ones among them, like “${said}”, are Bradford’s own. The gold is ours: the heads, the story button and every word in italics.`,
};
export const NOTES = { hide: 'Hide our notes', show: 'Show our notes' };

/** Bradford's spellings read in plain words; each headword must stand in its line (the page checks it). */
export const GLOSS_LEAD = 'Bradford’s spelling:';
export const GLOSS: Record<string, [string, string][]> = {
  prayed: [["an'", 'and']],
  'looked-at-my-hands': [['dat', 'that'], ['pusson', 'person'], ['ober ebery ting', 'over every thing'], ['Heaben', 'heaven']],
  'liberty-1869': [["Dere's", 'there is'], ['dese', 'these'], ['tother', 'the other'], ['dem', 'them']],
  'liberty-later': [['dis', 'this'], ['de oder', 'the other'], ['dem', 'them']],
  'stranger-later': [['wid', 'with'], ['dere', 'there'], ['brudders', 'brothers'], ['dey', 'they']],
  'six-troubles': [['wid', 'with']],
  'never-lost-a-passenger': [['ob', 'of'], ["mos'", 'most'], ['nebber', 'never'], ["los'", 'lost']],
};
/** Words the 1869 page sets in italics and the transcription sets upright (read on the scan); the first place of each. */
export const ITALIC_IN_1869: Record<string, string[]> = {
  'looked-at-my-hands': ['line'],
  'stranger-1869': ['free', 'they'],
  'liberty-1869': ['two', 'right'],
};
export const CHANGED = (n: number, of: number) =>
  `The line under the later version marks where her words part from the 1869 wording, read in order: ${n} of her ${of} words.`;
export const JUMP_LABEL = 'On this page:';

export const READING = {
  head: 'Our reading',
  text: [
    'No line on this page was written down by Harriet Tubman. Sarah H. Bradford wrote down the lines above in two books, and the spelling is Bradford’s. Four of the passages above stand in both books, in different words. Two of them stand here side by side.',
    'In 1869 the passage on liberty or death ends “de Lord will let dem kill me”. The later book has “de Lord would let dem take me”. In 1869 she says “So it was with me” and “I had crossed the line”. In the later book the same passage reads “So it was wid me” and “I had crossed de line”. Both wordings are Bradford’s. The line about never losing a passenger stands in the later book only.',
  ],
  /** Each quotation in the reading, with the line it is read from. */
  quotes: [
    ['liberty-1869', 'de Lord will let dem kill me'],
    ['liberty-later', 'de Lord would let dem take me'],
    ['stranger-1869', 'So it was with me'],
    ['stranger-1869', 'I had crossed the line'],
    ['stranger-later', 'So it was wid me'],
    ['stranger-later', 'I had crossed de line'],
  ] as [string, string][],
};

/** The door's tie rests on story 1's place, year and age in the story queue; the page stops if they change. */
export const DOOR = {
  tie: 'Before she crossed that line she was a girl in Dorchester County, Maryland. Story 1 begins there, in the mid-1830s, when she is about thirteen.',
  rests: { place: 'Dorchester County, Maryland', year: 'mid-1830s', age: '~13' },
  storyLabel: (n: number) => `Story ${n} begins:`,
};

const listed = (items: string[]) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
const fromCopy = [
  SHOW_COVER && 'the cover',
  SHOW_TITLE_PAGE && 'the title page',
  SHOW_PRINTED_PAGES && 'the printed lines',
  SHOW_SUBSCRIBERS && 'the list of subscribers',
].filter((x): x is string => !!x);
const fromCopyText = listed(fromCopy);
export const PICTURES = {
  head: 'Pictures',
  text: [
    ...(fromCopy.length
      ? [`${fromCopyText[0].toUpperCase()}${fromCopyText.slice(1)}: Sarah H. Bradford, Scenes in the Life of Harriet Tubman, Auburn 1869, the New York Public Library’s copy, via Wikimedia Commons, public domain.`]
      : []),
    ...(SHOW_FRONTISPIECE
      ? ['The frontispiece: a scan of another copy of the same book, its holder not named in the file, via Wikimedia Commons, public domain in the United States.']
      : []),
  ],
};

export const COLOPHON = {
  head: 'Colophon',
  text: [
    'Harriet Tubman’s words and Bradford’s, the title and the heads are set in Old Standard, drawn by Alexey Kryukov after the modern faces of books printed in the late 19th and early 20th century, so kin to the type of the 1869 book and younger than it.',
    ...(SHOW_TITLE_PAGE ? ['The open and the condensed capitals of its title page have no kin here and stand only in the picture.'] : []),
    'Our notes are set in Literata. Both faces are under the SIL Open Font License.',
    'The heads over her lines are set like the running heads of the 1869 book, in spaced capitals, and the number beside a head is the page of that book, on the side where the book prints it.',
    'By day the ground is the paper of the blank page that faces the title page in the library’s copy, as the scan shows it at its shaded inner edge, by the fold. The black is the ink of the frontispiece and the red is the cloth of the cover. At night the ground is that cloth in the shadow of the stamp, the letters take the paper of the title page, and our notes take the gold of the stamp, lifted until small letters read.',
    'The pictures of paper are cropped and resized only, and dimmed at night. The straight quotation marks and apostrophes of the transcription are set as typographic ones.',
  ].join(' '),
};
