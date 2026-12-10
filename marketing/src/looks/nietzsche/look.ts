// Nietzsche's look: his pictures, each behind its rights switch, our lines at them, the notes at the line, the key,
// the door's lines, our short reading, the quiet end and the colophon (fact-checked, mends in).
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per picture. A picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_LETTER_1883 = true; // Wikimedia Commons, public domain (facsimile of GSA 71/BW 275,6)
export const SHOW_SCHULTZE_1882 = true; // Wikimedia Commons, public domain (photographer died 1897)
export const SHOW_GS_TITLE_1882 = true; // Wikimedia Commons, public domain (a reproduction in a book)
export const SHOW_TYPED_1882 = true; // Wikimedia Commons, public domain (facsimile of GSA 71/BW 275,5)
export const SHOW_TITLE_1883 = false; // out: the one copy in hand names no library

/* His German words: at the line, in the short reading and in the colophon, as the 1899 edition prints them (ss, th,
   todt). The page reads whole without them. GERMAN_SOURCE names the edition they are quoted from. */
export const SHOW_GERMAN = true;
export const GERMAN_SOURCE = 'Also sprach Zarathustra in Nietzsche’s Werke, volume VI, Leipzig: C. G. Naumann, 1899, in a Google Books scan on Wikimedia Commons';

const P = `${MEDIA_URL}/images/nietzsche`;
const COMMONS = 'via Wikimedia Commons, public domain.';
const SMOOTH_ICE = 'smooth ice, a paradise for one who knows how to dance well';

type Pic = { src: string; width: number; height: number };

/** His letter of 1 February 1883: the drawn box alone below 1240 px, the whole sheet from 1240 px. */
export const LETTER_1883 = SHOW_LETTER_1883
  ? {
      box: { src: `${P}/letter-1883-box-663.webp`, width: 663, height: 312 } as Pic,
      whole: { src: `${P}/letter-1883-whole-691.webp`, width: 691, height: 550 } as Pic,
      alt: 'A sheet written by hand in ink. At the top, inside a box drawn with the pen, three underlined words: Also sprach Zarathustra. Under them, in German script: Ein Buch für Alle und Keinen, and below that: von F. N.',
      cap: 'The title page he drew, 1 February 1883. Under the title: a book for all and none.',
      creditShort: 'Goethe- und Schiller-Archiv, Weimar.',
      capWide: 'His letter to his friend Heinrich Köselitz of 1 February 1883. In the box he drew the title page of the new book: Also sprach Zarathustra. Ein Buch für Alle und Keinen, a book for all and none, by F. N. Under it he writes that with this book he has entered a new “ring”.',
      credit: `Goethe- und Schiller-Archiv, Weimar, GSA 71/BW 275,6. Facsimile from C. P. Janz, Friedrich Nietzsche. Biographie, 1981, ${COMMONS}`,
    }
  : null;

/** Gustav Schultze's photograph, Naumburg, early September 1882: head and hand below 1240 px, the whole from 1240 px. */
export const SCHULTZE_1882 = SHOW_SCHULTZE_1882
  ? {
      head: { src: `${P}/schultze-1882-head-480.webp`, width: 480, height: 640 } as Pic,
      whole: { src: `${P}/schultze-1882-whole-760.webp`, width: 760, height: 1014 } as Pic,
      alt: 'A photograph of a man in profile, facing left, his head resting on his hand. He has dark hair combed back and a heavy moustache, and he wears a dark woollen coat.',
      cap: 'Nietzsche in September 1882.',
      creditShort: 'Photograph by Gustav Schultze.',
      capWide: 'Friedrich Nietzsche in Naumburg, early in September 1882, five months before the letter. One of five photographs Gustav Schultze took of him then.',
      credit: `Photograph by Gustav Schultze, ${COMMONS}`,
    }
  : null;

/** The title page of Die fröhliche Wissenschaft, Chemnitz 1882: where section 2 ends, in the margin from 1240 px. */
export const GS_TITLE_1882 = SHOW_GS_TITLE_1882
  ? {
      page: { src: `${P}/gs-1882-title-379.webp`, width: 379, height: 549 } as Pic,
      alt: 'A printed title page: Die fröhliche Wissenschaft. Von Friedrich Nietzsche. A motto in small type, a short rule, then Chemnitz 1882, Verlag von Ernst Schmeitzner, and the names of five booksellers, in Paris, St. Petersburg, Rome, New York and London.',
      cap: 'Die fröhliche Wissenschaft, The Gay Science, as it came out in Chemnitz in 1882, the year before the prologue. In that book he had already written that God is dead. Its section 342, the first version of section 1, stands further down.',
      credit: `A reproduction in a book, ${COMMONS}`,
    }
  : null;

/** A title page with the imprint Chemnitz 1883: off, and no file is staged. It comes back only with a named copy. */
export const TITLE_1883 = null;

/** The typed sheet of 17 February 1882: its first four lines before section 6, the whole sheet in the reading. */
export const TYPED_1882 = SHOW_TYPED_1882
  ? {
      page: { src: `${P}/typed-1882-707.webp`, width: 707, height: 954 } as Pic,
      lines: { src: `${P}/typed-1882-lines-677.webp`, width: 677, height: 163 } as Pic,
      alt: 'A sheet of verses typed in capital letters. The first lines: GLATTES EIS EIN PARADEIS FUER DEN DER GUT ZU TANZEN WEISS. Under the verses, written large by hand: F. N. At the foot, by hand: Genua 17 Febr 1882.',
      altLines: 'Four lines typed in capitals on grey paper: GLATTES EIS EIN PARADEIS / FUER DEN DER GUT ZU TANZEN WEISS. / WILLST DU NICHT AUG UND SINN ERMATTEN / LAUF AUCH DEM LICHTE NACH IM SCHATTEN.',
      cap: `Typed by Nietzsche on his writing ball in Genoa, in a letter to Heinrich Köselitz of 17 February 1882. Its first lines: ${SMOOTH_ICE}. The machine typed capitals only, and he signed “F. N.” by hand.`,
      capSide: `A year before the prologue he typed these lines on his writing ball. The first two say: ${SMOOTH_ICE}. The whole sheet stands further down.`,
      credit: `Goethe- und Schiller-Archiv, Weimar, GSA 71/BW 275,5. Facsimile from Benders and Oettermann, Friedrich Nietzsche. Chronik in Bildern und Texten, 2000, ${COMMONS}`,
      creditSide: 'Goethe- und Schiller-Archiv, Weimar, GSA 71/BW 275,5.',
    }
  : null;

/** A note at the line. `n` the section, `at` the words as the text has them, `mark` the part that takes the dotted
    line, `line` where a rule already runs under a line readers look for, `w` the word as the note names it, `t` the
    note without his German (null: no note then), `de` the note with it. */
type Gloss = { n: number; at: string; mark?: string; line?: boolean; w: string; t: string | null; de: string };
const GLOSSES: Gloss[] = [
  { n: 1, at: 'fain', w: 'fain', t: 'gladly', de: 'gladly' },
  { n: 1, at: 'GO DOWN', w: 'go down', t: null, de: 'untergehen in his German, the word for what the sun does in the evening' },
  { n: 1, at: 'down-going', w: 'down-going', t: null, de: 'Untergang in his German: “Also begann Zarathustra’s Untergang.” The word names the setting of the sun, and also a sinking or a downfall.' },
  { n: 2, at: 'holy cot', mark: 'cot', w: 'cot', t: 'a small hut', de: 'a small hut (Hütte in his German)' },
  { n: 2, at: 'anchorites', w: 'anchorites', t: 'hermits, people who live alone and away from others', de: 'hermits, people who live alone and away from others (Einsiedler in his German)' },
  { n: 2, at: 'GOD IS DEAD', line: true, w: 'God is dead', t: 'He had written it the year before, in The Gay Science.', de: '“dass Gott todt ist” in his German. He had written it the year before, in The Gay Science.' },
  { n: 3, at: 'I TEACH YOU THE SUPERMAN', line: true, w: 'the Superman', t: 'Walter Kaufmann’s translation of 1954 writes “overman”.', de: 'Übermensch in his German: “Ich lehre euch den Übermenschen.” Walter Kaufmann’s translation of 1954 writes “overman”.' },
  { n: 3, at: 'inoculated', w: 'inoculated', t: 'given a small dose so that it takes hold, as with a vaccine', de: 'given a small dose so that it takes hold, as with a vaccine (geimpft in his German)' },
  { n: 4, at: 'rope over an abyss', line: true, w: 'a rope over an abyss', t: null, de: '“ein Seil über einem Abgrunde” in his German' },
  { n: 4, at: 'OVER-GOING and a DOWN-GOING', w: 'over-going, down-going', t: 'a going across and a going under', de: '“ein Übergang und ein Untergang” in his German: a going across and a going under' },
  { n: 5, at: 'dancing star', line: true, w: 'a dancing star', t: null, de: '“einen tanzenden Stern” in his German' },
  { n: 5, at: 'THE LAST MAN', line: true, w: 'the last man', t: null, de: '“der letzte Mensch” in his German' },
  { n: 6, at: 'rope-dancer', w: 'rope-dancer', t: 'a tightrope walker', de: 'a tightrope walker (Seiltänzer in his German)' },
  { n: 6, at: 'buffoon', w: 'buffoon', t: 'a clown, a jester', de: 'a clown, a jester (Possenreisser in his German)' },
  { n: 7, at: 'Sombre', w: 'sombre', t: 'dark and sad', de: 'dark and sad' },
  { n: 8, at: 'repast', w: 'repast', t: 'a meal', de: 'a meal' },
  { n: 9, at: 'tables of values', mark: 'tables', w: 'tables', t: 'tablets, like the stone tablets of a law', de: 'tablets, like the stone tablets of a law (Tafeln in his German)' },
  { n: 9, at: 'Twixt', w: '’twixt', t: 'between', de: 'between' },
  { n: 9, at: 'twain-dwellers', w: 'lone-dwellers, twain-dwellers', t: 'those who live alone and those who live in twos', de: 'those who live alone and those who live in twos (Einsiedler and Zweisiedler in his German)' },
  { n: 10, at: 'reconnoitre', w: 'reconnoitre', t: 'to look over the ground, to scout', de: 'to look over the ground, to scout' },
];
/** The notes as the page shows them under SHOW_GERMAN. */
export const NOTES = GLOSSES.flatMap((g) => {
  const text = SHOW_GERMAN ? g.de : g.t;
  return text ? [{ n: g.n, at: g.at, mark: g.mark ?? g.at, line: !!g.line, w: g.w, t: text }] : [];
});

/** The key: whose words are whose. {ink} is the second ink's name by mode. The five lines follow KEY_LINES as links. */
export const KEY = 'Nietzsche’s words, in Thomas Common’s English, are the ten numbered sections and, further down, section 342 of The Gay Science. The rest is ours. Our notes are in {ink} italics. A dotted line marks the word a note explains. At the five lines named below, a rule marks it instead.';
export const INK_WORD = { light: 'grey', dark: 'paler' };
export const KEY_LINES = 'A rule of ours runs under five lines readers often look for:';
export const HIDE = 'Hide our notes';

/** The door after the first section. {age}, {year}, {place}, {count} and {title} come from the door's own data. */
export const DOOR_TIE = 'The book begins when Zarathustra is thirty. The first of Nietzsche’s {count} stories begins when he is {age}, in {year}, in the {place}:';
export const DOOR_SOURCE = 'The first sentence of story 1, {title}, written with AI from the sources.';

/** Our one short reading, after the prologue's last line. The live page's own first lines stand above it. */
export const READING_HEAD = 'The prologue, in short';
const DOWN_GOING_LINE = 'The first section and the last end with the same line: “Thus began Zarathustra’s down-going.”';
const DOWN_GOING_REST = 'In section 1 Zarathustra says he must go down as the sun does in the evening, when it gives light to the world below. In section 4 the word comes back: those who go under are the ones who cross over.';
export const READING = [
  'Zarathustra has lived ten years in the mountains. Now he goes down to give away what he has gathered. In the town he tells a crowd about the Superman and about the last man. They laugh at him, and a rope-dancer falls to his death beside him. By the next noon he knows whom he wants: companions, not a crowd.',
  SHOW_GERMAN
    ? `${DOWN_GOING_LINE} His German word is Untergang. It names the setting of the sun, and also a sinking or a downfall. ${DOWN_GOING_REST}`
    : `${DOWN_GOING_LINE} ${DOWN_GOING_REST}`,
];

/** The quiet end: one line and two links where a second door could stand. {place} and {year} from story 12's data. */
export const END_LINE = 'His twelve stories run from the parsonage at Röcken to {place} in {year}.';
export const END_BACK = 'Back to story 1';

/** The full credits of the two pictures at the head, for the foot (a narrow screen shows them short at the picture). */
export const PICTURE_CREDITS = [
  LETTER_1883 && `The letter: ${LETTER_1883.credit}`,
  SCHULTZE_1882 && `The photograph: Gustav Schultze, Naumburg, early September 1882, ${COMMONS}`,
].filter((x): x is string => !!x);

/** The colophon. */
export const COLOPHON = [
  'The title, the numerals and, on a wide screen, the book’s text are set in Old Standard, a face of today drawn after the romans of books printed late in the nineteenth century. The running text on a narrow screen, our prose and every italic are set in Literata, also of today.',
  'By day the ground is the grey of his letter’s paper where its facsimile prints it lightest, and the black is the black of Schultze’s photograph. By night the ground is that black, and the pictures are dimmed a little. Apart from that and their crops, they are as Wikimedia Commons shows them. Every picture here is a black and white copy, so the page has no colour.',
  GS_TITLE_1882 &&
    'The swelled rule under the title is modelled on the short rule, thicker at its middle, on his publisher’s title page of 1882 after section 2. The full point after the title is set as that page sets it. No type on this page is taken from the printing of 1883, whose pages we have not seen.',
  SHOW_GERMAN && GERMAN_SOURCE && `His German words are quoted from ${GERMAN_SOURCE}.`,
].filter((x): x is string => !!x);
