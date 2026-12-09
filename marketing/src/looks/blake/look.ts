// William Blake's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Pic } from '../../components/poem-page/paper';

/* The rights switches: one per picture whose use rests on a rights read. Each shows only while its switch is true,
   and the page reads whole without it (its caption, credit and the words that point at it go with it). */
export const SHOW_BLAKE_TITLE_PLATE = true; // Songs of Innocence and of Experience, copy L, plate 2 (Yale)
export const SHOW_SICK_ROSE_PLATE = true; // copy L, plate 48 (Yale)
export const SHOW_TYGER_PLATE = true; // copy L, plate 36 (Yale): the plate and the cut of its top
export const SHOW_BLAKE_PORTRAIT = true; // C. H. Jeens after John Linnell, 1880

const B = `${MEDIA_URL}/images/blake`;

/** The portrait under his paper. */
export const FACE: (Pic & { caption: string; credit: string }) | null = SHOW_BLAKE_PORTRAIT
    ? { src: `${B}/portrait-jeens-1880-480.webp`, width: 480, height: 521, alt: 'William Blake as an old man, head and shoulders, turned to the left, in a dark coat. An engraving.', caption: 'William Blake in 1827. Engraved by C. H. Jeens (1827 to 1879) after the miniature John Linnell (1792 to 1882) painted of him from life.', credit: 'The plate of 1880, from Gilchrist’s Life of William Blake.', paper: true }
    : null;

/** The colophon on a poem page and on the overview. */
export const COLOPHON = {
  one: 'His poem and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his.',
  all: 'His poems and our notes are set in Libre Caslon Text, a face of today named after William Caslon, whose types were widely used in English books of the 1700s. Blake lettered his plates himself, so no type is claimed as his.',
};
