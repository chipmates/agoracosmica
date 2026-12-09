// Plato's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per picture. Each picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_ESTIENNE_TITLE = true; // Boston Public Library copy, Wikimedia Commons, public domain
export const SHOW_ESTIENNE_TIMAEUS = true; // Illinois exhibition photograph, Wikimedia Commons, PD-Art

const P = `${MEDIA_URL}/images/plato`;

/** Henri Estienne's Plato, 1578: the title page whole and its head. */
export const ESTIENNE_TITLE = SHOW_ESTIENNE_TITLE
  ? {
      page: {
        src: `${P}/estienne-1578-title-760.webp`,
        width: 760,
        height: 1250,
        alt: 'A whole printed title page on warm paper: ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ. PLATONIS opera quae extant omnia. Ex nova Ioannis Serrani interpretatione, perpetuis eiusdem notis illustrata. Below, a woodcut in an oval frame: a man standing under a tree with falling branches, and the year 1578. At the foot: Excudebat Henr. Stephanus, cum privilegio Caes. Maiest. At the top right, written by hand: John Adams.',
      },
      head: {
        src: `${P}/estienne-1578-title-head-716.webp`,
        width: 716,
        height: 228,
        alt: 'The head of a printed title page: in Greek capitals ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ, in Latin PLATONIS opera quae extant omnia.',
      },
      credit: 'The copy of the John Adams Library at the Boston Public Library, via Wikimedia Commons, public domain.',
      creditShort: 'Copy: Boston Public Library, John Adams Library, public domain.',
    }
  : null;

/** A page of the same edition, from the Timaeus: whole on a wide screen, a strip on a phone. */
export const ESTIENNE_TIMAEUS = SHOW_ESTIENNE_TIMAEUS
  ? {
      page: {
        src: `${P}/estienne-1578-timaeus-p33-760.webp`,
        width: 760,
        height: 1137,
        alt: 'A printed page headed TIMAEVS, numbered 33: a column of Greek on the left, a column of Latin on the right, and capital letters in the margin between them.',
      },
      strip: {
        src: `${P}/estienne-1578-timaeus-strip-716.webp`,
        width: 716,
        height: 246,
        alt: 'A printed page headed TIMAEVS, numbered 33: a column of Greek on the left, a column of Latin on the right, and capital letters in the margin between them.',
      },
      credit: 'From an exhibition of the University of Illinois Rare Book and Manuscript Library, via Wikimedia Commons, public domain.',
    }
  : null;

/** The cave page's colophon. */
export const COLOPHON =
  'The apostrophes in Jowett’s text are set here as typographic ones. Jowett’s words and our notes are set in Libre Caslon Text, the Greek in GFS Didot, both faces of today. No letter on this page is from Plato’s time.';
