// Galileo's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each behind its rights switch, the rows of his book as dividers, our lines, the colophon.
// Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per picture. A picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_MOON_PAGE = true; // Houghton Library, *IC6.G1333.610s, via Wikimedia Commons: free for any use, credit at it
export const SHOW_TITLE_PAGE = true; // Houghton Library, *IC6.G1333.610sa, via Wikimedia Commons: the same terms
export const SHOW_JUPITER_PAGE = false; // University of Oklahoma Libraries, via Wikimedia Commons: off until a person reads its terms page
export const SHOW_DIALOGO_FRONTISPIECE = true; // The Metropolitan Museum of Art, 1986.1180.586, CC0

const P = `${MEDIA_URL}/images/galileo`;

/** The Moon page of the Sidereus Nuncius, 1610: its two Moons side by side below 1100 px, the whole leaf from 1100 px. */
export const MOON_PAGE = SHOW_MOON_PAGE
  ? {
      upper: { small: { src: `${P}/moon-upper-s-360.webp`, width: 360, height: 360 }, large: { src: `${P}/moon-upper-520.webp`, width: 520, height: 520 } },
      lower: { small: { src: `${P}/moon-lower-s-360.webp`, width: 360, height: 360 }, large: { src: `${P}/moon-lower-520.webp`, width: 520, height: 520 } },
      leaf: { src: `${P}/moon-leaf-800.webp`, width: 800, height: 1179 },
      alt: 'Two round pictures of the Moon, printed in black, each half lit and half dark. The line between light and dark is ragged, round hollows lie along it, and small bright points stand in the dark half.',
      leafAlt: 'A whole page of an old printed book with two round pictures of the Moon, one above the other, each half lit and half dark. The line between light and dark is ragged, round hollows lie along it, and small bright points stand in the dark half.',
      cap: 'The Moon as it was printed in his Sidereus Nuncius, Venice 1610. The line between light and dark is ragged, and bright points stand in the dark half.',
      credit: '*IC6.G1333.610s, Houghton Library, Harvard University, public domain.',
    }
  : null;

/** The title page of the same book, 1610: a band of its first lines below 1100 px, its head from 1100 px, its last lines at the foot. */
export const TITLE_PAGE = SHOW_TITLE_PAGE
  ? {
      band: { src: `${P}/title-band-720.webp`, width: 720, height: 158 },
      head: { src: `${P}/title-head-720.webp`, width: 720, height: 364 },
      imprint: { src: `${P}/title-imprint-720.webp`, width: 720, height: 77 },
      alt: 'The head of a printed title page, its lines centred. In roman capitals, each line smaller than the last: SIDEREVS, NVNCIVS, then MAGNA, LONGEQVE ADMIRABILIA.',
      cap: 'The first lines of its title page.',
      imprintAlt: 'Two printed lines from the foot of a title page. In roman: VENETIIS, Apud Thomam Baglionum. M DC X. Under a rule, in italic: Superiorum Permissu, & Privilegio.',
      imprintCap: 'The last lines of the same title page give the place and the year: VENETIIS, Venice, and M DC X, 1610.',
      credit: '*IC6.G1333.610sa, Houghton Library, Harvard University, public domain.',
    }
  : null;

/** Page 23 of the same book: two of its rows of Jupiter and the four moons, with the Latin between them. */
export const JUPITER_PAGE = SHOW_JUPITER_PAGE
  ? {
      rows: { src: `${P}/jupiter-rows-760.webp`, width: 760, height: 485 },
      alt: 'Part of a printed page in Latin. Between the lines of text stand two rows of signs: a ring with small stars to its left and right, the abbreviation Ori. at the left end and Occ. at the right end. In the second row the stars stand in other places than in the first.',
      cap: 'Page 23 of the same book. Jupiter is the ring, its moons are the stars, from east (Ori.) to west (Occ.). Rows of this page, set in type, divide the parts below. From row to row the stars have moved.',
      paper: 'The paper looks cooler here than on the Moon page. It is another copy, in another library’s photograph.',
      credit: 'History of Science Collections, University of Oklahoma Libraries, via Wikimedia Commons, public domain.',
    }
  : null;

/** The frontispiece of the Dialogo, Florence 1632, etched by Stefano della Bella. */
export const DIALOGO_FRONTISPIECE = SHOW_DIALOGO_FRONTISPIECE
  ? {
      small: { src: `${P}/dialogo-frontispiece-s-560.webp`, width: 560, height: 793 },
      large: { src: `${P}/dialogo-frontispiece-760.webp`, width: 760, height: 1076 },
      alt: 'An etched title picture. Under a draped cloth that carries a crown and the words DIALOGO di GALILEO GALILEI LINCEO, three bearded men in long robes stand talking on a shore, with ships behind them. The man in the middle holds a sphere of rings.',
      cap: 'The book the abjuration speaks of is his Dialogo, printed in Florence in 1632. This is its frontispiece, etched by Stefano della Bella. Names are written on the robes, in part: TOLO on the man in the middle, for Ptolemy, and NIC. COP on the man at the right, for Copernicus.',
      credit: 'The Metropolitan Museum of Art, New York, 1986.1180.586, via Wikimedia Commons, public domain (CC0).',
    }
  : null;

/** The dividers: four rows of page 23, each sign's centre as a share of the line from the left of "Ori." to the right
 *  of "Occ.", measured on the scan. j is Jupiter (the ring), s a moon (a star), s-small the small star of row 2. */
export const ROWS: { at: number; kind: 'j' | 's' | 's-small' }[][] = [
  [{ at: 24.4, kind: 's' }, { at: 32.3, kind: 'j' }, { at: 43.1, kind: 's' }, { at: 78.9, kind: 's' }],
  [{ at: 27, kind: 's' }, { at: 37.7, kind: 's-small' }, { at: 43.8, kind: 'j' }, { at: 60.6, kind: 's' }, { at: 78.8, kind: 's' }],
  [{ at: 32.4, kind: 's' }, { at: 36.6, kind: 's' }, { at: 47, kind: 'j' }, { at: 64.1, kind: 's' }, { at: 73.4, kind: 's' }],
  [{ at: 34.7, kind: 's' }, { at: 46.6, kind: 'j' }, { at: 61.3, kind: 's' }],
];

/** The key, one sentence on what is quoted for each page, then whose the rest is. */
export const KEY = {
  eppur: 'Words in quotation marks, in roman type beside a rule at the left, and the Italian of the oath are quoted, each with its source. The rest is ours, and our notes are in italics.',
  quotes: 'Words in quotation marks or in roman type beside a rule at the left are quoted. The rest is ours, and our notes are in italics.',
};

/** Our reading in "What it means". {it} and {en} take the data's siMuova and siMuovaEnglish. */
export const READING = 'The “it” is the Earth. In 1633 the Roman Inquisition made Galileo give up under oath the opinion that the Sun stands still at the centre of the world and that the Earth moves. The legend lets him take the oath back in three words, under his breath. No record of the trial has them, and the oldest known print of the story is from 1757, 124 years later. Yet the legend did not invent its verb. The oath he signed names what he had to give up: “{it}”, {en}. The opinion he was made to curse holds the verb the legend gives back to him.';
export const PAINTING_NOTE = 'This part has no picture. Where the painting is today is not known, and no photograph of it is ours to show.';
export const OATH_HOW = 'With each passage stands our plain English, not a published translation. The division into passages is ours.';
export const MARK_NOTE = 'The rule under “si muova” and under “it moves” is ours. It marks the legend’s verb.';
/** The door: {title} takes story 1's title from the door's own data. */
export const DOOR_TIE = 'The legend belongs to 1633. The first of his twelve stories begins some sixty years earlier, in his father’s house:';
export const DOOR_SOURCE = 'The first sentence of story 1, {title}, written with AI from the sources.';
export const RETURN_BEGIN = 'Begin with story 1';

/** The oath in ten passages: where each begins in the data's Italian, and our English for the seven the data does not
 *  translate (null: the data's own English, in its order). The Italian itself is never typed here. */
export const OATH_PASSAGES: { from: string | null; ours: string | null }[] = [
  { from: null, ours: null },
  { from: 'Ma perchè da questo S. Off.o', ours: 'But this Holy Office had ordered me by a formal precept to give up altogether the false opinion that the sun is the centre of the world and does not move, and that the earth is not the centre of the world and that it moves, and not to hold, defend or teach the said false doctrine in any way, in speech or in writing.' },
  { from: 'e dopo d’essermi notificato', ours: 'After I had been told that this doctrine is contrary to Holy Scripture, I wrote and had printed a book in which I treat the same doctrine, already condemned, and bring reasons of great force in its favour, without giving any solution.' },
  { from: 'sono stato giudicato', ours: 'For this I have been judged vehemently suspected of heresy, that is, of having held and believed that the sun is the centre of the world and stands still, and that the earth is not the centre and that it moves.' },
  { from: 'Pertanto, volendo', ours: null },
  { from: 'e giuro che per l’avvenire', ours: 'And I swear that in future I will never again say or assert, in speech or in writing, such things as could bring a like suspicion on me. If I come to know any heretic, or anyone suspected of heresy, I will denounce him to this Holy Office, or to the Inquisitor or Ordinary of the place where I am.' },
  { from: 'Giuro anco e prometto', ours: 'I also swear and promise to fulfil and keep in full all the penances that this Holy Office has laid or will lay on me. If I break any of these promises and oaths of mine, which God forbid, I submit to all the pains and punishments that the sacred canons and other general and particular laws lay down against such offenders.' },
  { from: 'Così Dio m’aiuti', ours: 'So help me God and these His holy Gospels, which I touch with my own hands.' },
  { from: 'Io Galileo Galilei sodetto', ours: 'I, the said Galileo Galilei, have abjured, sworn, promised and bound myself as above. In witness of the truth I have signed this paper of my abjuration with my own hand and recited it word for word, in Rome, in the convent of the Minerva, on this day, 22 June 1633.' },
  { from: 'Io Galileo Galilei ho abiurato come di sopra', ours: null },
];

/** The colophon: one paragraph per line, its sentences in order. A sentence marked pictures stands only while at
 *  least one picture shows. */
export const COLOPHON: { text: string; pictures?: true }[][] = [
  [
    { text: 'Set in EB Garamond, a face of today drawn after a type specimen of 1592 that shows Claude Garamond’s roman and Granjon’s italic.' },
    { text: 'Only the pictures show letters of Galileo’s time.', pictures: true },
  ],
  [
    { text: 'The colours of the ink, the shading and the paper are measured on the Houghton Library’s scan of the Moon page.' },
    { text: 'The grey ground and the one second colour are the house’s.' },
  ],
  [{ text: 'The rows of stars are set in type after page 23 of the Sidereus Nuncius, each sign at the place measured on the scan.' }],
  [
    { text: 'The pictures are photographs of real copies, each named where it stands.', pictures: true },
    { text: 'They are cut and scaled, nothing else.', pictures: true },
  ],
];
/** Whether any picture shows on his pages. */
export const ANY_PICTURE = SHOW_MOON_PAGE || SHOW_TITLE_PAGE || SHOW_JUPITER_PAGE || SHOW_DIALOGO_FRONTISPIECE;
