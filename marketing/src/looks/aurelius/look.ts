// Marcus Aurelius's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, caption and credit, the words that name its two inks, and the
// colophon lines. Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Part } from '../../components/prose-page/prose';

/* The rights switches, one per picture or set. Each picture shows only while its switch is true, and the pages read
   whole without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_BUST_RA61B = true; // Musée Saint-Raymond photograph, CC BY-SA 4.0; our cut-out is shared under the same licence
export const SHOW_FIRST_PRINTING = true; // Bayerische Staatsbibliothek copy of 1558, via Wikimedia Commons, Public Domain Mark
export const SHOW_TITLE_1558 = true; // the same copy's Latin title page
export const SHOW_AUREUS_174 = true; // CNG photograph, CC BY-SA 2.5; our cut-out is shared under the same licence

const A = `${MEDIA_URL}/images/aurelius`;
const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BUST_FILE = 'https://commons.wikimedia.org/wiki/File:MSR-ra-61-b-1-DM.jpg';
const CC_BY_SA_25 = 'https://creativecommons.org/licenses/by-sa/2.5/';
const CNG = 'http://www.cngcoins.com';
const COIN_FILE = 'https://commons.wikimedia.org/wiki/File:Marcus_Aurelius,_aureus,_AD_174,_RIC_III_295.jpg';

/** The holding library's credit, in the form its own terms ask for: library, call number, page, URN. */
const LIBRARY = (page?: string) =>
  `Bayerische Staatsbibliothek München, A.gr.b. 350${page ? `, ${page}` : ''}, urn:nbn:de:bvb:12-bsb10169588-8, via Wikimedia Commons, public domain.`;

/** How a scan of the first printing is shown, by mode. */
export const SCAN_NOTE = {
  light: 'The scan is black and white. Only its black is shown, on the stone of this wall.',
  dark: 'The scan is black and white. It is shown as scanned, dimmed, on a mat.',
};

/** His bust, cut out from its photograph: the head of both his pages. */
export const BUST_RA61B = SHOW_BUST_RA61B
  ? {
      face: {
        src: `${A}/bust-ra61b-face-620.webp`,
        width: 620,
        height: 518,
        alt: 'A marble bust, cut out from its photograph: the head of a bearded man with thick curled hair, seen from the front, with a cloak pinned on his left shoulder over the square neck of a breastplate.',
      },
      cap: 'Marble bust, AD 170 to 180.',
      capWide: 'His bust in marble, carved between AD 170 and 180, in the last ten years of his life. He wears a soldier’s breastplate and cloak.',
      creditShort: 'Photo: Daniel Martin.',
      credit: [
        'Bust of Marcus Aurelius, older and wearing a cuirass, Ra 61 b, Musée Saint-Raymond, the archaeological museum of Toulouse. Photo: Daniel Martin, via ',
        { href: BUST_FILE, text: 'Wikimedia Commons' },
        ', ',
        { href: BY_SA_4, text: 'CC BY-SA 4.0' },
        '. Cut out and cropped by us. Our crop is shared under the same licence.',
      ] as Part[],
    }
  : null;

/** The first printing, Zürich, 1558 or 1559: its Greek title, the page where Book V begins in Greek and the woodcut
 *  letter that opens it, the same morning in Xylander's Latin, and the printer's mark. */
export const FIRST_PRINTING = SHOW_FIRST_PRINTING
  ? {
      greekTitle: {
        src: `${A}/meditations-1558-greek-title-715.webp`,
        width: 715,
        height: 346,
        alt: 'The Greek title of the first printing, in capitals: of Marcus Antoninus, emperor and philosopher, the twelve books to himself.',
        cap: 'The Greek title of the first printing, 1558 or 1559.',
        capWide: 'Beside it the Greek title of the first printing, 1558 or 1559: of Marcus Antoninus, emperor and philosopher, the twelve books to himself.',
        /** Its line in "The pictures" of a page that shows no other page of the printing. */
        picture: 'The Greek title of the first printing: ',
        credit: LIBRARY('Greek title page'),
      },
      initial: {
        src: `${A}/meditations-1558-initial-o-195.webp`,
        width: 195,
        height: 196,
        /** The letter it shows stays in the text, for a screen reader and a copy. */
        letter: 'Ὄ',
        note: 'The large letter O is a woodcut from the first printing, 1558 or 1559.',
      },
      book5: {
        src: `${A}/meditations-1558-book5-greek-page-680.webp`,
        width: 680,
        height: 1181,
        alt: 'The whole printed page in Greek, numbered 45: two lines that end the fourth book, the heading of the fifth, a woodcut letter O and eighteen lines of text.',
        cap: 'The same passage as first printed, at Zürich in 1558 or 1559, on the page numbered 45 of the Greek part. Two lines end the fourth book. The heading says in Greek: of Marcus Antoninus, emperor, to himself, book five. The text starts at the woodcut letter.',
        credit: LIBRARY('Greek part, p. 45'),
      },
      latin: {
        src: `${A}/meditations-1558-book5-latin-head-716.webp`,
        width: 716,
        height: 430,
        alt: 'Part of a printed page in Latin, black ink. A centred heading: M. Antonini Imperatoris de uita sua. Liber V. Gulielmo Xylandro Augustano interprete. Under it the text begins with a woodcut letter M among leaves: Manè cum grauatim à somno surgis, in promptu tibi sit cogitare, te ad humanum opus faciendum surgere.',
        cap: [
          'The first printing gives the whole text twice, in Greek and in Latin. Here the fifth book begins in Wilhelm Xylander’s Latin, with the same morning: ',
          ['Manè cum grauatim à somno surgis'],
          '.',
        ] as Part[],
        credit: LIBRARY('Latin part, p. 58'),
      },
      mark: {
        src: `${A}/meditations-1558-mark-309.webp`,
        width: 309,
        height: 398,
        alt: 'A printer’s mark: a coat of arms with a monogram, in a wreath, with a ribbon of Latin capitals.',
        cap: 'The printer’s mark on the Greek title page of the first printing.',
        credit: LIBRARY('Greek title page'),
      },
      pictures: 'The pages of the first printing, its Greek title, its woodcut letter and its printer’s mark: ',
      credit: LIBRARY(),
    }
  : null;

/** The Latin title page of the same printing, whole. */
export const TITLE_1558 = SHOW_TITLE_1558
  ? {
      page: {
        src: `${A}/meditations-1558-title-760.webp`,
        width: 760,
        height: 1260,
        alt: 'A whole printed title page in Latin, black on white: M. Antonini Imperatoris Romani, et Philosophi De seipso seu vita sua Libri XII, Graece et Latine nunc primum aediti, Guilielmo Xylandro Augustano interprete, qui etiam Annotationes adiecit. Below it a second title, Marini Neapolitani de Procli vita et foelicitate liber, then E bibliotheca illustrissimi principis Othonis Henrici, Cum privilegio in triennium, Tiguri apud Andream Gesnerum F., and the year 1558 written by hand.',
      },
      cap: [
        'The title page of the first printing. Its Latin names the author, ',
        ['M. Antonini Imperatoris Romani, et Philosophi'],
        ', Marcus Antoninus, Roman emperor and philosopher, and the work, ',
        ['De seipso seu vita sua Libri XII'],
        ', twelve books on himself or his own life, in Greek and Latin, now published for the first time. The year 1558 is written into this copy by hand, and some accounts give 1559. At its foot: ',
        ['Tiguri apud Andream Gesnerum F.'],
        ', at Zürich, at the press of Andreas Gesner, and the year added by hand. Notes he kept partly on campaign first reached print in a Swiss town, almost fourteen hundred years later.',
      ] as Part[],
      credit: LIBRARY('Latin title page'),
    }
  : null;

/** One gold coin of AD 174 (RIC III 295), both sides. */
export const AUREUS_174 = SHOW_AUREUS_174
  ? {
      both: {
        src: `${A}/aureus-174-ric295-both-734.webp`,
        width: 734,
        height: 342,
        alt: 'Both sides of a gold coin, cut out. Front: the head of a bearded man with a laurel wreath, in profile to the right, with the capitals M ANTONINVS AVG TR P XXVIII. Back: a man in a toga on a prancing horse, his right hand raised, with the capitals IMP VI COS III.',
      },
      cap: [
        'A gold coin of his, front and back. Round his head, in the letters of his own mint: ',
        ['M ANTONINVS AVG TR P XXVIII'],
        ', his name and his titles. On the back, under ',
        ['IMP VI COS III'],
        ', he sits on a horse and raises his right hand. It was struck at Rome in AD 174, in the years when he kept these notes for himself.',
      ] as Part[],
      credit: ['Photograph: ', { href: CNG, text: 'Classical Numismatic Group, Inc.' }, ', via ', { href: COIN_FILE, text: 'Wikimedia Commons' }, ', ', { href: CC_BY_SA_25, text: 'CC BY-SA 2.5' }, ', cut by us to the outline of the coin and shared under the same licence.'] as Part[],
    }
  : null;

/** The second ink, named by mode in the line on the two inks. */
export const INK_WORD = { light: 'purple', dark: 'gold' };

/** Listen, until a reading exists: a control that says what will read and that it is still to come. */
export const LISTEN = { label: 'Listen', what: 'a synthetic voice, to come' };

/** The Meditations page's colophon: the type, where the colours come from (by mode), and whether a letter from his
 *  time stands on the page. */
export const COLOPHON = (coin: boolean) => ({
  type: `The apostrophes in Long’s text are set here as typographic ones. His words, his Greek and our notes are set in EB Garamond, a face of today drawn after types of the sixteenth century, the century of the first printing.${FIRST_PRINTING ? ' The letters in the scans, the woodcut O among them, are those of the first printing.' : ''}`,
  light: 'The wall takes its colour from the stone base of his bust. Our notes take the purple of the emperor’s robe, a dye he told himself not to be dyed with.',
  dark: `On a dark screen his words take the colour of the marble and our notes the gold of his coin.${BUST_RA61B ? ' The purple stays behind his face' : ''}${BUST_RA61B && FIRST_PRINTING ? ', and the printed pages lie on the stone.' : BUST_RA61B ? '.' : FIRST_PRINTING ? ' The printed pages lie on the stone.' : ''}`,
  end: `No letter on this page is from his own time${coin ? ' except those on the coin' : ''}.`,
});
