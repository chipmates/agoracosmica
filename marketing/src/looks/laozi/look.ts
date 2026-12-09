// Laozi's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, the older witness given as words and a link, and the
// colophon lines. Each sentence was read by a fact check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per picture. Each picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_OX = true; // The Cleveland Museum of Art, open access, CC0
export const SHOW_PRINT_1667 = true; // National Archives of Japan: its terms allow any use, with its credit and link

const P = `${MEDIA_URL}/images/laozi`;

/** A credit or caption in parts: a string is English, ['ja', words] is Japanese set in its own face. */
export type Part = string | ['ja', string];

/** Chen Hongshou's album leaf of Laozi on an ox: a band on a phone and up to 1399 px, the whole leaf in the rail. */
export const OX = SHOW_OX
  ? {
      band: {
        src: `${P}/chen-hongshou-ox-band-780.webp`,
        width: 780,
        height: 342,
        wide: `${P}/chen-hongshou-ox-band-1440.webp`,
        wideWidth: 1440,
        wideHeight: 632,
        alt: 'An old man in a pale robe rides a grey water buffalo along a green bank, bamboo behind him.',
      },
      leaf: {
        src: `${P}/chen-hongshou-ox-leaf-800.webp`,
        width: 800,
        height: 882,
        alt: 'An album leaf in its mount: an old man in a pale robe rides a grey water buffalo along a green bank, bamboo behind him. At the right, the painter’s inscription and his red seal.',
      },
      cap: 'Chen Hongshou, Laozi Riding an Ox, by 1652. No portrait from life exists.',
      credit: 'The Cleveland Museum of Art, 1979.27.1.2, CC0.',
      creditLong:
        'Chen Hongshou (1598/99 to 1652), Paintings after Ancient Masters: Laozi Riding an Ox, album leaf, ink and colour on silk. The Cleveland Museum of Art, John L. Severance Fund, 1979.27.1.2. Open access, CC0. Cut and resized from the museum’s image, colours unchanged. It shows the legend. No portrait of Laozi from life exists.',
    }
  : null;

/** The start of chapter 1 in the Japanese printing of 1667, beside chapter 1. */
export const PRINT_1667 = SHOW_PRINT_1667
  ? {
      src: `${P}/najda-1667-chapter-1-600.webp`,
      width: 600,
      height: 935,
      wide: `${P}/najda-1667-chapter-1-800.webp`,
      wideWidth: 800,
      wideHeight: 1246,
      alt: 'A printed page of Chinese characters in vertical columns inside a heavy black frame. A few large characters stand among many small ones, with tiny marks beside them.',
      cap: 'The start of chapter 1 in a woodblock printing of 1667 from Japan. The large characters are the book, the small ones a commentary, and the tiny marks beside them guide a Japanese reader.',
      /** The holder's credit in the form its terms ask for, linked to its record. */
      credit: {
        href: 'https://www.digital.archives.go.jp/item/3995594',
        parts: ['National Archives of Japan (', ['ja', '国立公文書館所蔵'], '), ', ['ja', '老子道徳経会元'], ' 1, 191-0277, detail'] as Part[],
      },
      creditLong: [
        'Laozi Daodejing Huiyuan (',
        ['ja', '老子道徳経会元'],
        '), volume 1, printed in the seventh year of Kanbun (1667).',
      ] as Part[],
      creditEnd: 'One page of the scan, cut and resized, colours unchanged.',
    }
  : null;

/** The silk from Mawangdui, the older witness: words and a link, no picture on the page (its photograph's rights
 *  are not shown to be clear). */
export const SILK = {
  head: 'The silk',
  words: [
    'Black ink in columns between red rules. A piece of the silk manuscripts found in 1973 at Mawangdui, in a tomb dated to 168 BC. Two nearly complete copies of this book were among them.',
    'The leaves on this page take their columns and their red rules from it. Hunan Province Museum.',
  ],
  link: { href: 'https://commons.wikimedia.org/wiki/File:Mawangdui_LaoTsu_Ms2.JPG', text: 'The piece, on Wikimedia Commons' },
};

/** The Tao page's colophon: the type and the colours. */
export const COLOPHON =
  'The Chinese is set in Noto Serif TC, a Ming style type of our time, the style that grew out of the letters cut for woodblock printing. The English is set in Literata, a type made for reading on screens. The title, the headings and the chapter numbers are set in Old Standard, a type of our time drawn after the book faces of the late nineteenth century, the decades of Legge’s translation. All three under the SIL Open Font License. The pale green of the ground is chosen after the bank in the painting, and in the dark it deepens to a dark green. The one red is chosen after the red of the painter’s seal. Each leaf of Chinese is ruled in red after the silk manuscripts from Mawangdui, and its columns break only where a clause ends.';
