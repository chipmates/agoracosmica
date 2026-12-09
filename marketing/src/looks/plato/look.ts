// Plato's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, the names of the second ink, Listen, and the colophon lines.
// Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/** A caption or credit: a string is ours, a link keeps its target. */
type Run = string | { href: string; text: string };

/* The rights switches, one per picture. Each picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_RAPHAEL = true; // Commons file from the Web Gallery of Art, public domain (USE WITH: credit at it)
export const SHOW_ESTIENNE_TITLE = true; // Boston Public Library copy, Wikimedia Commons, public domain
export const SHOW_ESTIENNE_514 = false; // off until a person reads the library's own page
export const SHOW_SAENREDAM = false; // National Gallery of Art, CC0: off until a person reads its open-access page
export const SHOW_ESTIENNE_TIMAEUS = false; // retired: page 514 is the page of this book the cave page means

const P = `${MEDIA_URL}/images/plato`;
const RAPHAEL_FILE = 'https://commons.wikimedia.org/wiki/File:Sanzio_01_Plato_Aristotle.jpg';
const SAENREDAM_FILE =
  'https://commons.wikimedia.org/wiki/File:Jan_Pietersz_Saenredam_after_Cornelis_Cornelisz_van_Haarlem,_Plato%27s_Cave,_1604,_NGA_62542.jpg';

/** Raphael's Plato in the School of Athens: head, hand and book below 1400 px, the whole figure from 1400 px. */
export const RAPHAEL = SHOW_RAPHAEL
  ? {
      narrow: { src: `${P}/plato-raphael-head-360.webp`, width: 360, height: 624 },
      wide: { src: `${P}/plato-raphael-whole-456.webp`, width: 456, height: 1010 },
      alt: 'A painted old man with a long grey beard, in a grey-violet tunic and a red mantle, points upward with his right hand. Under his left arm he holds a book upright, its spine lettered TIMEO.',
      cap: 'Plato as Raphael imagined him, some 1,850 years after his death. Not a likeness. He points upward, and the book under his arm is his Timaeus.',
      capWide:
        'Plato as Raphael imagined him in the School of Athens, painted between 1509 and 1511, some 1,850 years after Plato’s death. Not a likeness. He points upward, and the book under his arm is his Timaeus. At the edge, the open hand of Aristotle beside him.',
      credit: [
        'Raphael, The School of Athens (detail: Plato), fresco, 1509 to 1511, Apostolic Palace, Vatican City. Photograph from the Web Gallery of Art, via ',
        { href: RAPHAEL_FILE, text: 'Wikimedia Commons' },
        ', public domain.',
      ] as Run[],
      de: {
        alt: 'Ein gemalter alter Mann mit langem grauem Bart, in grauvioletter Tunika und rotem Mantel, zeigt mit der rechten Hand nach oben. Unter dem linken Arm hält er ein Buch, auf dessen Rücken TIMEO steht.',
        cap: 'Platon, wie Raffael ihn sich vorstellte, rund 1850 Jahre nach seinem Tod. Kein Bildnis nach dem Leben. Er zeigt nach oben, und das Buch unter seinem Arm ist sein Timaios.',
        credit: [
          'Raffael, Die Schule von Athen (Ausschnitt: Platon), Fresko, 1509 bis 1511, Apostolischer Palast, Vatikanstadt. Foto aus der Web Gallery of Art, über ',
          { href: RAPHAEL_FILE, text: 'Wikimedia Commons' },
          ', gemeinfrei.',
        ] as Run[],
      },
    }
  : null;

/** Henri Estienne's Plato, 1578: the title page whole and its head. */
export const ESTIENNE_TITLE = SHOW_ESTIENNE_TITLE
  ? {
      page: {
        src: `${P}/estienne-1578-title-760.webp`,
        width: 760,
        height: 1250,
        alt: 'A whole printed title page on warm paper: ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ. PLATONIS opera quae extant omnia. Ex nova Ioannis Serrani interpretatione, perpetuis eiusdem notis illustrata. Below, a woodcut in an oval frame: a man kneeling under a tree with falling branches, and the year 1578. At the foot: Excudebat Henr. Stephanus, cum privilegio Caes. Maiest. At the top right, written by hand: John Adams.',
      },
      head: {
        src: `${P}/estienne-1578-title-head-716.webp`,
        width: 716,
        height: 228,
        alt: 'The head of a printed title page: in Greek capitals ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ, in Latin PLATONIS opera quae extant omnia.',
      },
      bandCap: 'Henri Estienne’s Plato, 1578.',
      /** Under the whole page beside the dialogue, 1400 px and wider. */
      capWide: 'The title page of the same book. Its Greek and Latin say: all the works of Plato that survive.',
      credit: 'The copy of the John Adams Library at the Boston Public Library, via Wikimedia Commons, public domain.',
      de: {
        alt: 'Der Kopf einer gedruckten Titelseite: in griechischen Großbuchstaben ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ, lateinisch PLATONIS opera quae extant omnia.',
        bandCap: 'Henri Estiennes Platon, 1578.',
        credit: 'Das Exemplar der John Adams Library in der Boston Public Library, über Wikimedia Commons, gemeinfrei.',
      },
    }
  : null;

/** Page 514 of the same edition, where Book VII and the allegory begin: whole beside the dialogue, its opening on a
 *  narrow screen. */
export const ESTIENNE_514 = SHOW_ESTIENNE_514
  ? {
      page: {
        src: `${P}/estienne-514-760.webp`,
        width: 760,
        height: 1251,
        alt: 'A whole printed page numbered 514. In its lower half a woodcut head-piece, then the title in Latin, DE REPVBLICA DIALOGVS septimus, and in Greek beside it. Below, two columns begin with large woodcut initials, an H for the Latin on the left and an M for the Greek on the right, with the letters A, B and C in the margin between them and printed notes in the outer margin.',
        cap: 'Page 514 of Henri Estienne’s Plato, 1578, where Book VII begins. The Latin of Jean de Serres stands on the left, Plato’s Greek on the right, and the letters A, B and C between them. The allegory starts at the A, so its first line is cited as 514a.',
      },
      opening: {
        src: `${P}/estienne-514-opening-716.webp`,
        width: 716,
        height: 304,
        alt: 'The top of a printed page: the title in Latin, DE REPVBLICA DIALOGVS septimus, and in Greek. Under it two columns open with large woodcut initials, an H on the left and an M on the right, and a printed letter A between them.',
        cap: 'Page 514 of Henri Estienne’s Plato, 1578, where Book VII begins: the Latin of Jean de Serres on the left, Plato’s Greek on the right, and the letter A between them. 514a is page 514, part a.',
      },
      credit: 'The copy of the John Adams Library at the Boston Public Library, via the Internet Archive, public domain.',
    }
  : null;

/** Jan Saenredam's engraving of the cave, 1604, in the National Gallery of Art's impression: the whole sheet. */
export const SAENREDAM_CAVE = SHOW_SAENREDAM
  ? {
      src: `${P}/saenredam-cave-nga-780.webp`,
      srcset: `${P}/saenredam-cave-nga-780.webp 780w, ${P}/saenredam-cave-nga-1200.webp 1200w`,
      width: 780,
      height: 585,
      alt: 'An engraving of a crowded cave. At the right, people crowd together at the foot of a high wall, and some point up to the right. Small statues stand along the top of the wall, a lamp with a flame hangs from the roof, and dark shadows of figures fall on the far wall at the top right. At the left, a group of men stands apart near an arch, and through it figures stand in daylight. Latin lines run along the top and the foot.',
      cap: 'Jan Saenredam’s engraving after Cornelis van Haarlem, 1604, titled ANTRVM PLATONICVM, Plato’s cave. At the right the prisoners crowd at the foot of a high wall, and some point up to the right, where the shadows fall on the far wall. Statues stand along the top of the wall, and a flame burns in a lamp above. At the left, a group stands apart near an arch, and through it figures stand in daylight.',
      credit: [
        'The impression in the National Gallery of Art, Washington, 1983.61.1. Photograph via ',
        { href: SAENREDAM_FILE, text: 'Wikimedia Commons' },
        ', public domain (CC0).',
      ] as Run[],
      de: {
        alt: 'Ein Kupferstich einer vollen Höhle. Rechts drängen sich Menschen am Fuß einer hohen Mauer, und einige zeigen nach rechts oben. Oben auf der Mauer stehen kleine Figuren, eine Lampe mit Flamme hängt von der Decke, und dunkle Schatten von Gestalten fallen rechts oben auf die hintere Wand. Links steht eine Gruppe von Männern abseits nahe einem Bogen, durch den Gestalten im Tageslicht zu sehen sind. Oben und unten stehen lateinische Zeilen.',
        cap: 'Jan Saenredams Kupferstich nach Cornelis van Haarlem, 1604, betitelt ANTRVM PLATONICVM, Platons Höhle. Rechts drängen sich die Gefangenen am Fuß einer hohen Mauer, und einige zeigen nach rechts oben, wo die Schatten auf die hintere Wand fallen. Oben auf der Mauer stehen Figuren, und oben brennt eine Flamme in einer Lampe. Links steht eine Gruppe abseits nahe einem Bogen, und durch ihn sind Gestalten im Tageslicht zu sehen.',
        credit: [
          'Das Exemplar in der National Gallery of Art, Washington, 1983.61.1. Foto über ',
          { href: SAENREDAM_FILE, text: 'Wikimedia Commons' },
          ', gemeinfrei (CC0).',
        ] as Run[],
      },
    }
  : null;

/** A page of the same edition, from the Timaeus (retired with its switch; kept for the record). */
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

/** The second ink, named by mode in the key line. */
export const INK_WORD = { light: 'dark red', dark: 'orange' };

/** Listen, as it will stand: the reading is still to come. */
export const LISTEN = {
  en: { t: 'Listen', what: 'a synthetic voice, to come' },
  de: { t: 'Anhören', what: 'eine synthetische Stimme, folgt' },
};

/** The cave page's colophon. */
export const COLOPHON =
  'The apostrophes and quotation marks in Jowett’s text are set here as typographic ones. Jowett’s words, the title, the margin and our notes are set in EB Garamond, a face of today drawn after a type specimen of 1592 that shows Claude Garamond’s roman and Granjon’s italic. The Greek is set in GFS Didot, also of today. The order of the page follows Estienne’s Plato of 1578, where the letters a to e stand in a narrow column beside the text and printed notes stand in the outer margin. The colours are taken from Raphael’s fresco and that book: the grey-violet and red of Plato’s robes, the ink and paper of 1578. No letter on this page is from Plato’s time.';

/** The German page's colophon. */
export const COLOPHON_DE =
  'Gesetzt in EB Garamond, einer Schrift von heute nach einem Schriftmusterblatt von 1592 mit Claude Garamonds Antiqua und Granjons Kursive. Die Farben stammen aus Raffaels Fresko und aus Estiennes Platon von 1578. Kein Buchstabe auf dieser Seite stammt aus Platons Zeit.';
