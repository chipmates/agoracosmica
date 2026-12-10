// Rumi's look: the pictures of his poems page, each behind its rights switch, our lines at them, the glosses at the
// line, the reading, the key, the door's lines and the colophon (fact-checked, mends in).
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches. A picture shows only while its switch is true, and the page reads whole without it: its
   caption, its credit and the words that point at it go with it. All six Khalili pieces are cut from one file, so
   one switch holds them and their credit block together. */
export const SHOW_KHALILI = true; // CC BY-SA 3.0 IGO, Khalili Collections MSS 945 (cut from an sRGB conversion)
export const SHOW_KONYA = true; // CC BY-SA 3.0, photograph of the Mevlana Museum's copy (no. 51)

const P = `${MEDIA_URL}/images/rumi`;
const K_CREDIT = 'Khalili Collections, CC BY-SA 3.0 IGO, cropped.';


const KHALILI_ALL = {
  head: {
    src: `${P}/masnavi-1462-head-690.webp`, width: 690, height: 272,
    alt: 'A painted panel from a manuscript page: a line of large pale script on a deep blue ground with gold scrollwork and red and pink flowers, inside a frame of plaited gold. Its words are not read out here.',
    cap: 'From the opening pages of a Masnavi copied in Iran in 1462 or 1463.',
    credit: K_CREDIT,
  },
  page: {
    src: `${P}/masnavi-1462-page-900.webp`, width: 900, height: 1343,
    alt: 'A whole manuscript page on tan paper. A tall frame painted in blue and gold holds three panels: at the top and the foot a line of large pale script on blue, between them a pale panel with five rows of Persian written in gold, in two columns. A border of blue with gold flowers runs along the top, the right side and the foot, and fine blue finials stand out from it into the margin. A short note in black ink stands at the top of the page.',
    cap: 'A page of the Masnavi as it was made in Iran in 1462 or 1463, close to 190 years after Rumi died. The text stands in the pale panel in the middle, written in gold. The panels above and below it carry larger script in white on blue. This is a right-hand page. A Persian book is read from right to left, so this page comes before the one that faces it.',
    credit: 'The Mathnavi of Jalal al-Din Rumi, Iran, dated 867 AH (1462 or 1463), ink, gold and opaque watercolour on paper, 25 by 15.5 cm, folio 2b. Khalili Collections, MSS 945. Photograph: Khalili Collections, CC BY-SA 3.0 IGO, cropped.',
  },
  spread: {
    src: `${P}/masnavi-1462-spread-1100.webp`, width: 1100, height: 800,
    alt: 'A manuscript open at a double page on tan paper. On each page a tall frame painted in blue and gold holds a panel of large pale script on blue at the top and at the foot, and between them a pale panel with five rows of Persian written in gold. Thin blue finials stand around the frames in the margins.',
    capNarrow: 'The book open near its beginning, as it was made in Iran in 1462 or 1463, close to 190 years after Rumi died. A Persian book is read from right to left, so the page at the right comes first. On each page the text stands in the pale panel in the middle, written in gold, between two panels with larger script in white on blue.',
    capWide: 'The same page with the page that faces it: the book open near its beginning.',
    credit: 'The Mathnavi of Jalal al-Din Rumi, Iran, dated 867 AH (1462 or 1463), folios 2b and 3a. Khalili Collections, MSS 945. Photograph: Khalili Collections, CC BY-SA 3.0 IGO, resized and cropped.',
  },
  text: {
    src: `${P}/masnavi-1462-text-690.webp`, width: 690, height: 370,
    alt: 'The middle panel of the right-hand page: five rows of Persian in gold script on a pale ground, in two columns divided by a ruled line, between bands of plaited gold. Its words are not read out here.',
    cap: 'The gold text of the right-hand page, closer. It runs in two columns with a ruled line between them. Each row holds one couplet, its first half on the right and its second on the left.',
    credit: 'Khalili Collections, MSS 945, folio 2b. CC BY-SA 3.0 IGO, cropped.',
  },
  // decorative: the head of the story door, credited in the pictures' block on the same page
  band: { src: `${P}/masnavi-1462-band-730.webp`, width: 730, height: 64, alt: '' },
  tail: {
    src: `${P}/masnavi-1462-tail-690.webp`, width: 690, height: 326,
    alt: 'A painted panel from the foot of the same manuscript page: a line of large pale script on a deep blue ground with gold scrollwork, inside a frame of plaited gold. Its words are not read out here.',
    cap: 'The lower panel of the same page of 1462 or 1463. There it stands under the gold text, as here it stands under the passages.',
    credit: K_CREDIT,
  },
  pictures: 'The pages of 1462 or 1463 and the pieces cut from them: Khalili Collections, MSS 945, folios 2b and 3a. Photograph by the Khalili Collections. Cut and resized here, and the pieces stand under the same licence.',
  file: 'https://commons.wikimedia.org/wiki/File:Khalili_Collection_Islamic_Art_mss-0945-2b-3a.jpg',
  record: 'https://khalilicollections.org/collections/islamic-art/khalili-collection-islamic-art-the-mathnavi-of-jalal-al-din-rumi-mss945/',
  licence: { href: 'https://creativecommons.org/licenses/by-sa/3.0/igo/', text: 'CC BY-SA 3.0 IGO' },
};
export const KHALILI = SHOW_KHALILI ? KHALILI_ALL : null;

export const KONYA = SHOW_KONYA
  ? {
      src: `${P}/konya-1278-1032.webp`, width: 1032, height: 550,
      alt: 'A large, thick manuscript lies open in a glass case on green cloth. Both pages show a wide painted border around a small block of writing in two columns. A rolled paper lies along the fold. At the front edge a printed label, cut off by the frame, begins: MESNEVÎ (I-VI).',
      cap: 'The Masnavi in Konya, the city where Rumi lived. This copy holds all six books and is dated 1278, five years after his death. It lies open in a case at the Mevlâna Museum.',
      credit: 'Mevlâna Museum, Konya, number 51. Photograph: Georges Jansoone, 2007, CC BY-SA 3.0, cropped.',
      pictures: 'The copy in Konya: Mevlâna Museum, number 51. Photograph by Georges Jansoone, 2007. Cut and resized here, under the same licence.',
      file: 'https://commons.wikimedia.org/wiki/File:Turkey.Konya021.jpg',
      licence: { href: 'https://creativecommons.org/licenses/by-sa/3.0/', text: 'CC BY-SA 3.0' },
    }
  : null;

export const PICTURE_WORDS = {
  head: 'The pictures',
  file: 'The file on Wikimedia Commons',
  record: 'The record at the Khalili Collections',
};

/** The one change to Whinfield's lines, said in the colophon: typewriter marks become typographic ones. Every ' in
 *  these texts is an apostrophe ('tis, God's); a " opens at a line's start or after a space, else it closes. */
export const typo = (s: string) => s.replace(/'/g, '’').replace(/(^|[\s(])"/g, '$1“').replace(/"/g, '”');

export const SUB = 'From the Masnavi, in E. H. Whinfield’s English.';
export const TOC = 'Nine passages';
export const DOC_LINK = 'The manuscript';
export const reedWhere = (where: string, year: number) => `${where}. From the ${year} edition of Whinfield’s translation.`;
export const READING_HEAD = 'Our reading of the Masnavi';
export const READING =
  'The Masnavi is a long poem that teaches. Its name is the name of its form: a masnavi is a poem in couplets, each with a rhyme of its own, and Whinfield called his English the Spiritual Couplets. Rumi’s runs to six books and was left unfinished at his death. It opens with the lines above. A reed flute cries because it was cut from its reed bed, and readers have long taken the reed for the soul, far from its home and longing to return. The book that follows works the same way. It tells a story or holds up a picture, the sea and its foam, a lover asked which city is the most delightful, and lets the picture carry the thought.';
/** {ink} is the accent's name in each mode. */
export const KEY =
  'Inside the ruled frames stand Rumi’s lines in E. H. Whinfield’s English. The first title is ours, the eight after it are the titles the book of 1907 gave them. Everything outside the frames is ours, and so are the small glosses under a line, set like our notes in {ink} italics.';
export const INK_WORD = { light: 'blue', dark: 'gold' };
export const HIDE = 'Hide our notes';

export const DOOR_HOOK = 'A boy by a water channel in Balkh, tired of the old words.';
export const doorWhat = (n: number, count: string) =>
  `So begins story ${n} of his life in ${count} short stories, written with AI from the sources and read by a synthetic voice.`;
export const closeLine = (count: string) => `All ${count} stories of his life, written with AI from the sources and read by a synthetic voice`;
export const MORE_HEAD = 'Read on';

export const ABOUT_FIRST =
  'The eight titled passages are E. H. Whinfield’s rendering of the Masnavi, in the selection printed in F. Hadland Davis, The Persian Mystics: Jalálu’d-dín Rúmí (Wisdom of the East series, first published 1907), whose preface credits its Masnavi quotations to Whinfield. Their titles are that volume’s, and the texts are reproduced verbatim. The song of the reed comes from the 1898 edition of Whinfield’s own abridged translation, and its title is ours. The capitalized BELOVED is, in Sufi poetry, a name for God.';
export const reedSource = (title: string, where: string, site: string) =>
  `The song of the reed is from Whinfield’s own book, ${title}, ${where}, as transcribed at ${site}.`;
export const CITE_HEAD = 'Cite this page';
export const cite = (url: string) =>
  `Rumi. “Rumi’s Poems.” From the Masnavi, translated by E. H. Whinfield (1898, and in F. Hadland Davis, The Persian Mystics: Jalálu’d-dín Rúmí, London: John Murray, 1907). Agora Cosmica, ${url}`;

/** Help at the line: [line of the passage (from 0), the word as the data prints it, our gloss]. Keyed by the
 *  passage's title; the page fails its build when a word is not in its line. */
export const GLOSS: Record<string, [number, string, string][]> = {
  'The song of the reed': [
    [0, 'reed-flute', 'a flute cut from a reed, in Persian the ney'],
    [2, 'osier bed', 'osiers are willows. It is Whinfield’s word for the reed bed where the reed grew'],
    [3, 'plaintive', 'sad, like a complaint'],
    [8, 'throng', 'a crowd'],
    [11, 'fathoms', 'gets to the bottom of'],
    [13, 'sensual', 'of the senses, here the eye and ear of the body'],
  ],
  'The Silence of Love': [
    [0, 'astrolabe', 'an instrument for measuring the height of the sun and the stars, used to tell the hour'],
    [1, 'hanker', 'long for'],
  ],
  'Sorrow Quenched in the Beloved': [[3, 'abide', 'stay']],
  'The Music of Love': [
    [1, 'infirmities', 'weaknesses and illnesses'],
    [3, 'Galen', 'a Greek physician of the second century. Doctors learned from his books for more than a thousand years'],
    [6, 'Mount Sinai', 'the mountain where Moses meets God. The words in quotation marks recall the Quran, sura 7, verse 143, where Moses falls down in a swoon'],
  ],
  'When the Rose Has Faded': [
    [2, 'BELOVED', 'in Sufi poetry, a name for God'],
    [4, 'quickening', 'making alive'],
    [7, 'countenance', 'face'],
  ],
  'Pain Is a Treasure': [[5, 'abasement', 'being brought low. Exaltation is its opposite, being raised high']],
  'Behold the Water of Waters': [[4, 'hither and thither', 'here and there']],
  'Where Love Is': [
    [0, 'damsel', 'a young woman'],
    [4, 'alights', 'comes down to rest'],
    [6, 'Yusuf', 'the Joseph of the Bible and the Quran, in Persian poetry the model of beauty. His brothers threw him into a well, the well of the next line'],
  ],
  'Resignation the Way to Perfection': [
    [0, 'Whoso', 'whoever'],
    [3, 'fancies', 'imagines'],
  ],
};

/** The colophon: one text for both modes; its lines are set once (port/tools/colophon.mjs measures them in the
 *  reading face) so that the last lines narrow to a point. The page fails its build when they stop matching. */
export const COLOPHON_TEXT =
  'Whinfield’s English and the titles are set in Old Standard, drawn by Alexey Kryukov after the modern faces of books printed in the late 19th and early 20th century, so kin to the book of 1907 and younger than it. Our own words are set in Literata, a type made for reading on screens. Both are under the SIL Open Font License. The apostrophes and quotation marks of Whinfield’s lines are set as typographic ones, and nothing else in them is changed. On the light page the grey ground follows one of the greys made for the Rijksmuseum’s walls, and our notes, captions and frames take the blue of the painted grounds of the page of 1462 or 1463. On the dark page that blue is the ground, our notes, captions and frames take the page’s gold, and gold stands on blue only. The ruled frames follow the ruled lines that frame the text in Persian manuscripts. No letter set on this page is from Rumi’s time, and his Persian stands only in the photographs. The photographs are cut and resized, with no change of colour. These last lines narrow to a point, as some copyists closed a book.';
export const COLOPHON_LINES: { narrow: string[]; wide: string[] } = {
  narrow: [
    "Whinfield’s English and the titles are set in",
    "Old Standard, drawn by Alexey Kryukov",
    "after the modern faces of books printed in",
    "the late 19th and early 20th century, so kin to",
    "the book of 1907 and younger than it. Our",
    "own words are set in Literata, a type made",
    "for reading on screens. Both are under the",
    "SIL Open Font License. The apostrophes and",
    "quotation marks of Whinfield’s lines are set",
    "as typographic ones, and nothing else in",
    "them is changed. On the light page the grey",
    "ground follows one of the greys made for the",
    "Rijksmuseum’s walls, and our notes,",
    "captions and frames take the blue of the",
    "painted grounds of the page of 1462 or 1463.",
    "On the dark page that blue is the ground,",
    "our notes, captions and frames take the",
    "page’s gold, and gold stands on blue only.",
    "The ruled frames follow the ruled lines that",
    "frame the text in Persian manuscripts. No",
    "letter set on this page is from Rumi’s time,",
    "and his Persian stands only in the",
    "photographs. The photographs are cut",
    "and resized, with no change of",
    "colour. These last lines",
    "narrow to a point, as",
    "some copyists",
    "closed a",
    "book.",
  ],
  wide: [
    "Whinfield’s English and the titles are set in Old Standard, drawn by",
    "Alexey Kryukov after the modern faces of books printed in the late",
    "19th and early 20th century, so kin to the book of 1907 and younger",
    "than it. Our own words are set in Literata, a type made for reading",
    "on screens. Both are under the SIL Open Font License. The",
    "apostrophes and quotation marks of Whinfield’s lines are set as",
    "typographic ones, and nothing else in them is changed. On the",
    "light page the grey ground follows one of the greys made for the",
    "Rijksmuseum’s walls, and our notes, captions and frames take the",
    "blue of the painted grounds of the page of 1462 or 1463. On the dark",
    "page that blue is the ground, our notes, captions and frames take",
    "the page’s gold, and gold stands on blue only. The ruled frames",
    "follow the ruled lines that frame the text in Persian manuscripts.",
    "No letter set on this page is from Rumi’s time, and his",
    "Persian stands only in the photographs. The",
    "photographs are cut and resized, with no",
    "change of colour. These last lines",
    "narrow to a point, as some",
    "copyists closed a",
    "book.",
  ],
};
