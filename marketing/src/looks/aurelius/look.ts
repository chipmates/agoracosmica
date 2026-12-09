// Marcus Aurelius's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Part } from '../../components/prose-page/prose';

/* The rights switches, one per picture. Each picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_TITLE_1558 = true; // Bayerische Staatsbibliothek copy, Wikimedia Commons, Public Domain Mark
export const SHOW_AUREUS_174 = true; // CNG photograph, CC BY-SA 2.5; our cut-out is shared under the same licence

const CC_BY_SA_25 = 'https://creativecommons.org/licenses/by-sa/2.5/';
const CNG = 'http://www.cngcoins.com';
const COIN_FILE = 'https://commons.wikimedia.org/wiki/File:Marcus_Aurelius,_aureus,_AD_174,_RIC_III_295.jpg';
const A = `${MEDIA_URL}/images/aurelius`;

/** The title page of the first printing, Zürich, 1558 or 1559: whole, its head and its foot. */
export const TITLE_1558 = SHOW_TITLE_1558
  ? {
      page: {
        src: `${A}/meditations-1558-title-760.webp`,
        width: 760,
        height: 1260,
        alt: 'A whole printed title page in Latin, black on white: M. Antonini Imperatoris Romani, et Philosophi De seipso seu vita sua Libri XII, Graece et Latine nunc primum aediti, Guilielmo Xylandro Augustano interprete, qui etiam Annotationes adiecit. Below it a second title, Marini Neapolitani de Procli vita et foelicitate liber, then E bibliotheca illustrissimi principis Othonis Henrici, Cum privilegio in triennium, Tiguri apud Andream Gesnerum F., and the year 1558 written by hand.',
      },
      head: {
        src: `${A}/meditations-1558-title-head-716.webp`,
        width: 716,
        height: 279,
        alt: 'The first lines of a printed title page in Latin: M. Antonini Imperatoris Romani, et Philosophi De seipso seu vita sua Libri XII. Graece et',
      },
      imprint: {
        src: `${A}/meditations-1558-imprint-716.webp`,
        width: 716,
        height: 174,
        alt: 'Printed: Tiguri apud Andream Gesnerum F. Under it, written by hand in ink: 1558.',
      },
      credit: 'The copy of the Bayerische Staatsbibliothek, via Wikimedia Commons, public domain.',
      creditShort: 'Scan: Bayerische Staatsbibliothek, public domain. ',
    }
  : null;

/** One gold coin of AD 174 (RIC III 295): the front alone, and both sides. */
export const AUREUS_174 = SHOW_AUREUS_174
  ? {
      front: {
        src: `${A}/aureus-174-ric295-obverse-360.webp`,
        width: 360,
        height: 339,
        alt: 'A gold coin, cut out: the head of a bearded man with a laurel wreath, in profile to the right, and the Latin capitals M ANTONINVS AVG TR P XXVIII round the edge.',
      },
      both: {
        src: `${A}/aureus-174-ric295-both-734.webp`,
        width: 734,
        height: 342,
        alt: 'Both sides of a gold coin, cut out. Front: the head of a bearded man with a laurel wreath, in profile to the right, with the capitals M ANTONINVS AVG TR P XXVIII. Back: a man in a toga on a prancing horse, his right hand raised, with the capitals IMP VI COS III.',
      },
      credit: ['Photograph: ', { href: CNG, text: 'Classical Numismatic Group, Inc.' }, ', via ', { href: COIN_FILE, text: 'Wikimedia Commons' }, ', ', { href: CC_BY_SA_25, text: 'CC BY-SA 2.5' }, ', cut by us to the outline of the coin and shared under the same licence.'] as Part[],
      creditShort: ['Coin: Classical Numismatic Group, ', { href: CC_BY_SA_25, text: 'CC BY-SA 2.5' }, ', cut out by us and shared under the same licence.'] as Part[],
    }
  : null;

/** The Meditations page's colophon: the type, and whether a letter from his time stands on the page. */
export const COLOPHON = (coin: boolean) =>
  `The apostrophes in Long’s text are set here as typographic ones. His words and our notes are set in Libre Caslon Text, the Greek in GFS Didot, both faces of today. No letter on this page is from his own time${coin ? ' except those on the coin' : ''}.`;
