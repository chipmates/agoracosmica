// Arthur Schopenhauer's look: what is the figure's own on his page beside its colours (client/src/index.css) and its
// type (look.css): his pictures, each behind its rights switch, the key, the glosses, our reading, the door's tie,
// the credits, the colophon. Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source picture. A picture and every cut of it show only while its switch is true, and
   the page reads whole without it: its caption, its credit and the note that points at it go with it. */
export const SHOW_PAGE_518 = true; // Parerga und Paralipomena, vol. 2, Berlin 1851, a scan of a copy that is not named: public domain
export const SHOW_DAGUERREOTYPE_1852 = true; // the plate of 1852 as a book of 1982 reproduces it: public domain, maker and year named
export const SHOW_APHORISMEN_1851 = true; // a photograph free for any use while its maker is named as the credit names him
export const SHOW_TITLE_1819 = true; // a photograph under CC BY 3.0: the credit keeps its notice, both links and "cropped"
export const SHOW_RUHL_1815 = true; // the portrait of about 1815: public domain, the painter died in 1887
// A letter of his, photographed for a sale: not shown, and no cut of it exists, until its holder's record is read.
export const SHOW_LETTER_EMDEN = false;
/* How the page opens from 1100 px. 'display': lines five and six of page 518 alone across the page, and the page's
   head at line 20. 'page': the top of page 518 over the first quote, as under 1100 px. */
export const OPENING_WIDE: 'display' | 'page' = 'display';

const P = `${MEDIA_URL}/images/schopenhauer`;
export type Img = { src: string; width: number; height: number };
const img = (name: string, width: number, height: number): Img => ({ src: `${P}/${name}`, width, height });
/** A credit in parts: plain words, a link, or words in another language. */
export type Part = string | { text: string; href: string } | { text: string; lang: string };

/** His German for line 20, as page 518 prints it. */
export const GERMAN_NOISE = 'Der Lerm aber ist die impertinenteste aller Unterbrechungen, da er sogar unsere eigenen Gedanken unterbricht, ja, zerbricht.';

/** Page 518 of 1851: its top with six lines (under 1100 px), lines five and six alone (the wide opening), its head
 *  with the four lines before them (at line 20, wide). The three cuts do not overlap on one screen. */
export const PAGE_518 = SHOW_PAGE_518
  ? {
      lines: [img('p518-lines-358.webp', 358, 127), img('p518-lines-640.webp', 640, 227), img('p518-lines-716.webp', 716, 255), img('p518-lines-1280.webp', 1280, 455)],
      alt: 'A printed page in German blackletter, numbered 518, with the running head “Ueber Lerm und Geräusch.” Six lines of text. In the third line two English words stand in roman letters: never interrupt. The fifth and sixth lines read: “Der Lerm aber ist die impertinenteste aller Unterbrechungen, da er sogar unsere eigenen Gedanken unterbricht, ja, zerbricht.”',
      note: (n: number) => `The top of page 518 of his Parerga und Paralipomena, Berlin 1851. At the bar, quote ${n} in his German. In the third line two English words stand in roman letters: never interrupt.`,
      display: {
        cuts: [img('p518-56-972.webp', 972, 91), img('p518-56-1286.webp', 1286, 120), img('p518-56-2290.webp', 2290, 214)],
        alt: 'Two lines printed in German blackletter. They read: “Der Lerm aber ist die impertinenteste aller Unterbrechungen, da er sogar unsere eigenen Gedanken unterbricht, ja, zerbricht.” The last word, Wo, opens the next sentence.',
        cap: (n: number) => `Lines five and six of page 518 of his Parerga und Paralipomena, Berlin 1851. They are quote ${n} in his German.`,
      },
      head: {
        cuts: [img('p518-head4-640.webp', 640, 170), img('p518-head4-1280.webp', 1280, 340)],
        alt: 'The top of a printed page in German blackletter, numbered 518, with the running head “Ueber Lerm und Geräusch.” Four lines of text. In the third line two English words stand in roman letters: never interrupt.',
        cap: 'The head of page 518 and the four lines before the two at the top of this page. In the third line two English words stand in roman letters: never interrupt.',
      },
      back: 'The top of this page shows these lines in the printing of 1851.',
      credit: ['Page 518: Parerga und Paralipomena, volume 2, Berlin 1851, in a black and white scan of a copy that is not named, via Wikimedia Commons, public domain. Its ground here is this page’s own, not the paper’s.'] as Part[],
    }
  : null;

/** The daguerreotype: a band of his face that opens the page under 1100 px, and the whole plate. */
export const DAGUERREOTYPE = SHOW_DAGUERREOTYPE_1852
  ? {
      band: [img('dag-band-390.webp', 390, 182), img('dag-band-720.webp', 720, 336)],
      bandAlt: 'An old man with white hair that stands off his head rests his head on his hand and looks at the viewer. He wears a dark coat and a white shirt.',
      whole: [img('dag-whole-250.webp', 250, 324), img('dag-whole-358.webp', 358, 464), img('dag-whole-500.webp', 500, 649), img('dag-whole-716.webp', 716, 929)],
      alt: 'A daguerreotype with rounded corners. An old man with white hair sits at a table covered with a patterned cloth. His elbow rests on the table and his head on his hand. He wears a dark coat, a white shirt and light trousers, and looks at the viewer.',
      cap: 'Schopenhauer about 1852, a daguerreotype by Jacob Seib.',
      more: 'It was probably taken on 3 September 1852. The plate measures 9.5 by 7.3 centimetres.',
      plateCap: 'The whole plate, 9.5 by 7.3 centimetres. He sits alone at a table, his head on his hand.',
      plateMore: 'A daguerreotype by Jacob Seib, probably taken on 3 September 1852.',
      from: 'From Eberhard Mayer-Wegelin, Frühe Photographie in Frankfurt am Main 1839-1870 (1982), no. 10, via Wikimedia Commons, public domain.',
      credit: ['The daguerreotype: Jacob Seib, probably 3 September 1852, from Eberhard Mayer-Wegelin, Frühe Photographie in Frankfurt am Main 1839-1870 (1982), no. 10, via Wikimedia Commons, public domain. The white of the book’s page around the plate is cut away.'] as Part[],
    }
  : null;

/** The head of Kapitel II in the printing of 1851, before the lines of that chapter. */
export const APHORISMEN_HEAD = SHOW_APHORISMEN_1851
  ? {
      cuts: [img('aph-head-358.webp', 358, 285), img('aph-head-590.webp', 590, 470)],
      beside: 'Chapter II. Personality',
      alt: 'Part of a printed page in German blackletter. A spaced line reads Kapitel II., under it stand the chapter’s title, Von Dem, was Einer ist., and a short rule. In the text below, the English words to enjoy one’s self and he enjoys himself at Paris stand in roman letters.',
      cap: 'The head of this chapter in the first printing, Berlin 1851: Kapitel II, Von Dem, was Einer ist. Eight lines down he calls the English phrase to enjoy one’s self a very apt expression, and his printer sets it in roman letters.',
      credit: ['The chapter head of 1851: Parerga und Paralipomena, volume 1, page 308. Foto H.-P.Haack, via Wikimedia Commons, cropped. The licence in his words: “', { text: 'Das Foto darf gebührenfrei verwendet werden, sofern der Urheber mit „Foto H.-P.Haack“ vermerkt wird.', lang: 'de' }, '” On Wikimedia Commons: “The copyright holder of this file allows anyone to use it for any purpose, provided that the copyright holder is properly attributed.”'] as Part[],
    }
  : null;

/** The title page of the first edition of his main work: the leaf under 1100 px, the opened book from there. */
export const TITLE_1819 = SHOW_TITLE_1819
  ? {
      leaf: [img('title-leaf-358.webp', 358, 585), img('title-leaf-716.webp', 716, 1170), img('title-leaf-900.webp', 900, 1471)],
      spread: [img('title-spread-942.webp', 942, 776), img('title-spread-1864.webp', 1864, 1536)],
      alt: 'The title page of a book, printed in German blackletter: Die Welt als Wille und Vorstellung: vier Bücher, nebst einem Anhange, der die Kritik der Kantischen Philosophie enthält, von Arthur Schopenhauer. A short rule. Ob nicht Natur zuletzt sich doch ergründe? Göthe. A dotted rule. Leipzig: F. A. Brockhaus. 1819.',
      cap: 'The title page of the first edition, Leipzig 1819: Die Welt als Wille und Vorstellung. Under his name stands a line by Goethe as its motto. The red along the leaf’s edge is the stain on this copy’s edges, and the one red of this page is taken from it.',
      capWide: 'The facing leaf is blank, and the half-title on its other side shows through in reverse. The brown of the boards at both sides is this page’s ground at night.',
      credit: ['The title page of 1819: © Foto H.-P.Haack, via ', { text: 'Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Schopenhauer_Die_Welt_als_Wille_und_Vorstellung_1819.jpg' }, ', cropped. The licence as its page there words it: “This file is licensed under the Creative Commons Attribution 3.0 Unported license.” That is ', { text: 'CC BY 3.0', href: 'https://creativecommons.org/licenses/by/3.0/' }, '.'] as Part[],
    }
  : null;

/** The young man, beside the book of the same years. */
export const RUHL_1815 = SHOW_RUHL_1815
  ? {
      cuts: [img('ruhl-150.webp', 150, 190), img('ruhl-292.webp', 292, 370), img('ruhl-300.webp', 300, 380), img('ruhl-584.webp', 584, 739)],
      alt: 'A painted portrait of a young man with dark curly hair and blue eyes, in an olive-brown greatcoat with a high collar and a white cravat, before a blue-grey sky.',
      cap: 'Ludwig Sigismund Ruhl painted him in about 1815, at about 27.',
      from: 'Oil. Schopenhauer-Archiv, Frankfurt am Main University Library, via Wikimedia Commons, public domain.',
      credit: ['Ruhl’s portrait: oil, about 1815. Schopenhauer-Archiv, Frankfurt am Main University Library, via Wikimedia Commons, public domain.'] as Part[],
    }
  : null;

/** The key: whose words are whose. No ink is named, so one sentence serves both modes. */
export const KEY = 'His words stand under the numbers, in T. Bailey Saunders’s English, and his German where a note names it. The chapter and essay headings are Saunders’s, and the lines in doubt at the end are not his. All the rest is ours, apart from what we quote, and our notes are in italics.';

/** Our notes at the line, by the line's id: the headword is his own letters, the rest is ours. */
export const GLOSSES: Record<string, [string, string][]> = {
  'noise-is-the-most-impertinent': [['impertinent', 'ill-mannered, disrespectful.']],
  'the-cheapest-sort-of-pride': [['argues', 'shows.'], ['have recourse to', 'turn to for help.']],
  'evening-is-like-old-age': [['languid', 'slow and without energy.']],
  'a-number-of-porcupines-huddled': [['intercourse', 'dealings with one another, conversation.']],
  'style-is-the-physiognomy-of': [['physiognomy', 'the features of a face, read as a sign of character.']],
};

/** Our reading, after the door that follows his last line. */
export const READING = {
  head: 'Our reading',
  paras: [
    'These lines come from his essays, not from his main work. He published the essays in Berlin in 1851, the year he turned 63, in two volumes called Parerga und Paralipomena. His main work had found few readers for three decades. The essays made him famous at last, in the last years of his life.',
    'His printers set them in German blackletter, with foreign words in roman letters, as the two English words on page 518 show. T. Bailey Saunders put a selection into English in volumes printed in 1890 and 1891. The four volume titles on this page are those of his English volumes.',
  ],
};

/** The words of his page. */
export const PAGE = {
  /** The line that opens the page, by how it begins. */
  first: 'Noise is the most impertinent',
  firstPlace: (n: number, count: string) => `It stands as number ${n} of the ${count} below.`,
  jumpLabel: 'The parts of this page',
  germanLabel: 'His German, as page 518 prints it:',
  firstNote: 'Read word for word, noise “interrupts even our own thoughts, indeed breaks them”. On the same page he writes that the rule never interrupt has been called the eleventh commandment.',
  porcupines: 'In the first printing of 1851 this phrase stands in English inside his German: “keep your distance!”',
  /** The line the whole plate stands before, under 1100 px. */
  plateBefore: 'A man can be himself only so long as he is alone',
  hide: 'Hide our notes',
  show: 'Show our notes',
};

/** The door after his last line. Its tie rests on story 1 as it stands: his age there and how it opens. */
export const DOOR = {
  rests: { age: '17', opens: 'The ink has not faded.' },
  tieLink: (n: number) => `Line ${n}`,
  tie: (age: string) => ` calls reading thinking with someone else’s head. Story 1 opens with such a page: at ${age} he reads the accounts in his father’s hand.`,
  storyLabel: (n: number) => `Story ${n} begins:`,
  again: (n: number) => `Story 1 begins after line ${n}.`,
};

/** The credits at the page's end, each with its picture's switch. */
export const PICTURES = {
  head: 'Pictures',
  credits: [PAGE_518?.credit, DAGUERREOTYPE?.credit, APHORISMEN_HEAD?.credit, TITLE_1819?.credit, RUHL_1815?.credit].filter((c): c is Part[] => !!c),
};

export const COLOPHON = {
  head: 'Type and colours',
  text: 'The title, the heads, the numbers and the first quote are set in Old Standard, drawn by Alexey Kryukov after the modern faces of books printed in the late 19th and early 20th century, the years of Saunders’s English volumes, and so younger than his own books. From 1100 pixels his lines are set in it too. The heads are spaced and end in a full stop, as the chapter heads of 1851 and the title page of 1819 are. The reading face is Literata, and every italic on the page is Literata’s. Both are under the SIL Open Font License. The German blackletter is never set here as type. It appears only in photographs and scans of his printed pages. The grey ground follows one of the greys made for the Rijksmuseum’s walls. The black of the letters is the ink of the 1819 title page, the brown of our notes the marbled paper of its boards, and the red of the marks the stain on its edges, each as the photograph shows it. At night the ground is the board, our words take the tone of the leaf, and his words a light tone of the daguerreotype as its reproduction prints it. The photographs of paper are dimmed at night and are otherwise cut and unchanged.',
};
