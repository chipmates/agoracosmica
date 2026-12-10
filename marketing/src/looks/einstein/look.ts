// Albert Einstein's look: what is the figure's own on his page beside its colours (client/src/index.css) and its
// type (look.css): his pictures, each behind its rights switch, the key, the glosses, our reading of the law, the
// door's label, the credits, the colophon. Each sentence was read by a fact check before it went live; a new one
// needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source picture. A picture and every cut of it show only while its switch is true, and
   the page reads whole without it: its caption, its credit and its line in the sources go with it. */
export const SHOW_PATENT_OFFICE = true; // ETH-Bibliothek Zürich, Portr_05937: the holder's Public Domain Mark; its US side is open, so the credit says the mark
export const SHOW_ANNALEN_PAGE = true; // p. 891 of 1905, the La Plata physics library's scan served by SEDICI: Public Domain Mark on the item
export const SHOW_PRINTING_1905 = !SHOW_ANNALEN_PAGE; // a photograph of the first printing under CC BY 2.0: carries the print while no page does

const P = `${MEDIA_URL}/images/einstein`;
export type Img = { src: string; width: number; height: number };
const img = (name: string, width: number, height: number): Img => ({ src: `${P}/${name}`, width, height });
/** A line in parts: plain words, a link, or a run kept on one line. */
export type Link = { text: string; href: string };
export type Part = string | Link | { nowrap: (string | Link)[] };

const COMMONS_PORTRAIT = 'https://commons.wikimedia.org/wiki/File:Albert_Einstein_ETH-Bib_Portr_05937.jpg';
const SEDICI = 'https://sedici.unlp.edu.ar/handle/10915/2786';
const COMMONS_PRINTING = 'https://commons.wikimedia.org/wiki/File:Einstein,_on_the_electrodynamics_of_moving_bodies,_1905.jpg';

/* At a picture one short line (what, holder, mark), linked to its full line in the sources, where the record links
   stand. The full lines carry these ids. */
export const SRC_SCAN_ID = 'ae-src-scan';
export const SRC_PORTRAIT_ID = 'ae-src-portrait';
// the link keeps its full stop on its line
const SCAN_SHORT: Part[] = ['Annalen der Physik 17 (1905), p. 891. Scan: UNLP, SEDICI, ', { nowrap: [{ text: 'public domain', href: `#${SRC_SCAN_ID}` }, '.'] }];
const SCAN_FULL: Part[] = ['Annalen der Physik 17 (1905), p. 891. Scan: Physics Department Library, Universidad Nacional de La Plata ', { nowrap: ['(', { text: 'SEDICI', href: SEDICI }, ')'] }, ', Public Domain Mark.'];

/** The photograph at the patent office: its head beside the title under 1100 px, the whole in the margin from there. */
export const PATENT_OFFICE = SHOW_PATENT_OFFICE
  ? {
      head: [img('einstein-1905-patent-office-head-300.webp', 300, 400), img('einstein-1905-patent-office-head-450.webp', 450, 600)],
      whole: [img('einstein-1905-patent-office-600.webp', 600, 803), img('einstein-1905-patent-office-900.webp', 900, 1205)],
      alt: 'A black and white photograph of a young man with dark curly hair and a moustache, in a checked suit and a dark tie, sitting at a wooden desk with his right arm on it, looking past the camera.',
      cap: 'At the patent office in Bern, 1904 or 1905, where he worked when he wrote the relativity paper.',
      credit: ['ETH-Bibliothek Zürich, ', { nowrap: [{ text: 'Public Domain Mark', href: `#${SRC_PORTRAIT_ID}` }, '.'] }] as Part[],
      full: ['The photograph at the patent office in Bern: ETH-Bibliothek Zürich, Portr_05937, ', { text: 'Wikimedia Commons', href: COMMONS_PORTRAIT }, ', Public Domain Mark.'] as Part[],
    }
  : null;

/** Page 891 of 1905 as scanned, beside the passage it opens; no retouch, no colour change. The picture opens the
 *  largest cut. */
export const ANNALEN_PAGE = SHOW_ANNALEN_PAGE
  ? {
      beside: 'electrodynamics-opening',
      cuts: [img('annalen-1905-p891-page-600.webp', 600, 956), img('annalen-1905-p891-page-800.webp', 800, 1274), img('annalen-1905-p891-page-1044.webp', 1044, 1663)],
      alt: 'Page 891 of the Annalen der Physik, volume 17, 1905, as printed: the page number, the title “3. Zur Elektrodynamik bewegter Körper; von A. Einstein.”, a short rule, then the first paragraph and the start of the second, in small roman type, in German. The first sentence is the passage given here.',
      cap: 'The first page of the paper as printed. It opens with the sentence given here, though the print sets longer dashes and spaces out the name “Maxwells”. Lower down, a few words print heavy in this scan.',
      credit: SCAN_SHORT,
      full: SCAN_FULL,
    }
  : null;

/** The printed title of p. 891 and its rule, over the page's title at every width. */
export const ANNALEN_STRIP = SHOW_ANNALEN_PAGE
  ? {
      cuts: [img('annalen-1905-p891-name-417.webp', 417, 66), img('annalen-1905-p891-name-834.webp', 834, 133)],
      alt: 'The head of page 891 of the Annalen der Physik, 1905, as printed: the title “3. Zur Elektrodynamik bewegter Körper; von A. Einstein.” and a short rule under it.',
      cap: 'The paper on relativity as first printed.',
      credit: SCAN_SHORT,
    }
  : null;

/** A copy of the first printing, open at pp. 898 and 899: shown only while the page of 1905 is not. */
export const PRINTING_1905 = SHOW_PRINTING_1905
  ? {
      cuts: [img('annalen-1905-pp898-899-720.webp', 720, 608), img('annalen-1905-pp898-899-1080.webp', 1080, 911)],
      alt: 'A photograph of an old book lying open. Both pages are printed in German in small type, and the right page holds formulas set on lines of their own, with Greek letters.',
      cap: 'The first printing of 1905, open at pages 898 and 899, where the new time of a moving system is worked out.',
      credit: ['Photograph by NASA Universe, via ', { text: 'Wikimedia Commons', href: COMMONS_PRINTING }, ', ', { text: 'CC BY 2.0', href: 'https://creativecommons.org/licenses/by/2.0/' }, ', cropped. The library that owns the copy is not named.'] as Part[],
    }
  : null;

/** The way to every part, in the page's order. */
export const NAV: [string, string][] = [
  ['mass-and-energy', 'E = mc²'],
  ['really-his', 'Really his'],
  ['not-his', 'Not his'],
  ['relativity-1905', '1905'],
  ['the-1917-book', '1917'],
];
export const READING_LABEL = 'Our reading.';
export const KNOWN_AS = 'Known as';
export const KEY =
  'In each passage his German is set upright in Old Standard, and so are the page and section marks beside it. The rest around it is ours, set in Literata: the English reading, marked “Our reading.”, the glosses, the notes and the line under each reading that names its source.';
export const HIDE = { hide: 'Hide our readings and notes', show: 'Show our readings and notes' };

/** Words of his German glossed at the line: the passage's id, the word as he prints it, our gloss. */
export const GLOSSES: Record<string, [string, string][]> = {
  radium: [['Energieinhalt', 'energy content, all the energy a body holds']],
  'radiation-inertia': [['Trägheit', 'inertia, the way a body resists any change in its motion']],
  ether: [['Lichtäther', 'light ether, the medium that physics then supposed light to travel in, as sound travels in air']],
  simultaneity: [['Bezugskörper', 'body of reference, the body against which places and times are measured, here the embankment or the train']],
};

/** Our one reading of the law, after the last sentence of p. 641. */
export const CLAIM = {
  after: 'radiation-inertia',
  head: 'What the sentence claims',
  text: 'The sentence says that a body’s mass and the energy it holds go together. When a body gives off energy, as light or as heat, its mass falls, and when it takes energy in, its mass grows. In this paper he shows it for a body that sends out light in two opposite directions at once. Its mass falls by the energy it gives off, divided by the square of the speed of light. He wrote this as L/V², with L for the energy and V for the speed of light. E = mc² says the same in the letters used later. For the bodies of daily life the change is far too small to weigh. That is why he named the radium salts, whose energy changes a great deal, as a way to test it.',
};

export const DOOR_LABEL = 'Story 1 opens:';

const TYPE_LINE = 'His German, the titles of his works and this page’s title are set in Old Standard, a face of today that revives the modern roman common in books and journals around 1900.';
const GROUND_LINE = 'By day the ground follows a Sikkens RIJKS grey, a wall colour of the Rijksmuseum, close to the greys of the photograph of 1905. By night it is a warm black near the black of the print. The journal was printed in black, so the one warm ink that marks our words is our own.';
/** The colophon: its last sentence names what on the page is from 1905, so it follows the switches. */
export const COLOPHON = SHOW_ANNALEN_PAGE
  ? [
      `${TYPE_LINE} It is kin to the type of the Annalen der Physik, not the same type, as the scan of page 891 shows. Most of our words are set in Literata, also a face of today.`,
      `${GROUND_LINE} Apart from the scan of page 891, no letter on this page is from 1905.`,
    ]
  : [
      `${TYPE_LINE} It is kin to the type of the Annalen der Physik, not the same type. Most of our words are set in Literata, also a face of today.`,
      `${GROUND_LINE} ${SHOW_PRINTING_1905 ? 'Apart from the photograph of the book of 1905, no letter on this page is from 1905.' : 'No letter on this page is from 1905.'}`,
    ];
