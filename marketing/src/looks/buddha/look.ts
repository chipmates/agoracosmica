// The Buddha's look: what is the figure's own on his pages beside its colours (client/src/index.css) and its type
// (look.css): his pictures, each behind its rights switch, the credits, our sentences on the Dhammapada page and the
// colophon (each checked against its sources).
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per source file. A picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit, its stop on the road and its row in Sources go with it. */
export const SHOW_LUMBINI = true; // Wikimedia Commons, CC BY 2.0: credit and licence link at the picture
export const SHOW_MUELLER_1881 = true; // Wikimedia Commons, public domain (the University of Michigan Library's copy)
export const SHOW_BNF_BARK = true; // Wikimedia Commons, public domain; the BnF asks a non-commercial user to name it
export const SHOW_TOKYO_BIRTH = true; // Wikimedia Commons, CC0
export const SHOW_KUTHODAW = true; // Wikimedia Commons, CC BY 2.0: credit and licence link at the picture

const B = `${MEDIA_URL}/images/buddha`;

/** A run of text with links in it: a credit, a source row. */
export type Part = string | { label: string; href: string };
export const CC_BY_2: Part = { label: 'CC BY 2.0', href: 'https://creativecommons.org/licenses/by/2.0/' };

export type Img = { src: string; width: number; height: number };
export type Thing = {
  key: 'stone' | 'bark' | 'schist' | 'marble' | 'print';
  when: string;
  what: string;
  img: Img;
  thumb: Img;
  thumbAlt: string;
  alt: string;
  cap: string;
  short: string;
  credit: Part[];
  file: string;
  source: Part[];
};

const LUMBINI_FILE = 'https://commons.wikimedia.org/wiki/File:Lumbini_inscription_(complete).jpg';
const SBE_FILE = 'https://commons.wikimedia.org/wiki/File:The_sacred_books_of_the_East_(IA_1922707.0010.001.umich.edu).pdf';
const thumb = (name: string): Img => ({ src: `${B}/${name}.webp`, width: 144, height: 144 });

/** The pillar's line as a crop, the band on a phone and the line from 700 px; the credit stands at it at every width. */
export const STONE_CREDIT: Part[] = ['Photograph (cropped): Photo Dharma and Charlie Phillips, via Wikimedia Commons, ', CC_BY_2, '.'];
export const STONE = SHOW_LUMBINI
  ? {
      band: { src: `${B}/stone-band-780.webp`, width: 780, height: 307 },
      line: { src: `${B}/stone-line-1600.webp`, width: 1600, height: 211 },
      bandAlt: 'A photograph of brown polished stone with a line of angular letters cut into it. A short rule is set under two of them.',
      lineAlt: 'A photograph of brown polished stone with one line of angular letters cut into it, in three groups. A short rule is set under two letters of the middle group.',
    }
  : null;

/** Müller's first page of the verses: whole (beside chapter I from 1020 px, and in the list) and its head (below that). */
export const PRINT_1881 = SHOW_MUELLER_1881
  ? {
      page: { src: `${B}/sbe-1881-p65-page-720.webp`, width: 720, height: 1177 },
      head: { src: `${B}/sbe-1881-p65-head-760.webp`, width: 760, height: 620 },
      credit: ['The University of Michigan Library’s copy, via Wikimedia Commons, public domain.'] as Part[],
      cap: 'The first page of the verses as printed in Oxford in 1881. Under verse 1 stands Müller’s own note, which begins: “Dharma, though clear in its meaning, is difficult to translate.” The scan is black and white, so the ground behind it is ours and not its paper.',
      capShort: 'Verse 1 as it was printed in Oxford in 1881, and under the rule the start of Müller’s own note. The scan is black and white, so the ground behind it is ours and not its paper.',
      whole: 'The whole page, with Müller’s note',
      headAlt: (v1: string) => `A printed page of 1881. At its head DHAMMAPADA, then CHAPTER I, THE TWIN-VERSES, then verse 1: ${v1} Under a rule, the first lines of a note in small type, which begins: 1. Dharma, though clear in its meaning, is difficult to translate.`,
      pageAlt: (v1: string) => `A printed page of 1881. At its head DHAMMAPADA, then CHAPTER I, THE TWIN-VERSES, then verse 1: ${v1} Under a rule, a long note in small type, which begins: 1. Dharma, though clear in its meaning, is difficult to translate.`,
    }
  : null;

/** The detail of the birth relief at the door to the stories. */
export const DOOR_RELIEF = SHOW_TOKYO_BIRTH
  ? {
      img: { src: `${B}/birth-detail-800.webp`, width: 800, height: 500 },
      alt: 'A detail of a grey stone relief. A woman in long robes raises her right arm to a branch, and a second woman holds her round the waist. At the left a man in a tall crown holds out a cloth, and a small figure rests on it.',
      cap: 'His birth, carved in Gandhara in the 200s CE, centuries after him. A detail.',
      credit: ['Tokyo National Museum. Photograph: Daderot, via Wikimedia Commons, CC0.'] as Part[],
    }
  : null;

/** The five things that carried him, oldest first. A switch that is off takes the thing out of every place. */
const ALL_THINGS: Array<Thing | null> = [
  SHOW_LUMBINI
    ? {
        key: 'stone', when: 'about 250 BCE', what: 'stone',
        img: { src: `${B}/stone-whole-640.webp`, width: 640, height: 616 }, thumb: thumb('t-stone'),
        thumbAlt: 'Letters cut in brown stone.',
        alt: 'A photograph of brown polished stone with five lines of angular letters cut into it. A short rule is set under two letters of the second line.',
        cap: 'Asoka’s pillar at Lumbini. The text says the king came here himself because the Buddha was born here. Its letters are Brahmi.',
        short: 'Asoka’s pillar at Lumbini, with the line that says he was born here.',
        credit: ['“Lumbini inscription (complete)”. Photograph: Photo Dharma and Charlie Phillips, via Wikimedia Commons, ', CC_BY_2, '.'],
        file: LUMBINI_FILE,
        source: [{ label: 'Asoka’s pillar inscription at Lumbini, “Lumbini inscription (complete)”', href: LUMBINI_FILE }, ', photograph by Photo Dharma and Charlie Phillips, Wikimedia Commons, ', CC_BY_2, ', cropped'],
      }
    : null,
  SHOW_BNF_BARK
    ? {
        key: 'bark', when: '1st to 3rd century CE', what: 'birch bark',
        img: { src: `${B}/bark-bnf-360.webp`, width: 360, height: 893 }, thumb: thumb('t-bark'),
        thumbAlt: 'Brown handwriting on birch bark.',
        alt: 'A tall strip of tan birch bark in four pieces, torn at the edges, covered with close lines of brown handwriting.',
        cap: 'A Dharmapada in the Gândhârî language, written on birch bark. It is a sister collection and not the Pâli text translated on this page.',
        short: 'A Dharmapada in Gândhârî, a sister collection of these verses.',
        credit: ['Bibliothèque nationale de France, pali 715-A, via Wikimedia Commons, public domain. Shown without the white ground of its photograph.'],
        file: 'https://commons.wikimedia.org/wiki/File:Manuscrit_BnF_pali_715-A.jpg',
        source: [{ label: 'Gândhârî Dharmapada, Bibliothèque nationale de France, pali 715-A', href: 'https://commons.wikimedia.org/wiki/File:Manuscrit_BnF_pali_715-A.jpg' }, ', Wikimedia Commons, public domain'],
      }
    : null,
  SHOW_TOKYO_BIRTH
    ? {
        key: 'schist', when: '200s CE', what: 'schist',
        img: { src: `${B}/birth-tokyo-720.webp`, width: 720, height: 550 }, thumb: thumb('t-schist'),
        thumbAlt: 'Carved figures in grey stone.',
        alt: 'A grey stone relief in a frame of zigzag bands. In the middle a woman in long robes raises her right arm to a branch, and a second woman holds her round the waist. At the left a man in a tall crown holds out a cloth.',
        cap: 'The birth of the Buddha, carved in Gandhara centuries after him. The woman at the centre reaches for a branch, and a figure at the left holds out a cloth. A scene from his story, not a likeness.',
        short: 'His birth, carved in Gandhara centuries after him.',
        credit: ['Tokyo National Museum. Photograph: Daderot, via Wikimedia Commons, CC0.'],
        file: 'https://commons.wikimedia.org/wiki/File:Birth_of_the_Buddha,_Gandhara,_Parkistan,_Kushan_dynasty,_200s_AD,_schist_-_Tokyo_National_Museum_-_Tokyo,_Japan_-_DSC08648.jpg',
        source: [{ label: 'Birth of the Buddha, Gandhara, 200s CE, Tokyo National Museum', href: 'https://commons.wikimedia.org/wiki/File:Birth_of_the_Buddha,_Gandhara,_Parkistan,_Kushan_dynasty,_200s_AD,_schist_-_Tokyo_National_Museum_-_Tokyo,_Japan_-_DSC08648.jpg' }, ', photograph by Daderot, Wikimedia Commons, CC0'],
      }
    : null,
  SHOW_KUTHODAW
    ? {
        key: 'marble', when: '1860s', what: 'marble',
        img: { src: `${B}/slab-kuthodaw-480.webp`, width: 480, height: 682 }, thumb: thumb('t-marble'),
        thumbAlt: 'The top of a marble slab with a red rim.',
        alt: 'A tall white marble slab with a scalloped top and a red rim, standing in a whitewashed niche. Its whole face is covered with small black round letters.',
        cap: 'The first page of the Dhammapada in Pâli, cut into marble at the Kuthodaw Pagoda in Mandalay, in Burmese letters. The red of its painted rim is the red of our marks.',
        short: 'The Dhammapada’s first page in Pâli, cut at Mandalay.',
        credit: ['“010 Dhammapada Page 1, Kuthodaw”. Photograph (cropped): Photo Dharma, via Wikimedia Commons, ', CC_BY_2, '.'],
        file: 'https://commons.wikimedia.org/wiki/File:010_Dhammapada_Page_1,_Kuthodaw_(8919103030).jpg',
        source: [{ label: 'The Dhammapada’s first slab, Kuthodaw Pagoda, Mandalay, “010 Dhammapada Page 1, Kuthodaw”', href: 'https://commons.wikimedia.org/wiki/File:010_Dhammapada_Page_1,_Kuthodaw_(8919103030).jpg' }, ', photograph by Photo Dharma, Wikimedia Commons, ', CC_BY_2, ', cropped'],
      }
    : null,
  PRINT_1881
    ? {
        key: 'print', when: '1881', what: 'print',
        img: PRINT_1881.page, thumb: thumb('t-print'),
        thumbAlt: 'A printed page headed DHAMMAPADA.',
        alt: '',
        cap: PRINT_1881.cap,
        short: 'Müller’s English, printed in Oxford.',
        credit: PRINT_1881.credit,
        file: SBE_FILE,
        source: [{ label: 'The Sacred Books of the East, vol. X, Oxford 1881, the first page of the verses', href: SBE_FILE }, ', the University of Michigan Library’s copy, Wikimedia Commons, public domain'],
      }
    : null,
];
export const THINGS: Thing[] = ALL_THINGS.filter((t): t is Thing => t !== null);
/** The three between the stone and the print, beside the text from 1280 px. */
export const BETWEEN: Thing[] = THINGS.filter((t) => t.key === 'bark' || t.key === 'schist' || t.key === 'marble');

/** Twins: neighbours that share half of their words or more (2 x common words / words of both), found on the data. */
export const TWIN_LINE = 0.5;
/** Pairs the word line misses but a reading of the verses finds (the fact check, F12): 19 says it of the thoughtless
    man, 20 of the follower of the law. Each is joined and marked as the line's pairs are. */
export const TWINS_READ: Array<[number, number]> = [[19, 20]];

/** Listen: the live page has no reading of the verses, so the look draws no control. */
export const LISTEN = null;

/* Our sentences on the Dhammapada page, each checked against its sources. */
export const OURS = {
  capBand: 'Asoka’s pillar at Lumbini, about 250 BCE, generations after the Buddha’s death. This line says he was born here. The red rule is ours, under the letters Bu-dhe, Buddha.',
  capWide: 'Above, the second line on the pillar the emperor Asoka set up at Lumbini about 250 BCE, generations after the Buddha’s death. It says he was born here. The red rule is ours: it stands under the two letters that read Bu-dhe, Buddha. Nothing on this page is from his own time.',
  between: 'Between the stone and the print',
  /** Before and after the name, which links to his page, and before "English of 1881", which links to the print. */
  sub: ['The sayings of ', ', by tradition. All ', ' verses in ', '’s ', '.'],
  subDoc: 'English of 1881',
  /** The words are Müller's, and the two marked words show our dots. */
  whose: ['The numbered verses and the chapter titles are Müller’s. All other words, and the ', 'red marks', ', are ours.'],
  titles: 'with their titles',
  chapters: (n: number) => `${n} chapters`,
  index: 'Chapters',
  byNumber: 'Chapters, by number',
  twin: 'A twin pair: the second verse says the first again and changes a few words. The red rule and the dots are ours.',
  twinSide: 'Chapter I is named for its pairs. A verse is said twice, and the second time a few words change. The red marks are ours: a rule joins the pair, and dots stand under what changed.',
  key: 'The verses are F. Max Müller’s English, printed in Oxford in 1881. Tradition gives them to the Buddha. The numbered verses and the chapter titles are his. Every other word on this page is ours, and so is every red mark: the rule on the stone, the rule beside twin verses and the dots under the words that change.',
  readH: 'Our reading of chapter I',
  /** The count of verses in pairs stands in words; the page checks it against the marks it draws. */
  readPaired: 18,
  readTotal: 20,
  read: 'Chapter I is called The Twin-Verses, and its shape is in the name. Eighteen of its twenty verses stand in pairs. The second verse of a pair says the first again and changes the part that decides the outcome: an evil thought or a pure one, pain or happiness, the wheel behind the ox or a shadow that never leaves. In every pair the first verse shows how it goes wrong and the second how it goes right. The chapter opens with its claim, that all that we are is the result of what we have thought, and the pairs show it case by case: in hatred, in the senses, in a house well or badly thatched.',
  doorLead: 'Story 1 begins',
  roadH: 'Nothing here is from his own time',
  roadLead: 'Five things that carried his name, his story or his words, oldest first. Each stands larger at the end of the page.',
  survivesH: 'Stone, bark, schist, marble, print',
  survivesLead: 'No object of his lifetime carries his words. What reached us was said, learned by heart, written, cut and printed.',
  runBook: 'Dhammapada.',
  railLabel: 'The stone, and the chapters',
  docsLabel: 'The printed page of 1881 and the older things',
  doorLabel: 'The stories',
};

/** The door's tie, built from story 1's own data so that it follows it. */
export function doorTie(s1: { title: string; place?: string; year?: string; age?: string }): string {
  const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const place = (s1.place ?? '').replace(/\s*\(.*\)$/, '').replace(', royal', ' at the royal');
  const year = (s1.year ?? '').replace(/^~\s*/, 'about ');
  const age = s1.age ?? '';
  const ageWords = `${age.startsWith('~') ? 'about ' : ''}${WORDS[Number(age.replace('~', ''))] ?? age}`;
  return `The verses open with the mind. Story 1, ${s1.title}, is set in ${place}, when he is ${ageWords}, ${year} by the traditional dates.`;
}

/** The colophon: the faces, then the colours and where they come from. */
export const COLOPHON =
  'The title, the heads, the numerals and, on wide screens, the verses are set in Old Standard, a face of today that revives the Modern style of serif type common in books of the late nineteenth and early twentieth centuries. On narrow screens the verses and all our notes are set in Literata. The Brahmi letters stay in the photograph: this page has no type for them. The colours are read from the photographs. By day the ground is the pillar’s stone where the light falls on it, and our ink is that stone in its shade. At night the ground is the stone at its darkest. The red of our marks is the red painted round the marble slab at Mandalay, made lighter at night so that it shows. No letter and no colour here is from the Buddha’s time.';
