// William Blake's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Pic } from '../../components/poem-page/paper';

/* The rights switches: one per picture whose use rests on a rights read. Each shows only while its switch is true,
   and the page reads whole without it (its caption, credit and the words that point at it go with it). */
export const SHOW_BLAKE_TITLE_PLATE = true; // Songs of Innocence and of Experience, copy L, plate 2 (Yale)
export const SHOW_SICK_ROSE_PLATE = true; // copy L, plate 48 (Yale)
export const SHOW_TYGER_PLATE = true; // copy L, plate 36 (Yale): the plate, its head and foot, the slips
export const SHOW_BLAKE_PORTRAIT = true; // C. H. Jeens after John Linnell, 1880

const B = `${MEDIA_URL}/images/blake`;

/** The portrait's alt, on every page that shows it. */
export const PORTRAIT_ALT = 'William Blake as an old man, head and shoulders, in profile facing right, in a dark coat. An engraving.';

/** His plate opened around our setting: its head (the title and first stanza in his lettering) over the verse, its
 *  foot (the last stanza and the animal) under it. Cut from the house's file of the plate, nothing else changed; they
 *  rest on the plate's switch. */
export const CUTS: Record<string, { head: Pic & { caption: string }; foot: Pic & { caption: string } } | null> = {
  tyger: SHOW_TYGER_PLATE
    ? {
        head: {
          src: `${B}/songs-copy-l/tyger-head-600.webp`,
          width: 914,
          height: 389,
          alt: 'The head of Blake’s plate: the title The Tyger and the first stanza in his own lettering, on washes of pink and yellow, with a bare tree up the right edge. The number 36 is written above the corner.',
          caption: 'The head of Blake’s plate, in his own lettering.',
        },
        foot: {
          src: `${B}/songs-copy-l/tyger-foot-600.webp`,
          width: 914,
          height: 594,
          alt: 'The foot of Blake’s plate: the last stanza in his own lettering, and under it a hand-coloured tiger walking to the left, with a mild, almost puzzled face.',
          caption: 'The foot of his plate. After all the fire and dread, the tiger he drew looks mild.',
        },
      }
    : null,
};
/** The two sizes of each cut on the media host: 600 and 914 px wide. */
export const cutSrcset = (p: Pic) => `${p.src} 600w, ${p.src.replace(/-600\.webp$/, '-914.webp')} 914w`;

/** Listen, until a reading of his poem exists: it says so and does nothing. */
export const LISTEN = { word: 'Listen', what: 'a synthetic voice, to come' };

/** His book's title page (copy L, plate 2): on the overview's first screen, on its wall and at its foot. */
export const TITLE_PAGE: (Pic & { caption: string; credit: string }) | null = SHOW_BLAKE_TITLE_PLATE
    ? { src: `${B}/songs-copy-l/title-520.webp`, smaller: [{ src: `${B}/songs-copy-l/title-240.webp`, width: 240 }, { src: `${B}/songs-copy-l/title-360.webp`, width: 360 }], width: 520, height: 809, alt: 'Hand-coloured title page with lettering among flames: SONGS Of INNOCENCE and Of EXPERIENCE, Shewing the Two Contrary States of the Human Soul.', caption: 'The title page of Songs of Innocence and of Experience, copy L, plate 2.', credit: 'Yale Center for British Art, via Wikimedia Commons, public domain.' }
    : null;

/** The portrait under his paper. */
export const FACE: (Pic & { caption: string; credit: string }) | null = SHOW_BLAKE_PORTRAIT
    ? { src: `${B}/portrait-jeens-1880-480.webp`, width: 480, height: 521, alt: PORTRAIT_ALT, caption: 'William Blake in 1827. Engraved by C. H. Jeens (1827 to 1879) after the miniature John Linnell (1792 to 1882) painted of him from life.', credit: 'The plate of 1880, from Gilchrist’s Life of William Blake.', paper: true }
    : null;

/** The colophon on a poem page and on the overview. */
const COLOURS = 'The colours come from his plate of The Tyger, measured on the scan. The ground of this page is the colour of the plate’s own paper. On a dark screen the ground is the dark brown the plate is printed in. The red of our notes is the red of its animal, made darker so that it reads, and the gold is the yellow of its washes.';
export const COLOPHON = {
  one: `His poem and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his. ${COLOURS}`,
  all: `His poems and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his. ${COLOURS}`,
};
