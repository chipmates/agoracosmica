// Gandhi's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each behind its rights switch, our marks and notes at the passage, the key, the door's
// lines, the colophon (fact-checked, mends in).
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source file. A picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_INDIAN_OPINION = true; // Wikimedia Commons, public domain (Indian Opinion, 12 November 1913)
export const SHOW_PLATE = false; // off: one fact on the 1914 printing is open (a photographer's name beside the plate)
export const SHOW_WRAPPER = true; // Wikimedia Commons, public domain (the Michigan copy, digitized by Google)
export const SHOW_PARIS_PAGE = true; // Wikimedia Commons, public domain (BnF; the report signed by Andrée Viollis)

const P = `${MEDIA_URL}/images/gandhi`;

type Run = string | { lang: string; text: string };
export type Picture = {
  src: string;
  srcset?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  cap: string | Run[];
  credit: string;
};

/** The head of Indian Opinion, 12 November 1913: the opening band below 1100 px. Never the passage's issue. */
export const PAPER_HEAD: Picture | null = SHOW_INDIAN_OPINION
  ? {
      src: `${P}/indian-opinion-1913-11-12-head-294.webp`,
      width: 294,
      height: 110,
      alt: 'The printed head of a newspaper. In large black letter: Indian Opinion. Under it a line in Gujarati script, then in capitals: PUBLISHED WEEKLY IN ENGLISH AND GUJARATI. Between rules: No. 45, Vol. XI. Wednesday November 12th, 1913.',
      cap: 'The head of his weekly on 12 November 1913. The passage ran in it three months earlier, on 9 August.',
      credit: '',
    }
  : null;

/** The whole front page of the same issue, with the first read. It follows the same switch as the head. */
export const PAPER_PAGE: Picture | null = SHOW_INDIAN_OPINION
  ? {
      src: `${P}/indian-opinion-1913-11-12-page-294.webp`,
      width: 294,
      height: 480,
      alt: 'A whole newspaper front page. Its head, in large black letter: Indian Opinion, with a line in Gujarati script under it and, in capitals, PUBLISHED WEEKLY IN ENGLISH AND GUJARATI. Between rules: No. 45, Vol. XI. Wednesday November 12th, 1913. The headline: A WEEK OF EXCITEMENT. Below it two columns of small print in English with a rule between them.',
      cap: 'Indian Opinion, the weekly Gandhi ran in South Africa: the front page of 12 November 1913. Under the title stands a line in Gujarati, then “Published weekly in English and Gujarati”. This is not the issue of the passage. The passage ran in this paper, in Gujarati, three months earlier, on 9 August 1913. We have no picture of that page.',
      credit: 'This page and the cut of its head: Wikimedia Commons, public domain. Shown at the size of the file.',
    }
  : null;

/** Gandhi as a satyagrahi, the plate in Doke's book of 1925, taken from the Golden Number of 1914: whole. */
export const PLATE: Picture | null = SHOW_PLATE
  ? {
      src: `${P}/gandhi-plate-1925-560.webp`,
      srcset: `${P}/gandhi-plate-1925-560.webp 560w, ${P}/gandhi-plate-1925-720.webp 720w`,
      sizes: '(min-width: 1100px) 250px, (min-width: 600px) 416px, calc(100vw - 40px)',
      width: 560,
      height: 786,
      alt: 'A printed photograph in brown tones. A man with a shaven head stands facing the camera in a long white tunic over a white cloth, a bag on a strap across his chest, a long staff in his right hand.',
      cap: 'Gandhi in South Africa as a satyagrahi, one who resists injustice without violence, about 1913 or 1914, close to the time of the passage. He holds a long staff and carries a bag on a strap. The photograph was printed in the Golden Number of Indian Opinion in 1914. This copy is the plate in the German edition of Joseph Doke’s book on Gandhi, 1925, taken from the Golden Number.',
      credit: 'The photographer is unknown. Wikimedia Commons, public domain.',
    }
  : null;

/** The same plate cut to the upper body, beside the title below 1100 px. Its credit stands at the whole plate. */
export const PLATE_UPPER: Picture | null = SHOW_PLATE
  ? {
      src: `${P}/gandhi-plate-1925-upper-240.webp`,
      srcset: `${P}/gandhi-plate-1925-upper-240.webp 240w, ${P}/gandhi-plate-1925-upper-360.webp 360w`,
      sizes: '(min-width: 600px) 170px, 112px',
      width: 240,
      height: 326,
      alt: 'A printed photograph in brown tones, cut to the upper body. A man with a shaven head faces the camera in a long white tunic, a strap across his chest, a long staff in his right hand.',
      cap: 'Gandhi, about 1913 or 1914.',
      credit: '',
    }
  : null;

/** The wrapper of The Great Trial, Madras 1922: where the box and the colours come from. */
export const WRAPPER: Picture | null = SHOW_WRAPPER
  ? {
      src: `${P}/great-trial-wrapper-1922-260.webp`,
      srcset: `${P}/great-trial-wrapper-1922-260.webp 260w, ${P}/great-trial-wrapper-1922-520.webp 520w`,
      sizes: '(min-width: 1100px) 250px, 220px',
      width: 260,
      height: 374,
      alt: 'The brown paper wrapper of a booklet, printed in black: THE GREAT TRIAL OF MAHATMA GANDHI & Mr. BANKER. In its middle a box ruled in black, headed MESSAGE for INDIA and closed by STRIVE ON. At the foot: GANESH & CO., Publishers, Madras. The wrapper is torn at the foot and at one corner, and a paler paper shows there. A library label, a shelf mark and a yellow dot were added later.',
      cap: 'The paper wrapper of The Great Trial of Mahatma Gandhi & Mr. Banker, a booklet on his trial at Ahmedabad on 18 March 1922, published by Ganesh & Co., Madras, the same year. The ruled box around the passage follows the box in its middle, a heading set into the upper rule and a closing line into the lower. Every colour on this page is read from this wrapper, except the two lightest letter colours by night. The ground by day is the paler paper that shows where it is torn.',
      credit: 'The University of Michigan’s copy, digitized by Google, via Wikimedia Commons, public domain. The scan’s margins are cut. The label, the shelf mark and the dot are a library’s.',
    }
  : null;

const PARIS_CREDIT =
  'Bibliothèque nationale de France, via Wikimedia Commons, public domain. The report is signed by Andrée Viollis. The paper names no photographer.';

/** Le Petit Parisien, 16 April 1930: the report from Gandhi's camp, beside "Did he ever say it?". */
export const PARIS_PAGE: Picture | null = SHOW_PARIS_PAGE
  ? {
      src: `${P}/le-petit-parisien-1930-04-16-gandhi-700.webp`,
      srcset: `${P}/le-petit-parisien-1930-04-16-gandhi-700.webp 700w, ${P}/le-petit-parisien-1930-04-16-gandhi-1000.webp 1000w`,
      sizes: '(min-width: 1100px) 464px, (min-width: 600px) 416px, calc(100vw - 40px)',
      width: 700,
      height: 639,
      alt: 'Part of a French newspaper front page. Above: LE “PETIT PARISIEN” AUX INDES. The headline: AU CAMP DE GANDHI. Beside a photograph, in italics: “NOUS VAINCRONS PAR LA DOUCEUR”, dit à ses fidèles l’apôtre de l’Indépendance. The photograph shows an old man with round glasses, bare to the waist, sitting on the ground at a spinning wheel. Under it: GANDHI DEVANT SON ROUET.',
      cap: [
        'A saying given as his in print while he lived. Le Petit Parisien, Paris, 16 April 1930, reports from Gandhi’s camp. Beside the photograph it gives words as his, in quotation marks: ',
        { lang: 'fr', text: '“Nous vaincrons par la douceur”' },
        ', we shall win by gentleness. Under the photograph: ',
        { lang: 'fr', text: '“Gandhi devant son rouet”' },
        ', Gandhi at his spinning wheel.',
      ],
      credit: PARIS_CREDIT,
    }
  : null;

/** The photograph on that front page, cut from the same file to the upper body: his likeness while the plate is
    off, beside the title below 1100 px (capShort) and in the plate's place from 1100 px (cap and credit). */
export const PHOTO_1930: (Picture & { capShort: string }) | null = SHOW_PARIS_PAGE
  ? {
      src: `${P}/le-petit-parisien-1930-04-16-photo-240.webp`,
      srcset: `${P}/le-petit-parisien-1930-04-16-photo-240.webp 240w, ${P}/le-petit-parisien-1930-04-16-photo-360.webp 360w, ${P}/le-petit-parisien-1930-04-16-photo-520.webp 520w`,
      width: 240,
      height: 326,
      alt: 'A newspaper photograph in grey, cut to the upper body: an old man with round glasses, bare to the waist, his head bowed.',
      capShort: 'Gandhi, printed in Paris in 1930.',
      cap: 'Gandhi at his spinning wheel, cut from the photograph in Le Petit Parisien, Paris, 16 April 1930. The report around it stands further down.',
      credit: PARIS_CREDIT,
    }
  : null;

/** His likeness: beside the title below 1100 px, and in the first read's left column from 1100 px. */
export const FACE: Picture | null = PLATE_UPPER ?? (PHOTO_1930 ? { ...PHOTO_1930, cap: PHOTO_1930.capShort, credit: '' } : null);
export const FACE_SIZES = '(min-width: 600px) 170px, 112px';
export const SIDE: Picture | null = PLATE ?? PHOTO_1930;
export const SIDE_SIZES = '(min-width: 1100px) 250px, (min-width: 600px) 416px, calc(100vw - 40px)';
/** The plate stands below 1100 px too; the cut of the 1930 photograph only in the plate's place from 1100 px, since
    its whole page stands further down. */
export const SIDE_IS_PLATE = PLATE !== null;

/** The line set into the box's lower rule: {volume} and {page} come from the data module. */
export const BOX_FOOT = 'Collected Works, vol. {volume}, p. {page}';
/** Our line under one sentence of the passage: from these words to the next full stop. */
export const NEAR = { from: 'If we could change ourselves', to: '.' };
export const LEGEND =
  'The line under one sentence is ours. It marks the sentence closest to the saying. The dotted lines mark words explained here.';
/** The glossed words, each named by its first place in the data's passage and cut from it, never typed. */
export const GLOSSES = [
  { word: 'but', nth: 1, gloss: 'only, nothing more than' },
  { word: 'tendencies', nth: 1, gloss: 'leanings, the ways people and things are inclined to go' },
  {
    word: 'the divine mystery supreme',
    nth: 1,
    gloss: 'the greatest mystery of God. “Supreme” stands after its noun, an older English word order',
  },
];
export const GLOSS_NOTE = 'These notes explain the English of the translation of 1964, not Gandhi’s Gujarati.';
export const HIDE_NOTES = { on: 'Hide our notes', off: 'Show our notes' };
/** At the passage: the original and why it is not shown. */
export const ORIGINAL =
  'Gandhi wrote this in Gujarati, for Indian Opinion of 9 August 1913. The Gujarati page is not shown here: we have not yet seen it ourselves.';
/** The key: whose words are whose. */
export const KEY =
  'Gandhi’s words stand in the ruled box, in the strongest ink. Quoted words stand in quotation marks. Everything else is ours, in a softer ink: our running text in this plainer face, our notes in italics.';
/** The door: {year}, {place}, {age} and {title} come from story 1's own data. */
export const DOOR_TIE = 'The passage is from 1913. The first of his twelve stories begins in {year}, in {place}, when he is {age}:';
export const DOOR_SOURCE = 'The first sentence of story 1, {title}.';
/** Listen: the live page has none, and this look adds none. */
export const LISTEN = null;
/** The colophon, one paragraph per line. */
export const COLOPHON: string[] = [
  'Set in Old Standard, a face of today drawn after the modern romans of books printed around 1900, and in Literata, a reading face of today. Neither is the type of Indian Opinion or of the Madras booklets. Only the pictures show letters of Gandhi’s time.',
  'Every colour is read from one object, the paper wrapper of The Great Trial, shown on this page, except the two lightest letter colours by night, read from the paper of the 1925 plate. The ground by day is the paler paper at its tears, the ground by night its brown. The double rules follow the rules around the date in the head of Indian Opinion.',
  'The pictures are scans of printed pages, each named where it stands. Most are cut or made smaller, none is made larger. The scan of Indian Opinion is black and white, and its white is the scanner’s, not the paper’s. By day it takes the colour of the page. By night the two newspaper scans are dimmed. Nothing else is changed.',
];
