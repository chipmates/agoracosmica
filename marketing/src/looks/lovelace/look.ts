// Ada Lovelace's look: what is the figure's own on her pages beside its colours (client/src/index.css) and its type
// (look.css): her pictures, each behind its rights switch, the key, the words of her ruled sheet, the colophon.
// Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source picture. A picture and every cut of it show only while its switch is true,
   and the page reads whole without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_NOTE_G_TABLE = true; // Wikimedia Commons, public domain, printed 1843
// Off until a person has read the Science Museum Group's record 1995-0796: its licence line, if any, goes into the
// credit below before the switch is turned on.
export const SHOW_WATERCOLOUR = false;
export const WATERCOLOUR_CREDIT = 'Science Museum Group, via Wikimedia Commons, public domain.';
export const SHOW_ENGINE_MODEL = true; // Wikimedia Commons, CC0 by its photographer
export const SHOW_MEMOIR_PAGE = true; // Houghton Library: no rights claimed in the photograph, credit asked for

const P = `${MEDIA_URL}/images/lovelace`;

/** The table at the end of Note G: its head as the opening band, five columns beside a passage on operations, its
    first seven rows nearer, one line cut out, the whole sheet. Captions with markup are set as HTML. */
export const NOTE_G_TABLE = SHOW_NOTE_G_TABLE
  ? {
      band: {
        narrow: { src: `${P}/table-band-narrow.webp`, width: 780, height: 336 },
        wide: { src: `${P}/table-band-wide.webp`, width: 2000, height: 386 },
        alt: 'The top of a printed table. Its first column heads read: Number of Operation, Nature of Operation, Variables acted upon, Variables receiving results, Indication of change in the value on any Variable, Statement of Results, Data. The first three rows are numbered 1, 2 and 3 and carry the signs for multiplying, subtracting and adding.',
        cap: 'The head of her table, printed in 1843.',
        more: 'The whole sheet',
      },
      ops: {
        src: `${P}/table-ops.webp`,
        width: 375,
        height: 497,
        beside: 'again-it-might-act-upon',
        alt: 'The first five columns of the printed table, for the operations numbered 1 to 7: the number of the operation, its sign (times, minus, plus, divided by, divided by, minus, minus), the variables acted upon, the variables receiving results and the change in the value on each variable.',
        cap: 'In her table every row is one operation. Its sign stands in the second column: times, minus, plus, divided by.',
        credit: 'From the table of Note G, 1843.',
      },
      rows: {
        narrow: { src: `${P}/table-rows-narrow.webp`, width: 640, height: 510 },
        wide: { src: `${P}/table-rows-wide.webp`, width: 980, height: 510 },
        alt: 'The upper left of the printed table with its column heads and the operations numbered 1 to 7. Operation 1: times, variables V2 and V3 acted upon, V4, V5 and V6 receiving results, statement of results 2n. Operation 2: minus, V4 and V1, result 2n minus 1. Operation 3: plus, V5 and V1, result 2n plus 1. Operations 4 and 5 divide, operations 6 and 7 subtract.',
        capHtml: 'The table’s first seven rows, nearer. Row 1 multiplies V<sub>2</sub> by V<sub>3</sub> and gives 2<i>n</i>. The result goes into V<sub>4</sub>, V<sub>5</sub> and V<sub>6</sub>.',
      },
      line: {
        src: `${P}/table-line.webp`,
        width: 560,
        height: 56,
        alt: 'A line of print cut from the table: Here follows a repetition of Operations thirteen to twenty-three.',
        cap: 'One line of the sheet, between operations 23 and 24. The Engine is to go through thirteen to twenty-three once more.',
      },
      whole: {
        src: `${P}/table-whole.webp`,
        width: 2000,
        height: 1400,
        label: 'The table at the end of Note G, the whole sheet',
        alt: 'A wide printed table headed: Diagram for the computation by the Engine of the Numbers of Bernoulli. See Note G. (page 722 et seq.) Twenty-five numbered operations stand in rows. The columns give the nature of each operation, the variables acted upon, the variables receiving results, the indication of change in the value on any variable and the statement of results, then the columns of the Data, the Working Variables and the Result Variables, which end in B7. Between operations 23 and 24 a line reads: Here follows a repetition of Operations thirteen to twenty-three.',
        capHtml: 'The table at the end of Note G, 1843. Each row is one operation of the Engine on the way to the Bernoulli number B<sub>7</sub>. Each row, read across, gives the stores it uses, what changes, and the result.',
        move: 'The whole sheet, at reading size. It is wider than a small screen and moves sideways.',
        printing:
          'The heading of the sheet sends its reader to page 722. That is the page count of the Scientific Memoirs, volume 3, where Note G begins. The page numbers beside the passages here are those of the offprint, which counts the same page as 56.',
        credit: 'A photograph of a printed copy, lightened, via Wikimedia Commons, public domain. The colour of its paper is not the copy’s own.',
      },
    }
  : null;

/** Her likeness: the head beside the title below 1100 px, the whole sheet in the left column from 1100 px. The
    caption names the page's second ink, so it has a light and a dark form. */
export const WATERCOLOUR = SHOW_WATERCOLOUR
  ? {
      narrow: { src: `${P}/ada-head.webp`, width: 440, height: 550 },
      wide: { src: `${P}/ada-whole.webp`, width: 760, height: 1092 },
      alt: 'A watercolour of a young woman turned to the left, looking at the viewer. Her dark hair is parted and coiled at the ears, with a gold band and yellow flowers. A black lace veil falls over a violet dress.',
      cap: 'Ada Lovelace, a watercolour possibly by A. E. Chalon, about 1840.',
      ink: { light: 'The violet of this page is the violet of her dress.', dark: 'The lilac of this page is the lilac of her dress.' },
      credit: WATERCOLOUR_CREDIT,
    }
  : null;

/** The trial model Babbage built of a part of the Engine, cut left of the seam of its case, beside the loom passage. */
export const ENGINE_MODEL = SHOW_ENGINE_MODEL
  ? {
      src: `${P}/engine-left.webp`,
      width: 640,
      height: 896,
      beside: 'we-may-say-most-aptly',
      alt: 'A machine of brass and dark steel in a museum case: tall brass columns hold a frame, and between them stand stacks of toothed racks. Below, shafts with cams and small gear wheels.',
      cap: 'The Engine she writes of was never finished. This is Babbage’s trial model of a part of it, made between 1834 and 1871.',
      credit: 'Science Museum, London. Photograph by Daderot, via Wikimedia Commons, CC0.',
    }
  : null;

/** The memoir's first page in the 1843 printing, with a reader's pencil: before Note A. */
export const MEMOIR_PAGE = SHOW_MEMOIR_PAGE
  ? {
      src: `${P}/memoir-head.webp`,
      width: 955,
      height: 675,
      alt: 'The upper part of a printed page numbered 666. Printed: Article XXIX. Sketch of the Analytical Engine invented by Charles Babbage Esq. By L. F. Menabrea, of Turin, Officer of the Military Engineers. From the Bibliothèque Universelle de Genève, No. 82. October 1842. Written in pencil between the printed lines: Luigi Federigo, and: Translated by Ada Augusta (Byron) Lovelace, Countess. Below, the first lines of a note that begins: Before submitting to our readers the translation of M. Menabrea’s memoir.',
      cap: 'The memoir’s first page as printed in 1843, numbered 666 as in the Scientific Memoirs. The print names Menabrea and no translator. A hand has added in pencil: “Translated by Ada Augusta (Byron) Lovelace, Countess.”',
      credit: '*AC85.Su662.Zz843m, Houghton Library, Harvard University, via Wikimedia Commons. The library claims no rights in the photograph.',
    }
  : null;

/** The key: whose words are whose. One whole sentence for each mode, as the second ink is named in it. */
export const KEY = {
  hers: 'The passages between the ruled lines are hers, word for word.',
  ours: { light: 'Whatever is violet is ours or quoted in our notes.', dark: 'Whatever is lilac is ours or quoted in our notes.' },
};

/** The words of her ruled sheet. */
export const SHEET = {
  heads: ['No.', 'Her words.', 'Our notes.'],
  pages: 'Under each number, the page of the 1843 offprint.',
  known: 'Often quoted.',
  knownRows: ['supposing-for-instance-that-the', 'we-may-say-most-aptly', 'the-analytical-engine-has-no'],
  offprint: 'An offprint is an article from a journal printed separately, on its own.',
  firstPlace: (n: number) => `It stands as number ${n} of the seventeen below.`,
  jumpLabel: 'The seventeen:',
  storyLabel: (n: number) => `Story ${n} begins:`,
  hide: 'Hide our notes',
  show: 'Show our notes',
};

export const COLOPHON = {
  quotes:
    'The title, the heads, the numbers and the first passage are set in Old Standard, drawn by Alexey Kryukov after the modern faces of books printed in the late 19th and early 20th century, so kin to the type of her Notes and younger than they are. From 1100 pixels her passages are set in it too. The reading face is Literata, and every italic on the page is Literata’s. Both are under the SIL Open Font License. The grey ground follows one of the greys made for the Rijksmuseum’s walls. The violet is taken from her dress in a watercolour of her from about 1840, and the black of the letters from her lace. At night the ground is the same lace, the letters are the white of her glove and the lines the brass of the Engine’s trial model. The photographs of paper are dimmed at night and are otherwise as their holders show them.',
};
