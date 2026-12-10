// Wolfgang Amadeus Mozart's look: what is the figure's own on his page beside its colours (client/src/index.css) and
// its type (look.css): his pictures, each behind its rights switch, the key, our reading and our notes at the line,
// the door's tie, the credits, the colophon. Each sentence was read by a fact check before it went live; a new one
// needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source object. A picture shows only while its switch is true, and the page reads
   whole without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_SILHOUETTE = true; // Wien Museum, inv. 85689, CC0: the silhouette and the engraved name under it
export const SHOW_HAND = true; // BnF, MS-1548 (8), via Wikimedia Commons, public domain; every use names the BnF
export const SHOW_GERMAN = false; // his German beside the lead passage: no public-domain printing could be read

const P = `${MEDIA_URL}/images/mozart`;
const BNF = 'Bibliothèque nationale de France, département de la Musique, MS-1548 (8), via Wikimedia Commons, public domain.';
const BNF_SHORT = 'Bibliothèque nationale de France, MS-1548 (8).';
const WIEN_SHORT = 'Löschenkohl. Wien Museum, inv. 85689, CC0.';
const WIEN_RECORD = 'https://sammlung.wienmuseum.at/en/object/154613-wolfgang-amadeus-mozart-1756-1791-komponist/';
const BNF_RECORD =
  'https://commons.wikimedia.org/wiki/File:Don_Juan_-_Mozarts_eigene_Handschrift._8_(manuscrit_autographe)_-_btv1b550024969_(05_of_18).jpg';

export type Img = { src: string; width: number; height: number };
export type Pic = Img & { alt: string };
const img = (name: string, width: number, height: number): Img => ({ src: `${P}/${name}`, width, height });

/** The passage that opens the page, set large under its letter's head, and the part his whole page stands in. */
export const FIRST = 'i-cannot-write-poetically-for';
export const HAND_AFTER = 'vienna';
/** His engraved name closes his own words, after this part and before the lines that are not his. */
export const END_AFTER = 'reported';

/** The silhouette of about 1786, beside the title. He faces left, so he stands at the right and looks at his words. */
export const SILHOUETTE = SHOW_SILHOUETTE
  ? {
      narrow: img('shadow-240.webp', 240, 389),
      wide: img('shadow-440.webp', 440, 713),
      alt: 'A printed silhouette on buff paper: the head and shoulders of a man in black profile, facing left, his hair tied at the nape with a bow, a ruffled jabot at his chest, inside a double ruled frame. Below it, in engraved script: Wolfg: Amade Mozart.',
      cap: 'His silhouette, about 1786, made in his lifetime.',
      credit: WIEN_SHORT,
    }
  : null;

/** His name as engraved under the silhouette. */
export const NAME = SHOW_SILHOUETTE
  ? {
      pic: img('shadow-name-640.webp', 640, 100),
      alt: 'A cut from the foot of the silhouette print: the name Wolfg: Amade Mozart in engraved script, between ruled lines.',
      cap: 'Here Mozart’s own words end. His name, as engraved under the silhouette of about 1786.',
      credit: WIEN_SHORT,
    }
  : null;

/** His tones under the first passage: the opening of the page of 1788, edge to edge on a phone. */
export const HAND_OPENING = SHOW_HAND
  ? {
      narrow: img('hand-opening-716.webp', 716, 380),
      wide: img('hand-opening-wide-1724.webp', 1724, 649),
      wideSmall: img('hand-opening-wide-1040.webp', 1040, 392),
      alt: 'A cut from a handwritten score in brown-black ink on ruled staves. Above the first staff: Andantino sostenuto. In the left margin the names 2 Violini and Viola. Then the first bars of music.',
      cap: 'His tones, in his hand, 1788. Above the staves he writes the tempo, Andantino sostenuto, and in the margin the names of the parts.',
      credit: BNF_SHORT,
    }
  : null;

/** Close cuts of the page of 1788, each beside the letter it answers (by passage id). A wide one runs under the
    passage from 1280 px, the others stand with the notes. */
export type Aside = { pic: Img; widePic?: Img; wide: boolean; alt: string; cap: string; toPage: boolean; credit: string };
export const HAND_ASIDES: Record<string, Aside> = SHOW_HAND
  ? {
      'she-will-never-master-what': {
        pic: img('hand-time-716.webp', 716, 194),
        wide: false,
        alt: 'A cut from the same handwritten score: the names 2 Violini in the margin, a treble clef, one sharp, then the figures 2 over 4 and the first notes.',
        cap: 'Time, in his hand: the 2 over 4 at the head of the violins’ staff, on the page of 1788.',
        toPage: false,
        credit: BNF_SHORT,
      },
      'you-may-easily-believe-that': {
        pic: img('hand-tempo-716.webp', 716, 191),
        wide: false,
        alt: 'A cut from the same handwritten score: the words Andantino sostenuto, underlined, written over the first staff.',
        cap: 'A tempo in his hand: Andantino sostenuto, over the first staff of the page of 1788.',
        toPage: false,
        credit: BNF_SHORT,
      },
      'don-t-forget-my-wish': {
        pic: img('hand-voice-near-716.webp', 716, 198),
        widePic: img('hand-voice-1200.webp', 1200, 246),
        wide: true,
        alt: 'A cut from the same handwritten score: one staff, marked D: Ottavio in the margin, with words written under the notes, beginning Dalla sua pace.',
        cap: 'Ten years on, an Italian opera in his hand: Don Ottavio’s line in Don Giovanni, the words Dalla sua pace written under the notes. Mozart entered the opera in his own catalogue as an opera buffa.',
        toPage: true,
        credit: BNF_SHORT,
      },
    }
  : {};

/** The whole page in his hand, in the Vienna part, with its three-part caption and the later hand's note shown close. */
export const HAND_PAGE = SHOW_HAND
  ? {
      narrow: img('hand-page-760.webp', 760, 567),
      wide: img('hand-page-1180.webp', 1180, 881),
      full: img('hand-page-2000.webp', 2000, 1493),
      head: 'A page in his hand, Vienna, 1788',
      alt: 'A page of a handwritten full score, in brown-black ink on ruled staves. At the top left: Disingannarla io voglio, o Vendicarla. Above the first staff: Andantino sostenuto. In the left margin the parts are named: 2 Violini, Viola, 1 Flauto, 2 Oboe, 2 Fagotti, 2 Corni in G, D: Ottavio, Bassi. Under the staff of the voice: Dalla sua pace la mia dipende, quel che a lei piace vita mi rende, quel che le in. At the top right, in another hand: von Mozart und eigne Handschrift, 24 April 1788. At the foot a library stamp: Conservatoire de Musique, Bibliothèque, 29953.',
      cap: [
        'The first page of Don Ottavio’s aria Dalla sua pace, which Mozart wrote for the first Vienna production of Don Giovanni in 1788. He names the parts down the left margin, from 2 Violini to Bassi, and writes the singer’s words under the staff of D. Ottavio.',
        'The note at the top right, “von Mozart und eigne Handschrift” (by Mozart, and in his own hand) and “24 April 1788”, is in a later hand. The library’s catalogue gives it without naming its writer. 24 April 1788 is the date given for the writing of the aria.',
        'None of the letters quoted here is shown. This is a page of music in the same hand.',
      ],
      later: {
        ...img('hand-later-note-716.webp', 716, 132),
        alt: 'A cut from the top right of the page, in a different hand: von Mozart und eigne Handschrift, and under it 24 April 1788.',
      },
      credit: BNF,
    }
  : null;

/** The way to the whole page, from the captions that point at it. */
export const TO_PAGE = 'The whole page';

/** The head's lede: on a phone only its first part, so his first words stand on the first screen. */
export const LEDE = { lede: 'Twenty passages of his own words', more: ', most of them from letters to his father', link: 'All twenty' };
/** One key for each mode: the inks change with the device's setting. */
export const KEY = {
  day: 'Black is Mozart, in his translators’ English. Brown is ours.',
  night: 'Pale is Mozart, in his translators’ English. Tan is ours.',
};
export const FIRST_PLACE = 'In its place among the twenty';
export const DOOR_TIE = (title: string) =>
  `He says he can speak by tones. The first of the twelve stories is called ${title}, and it begins:`;

export const LABELS = {
  twenty: 'The twenty',
  reading: 'Our reading',
  pictures: 'The pictures',
  type: 'The type and the colours',
};
export const HIDE = { hide: 'Hide our notes', show: 'Show our notes' };

export const READING =
  'In 1777 Mozart, aged twenty-one, gave up his post at the Salzburg court. In September he set out to find a better one, with his mother beside him. The letters from Augsburg and Mannheim speak of the organ and of a child who cannot keep time, and they are full of plans, above all for an opera, Italian and serious. In Paris the plans sour. He takes little pleasure in anything there, and on 3 July 1778 his mother dies. From Vienna, where he settled in 1781, he writes of Germany as a fatherland that may not accept him. The wish from Mannheim came true in 1781 with Idomeneo, an Italian opera seria. Don Giovanni, first given in 1787, is in Italian, and Mozart entered it in his own catalogue as an opera buffa, a comic opera.';

/** Our notes at the line, by passage id: the words of his they explain (each must stand in the passage), then ours. */
export const GLOSS: Record<string, [string | null, string][]> = {
  'don-t-forget-my-wish': [['seria, buffa', 'opera seria is the serious kind of Italian opera, opera buffa the comic kind.']],
  'i-am-a-composer-and': [
    ['Kapellmeister', 'the leader of a Kapelle, the company of musicians at a court, as at the Prince-Archbishop’s court in Salzburg.'],
  ],
  'mourn-with-me-this-has': [
    ['my mother', 'Anna Maria Mozart had travelled with him from Salzburg. She fell ill in Paris and died there on 3 July 1778.'],
  ],
  'for-i-assure-you-that': [
    [
      'the Archbishop',
      'Hieronymus Colloredo, the Prince-Archbishop who ruled Salzburg. Mozart had left his service in 1777. A post as court organist and concertmaster at Salzburg was now on offer.',
    ],
  ],
  'i-answered-my-fatherland-has': [
    [null, 'In June 1781 Mozart had been dismissed from the Archbishop’s service. He settled in Vienna as a freelance performer and composer.'],
  ],
  'i-have-spared-neither-care': [['Prague', 'Don Giovanni was first performed there on 29 October 1787.']],
};

/** The pictures' full credits at the page's end, each with its record linked. */
export const CREDITS = [
  SHOW_SILHOUETTE && {
    before: 'The silhouette: Löschenkohl, about 1786, with Mozart’s name engraved under it.',
    link: 'Wien Museum, inv. 85689',
    href: WIEN_RECORD,
    after: 'CC0.',
  },
  SHOW_HAND && {
    before: 'The page of music: Bibliothèque nationale de France, département de la Musique, MS-1548 (8), via',
    link: 'Wikimedia Commons',
    href: BNF_RECORD,
    after: 'public domain.',
  },
].filter((c): c is { before: string; link: string; href: string; after: string } => Boolean(c));

export const COLOPHON = [
  `Mozart’s words and the printed heads of the letters are set in Libre Caslon Text, and so are our words, the short notes in its italic. It is a face of today, drawn after the hand-lettered American Caslons of the 1960s, which follow the types of William Caslon. It is not a Viennese type, and no letter here was cast in Mozart’s Vienna. The face is used under the SIL Open Font License.${SHOW_HAND && SHOW_SILHOUETTE ? ' His hand and the engraved name under the silhouette are shown only as pictures.' : ''}`,
  'The grey wall is the house’s own. The black of his words is read from the silhouette of about 1786. The brown of ours is read from the lighter strokes of his ink on the page of 1788. At night the ground is the silhouette’s black, his words take the paper of his page, and ours take the buff of the silhouette’s card.',
];
