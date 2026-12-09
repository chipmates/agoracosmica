// Emily Dickinson's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';
import type { Pic } from '../../components/poem-page/paper';

/* The rights switches: one per picture whose use rests on a rights read. Each shows only while its switch is true,
   and the page reads whole without it (its caption, credit and the words that point at it go with it). */
export const SHOW_FLY_BUZZ_SHEET = true; // Amherst College: the sheet and the cut of its top
export const SHOW_DICKINSON_PORTRAIT = true; // Amherst College: the daguerreotype
export const SHOW_POEMS_1890 = true; // Poems, Boston 1890 (Commons, public domain): pages 9, 106, 138, 139, the title page
export const SHOW_ALABASTER_SHEET = true; // Boston Public Library, Ms. Am. 1093, 2
export const SHOW_SUCCESS_SHEET = true; // Boston Public Library, Ms. Am. 1093, 10
export const SHOW_BIRD_SHEET = false; // Amherst College, Amherst Manuscript #96: off until a person reads the item's terms
export const SHOW_BRAIN_SHEET = true; // Amherst College, fascicle 84
export const SHOW_FRIGATE_SHEET = false; // Amherst College, Amherst Manuscript #462: off until a person reads the item's terms
/** Her sheets at the Houghton Library: out until the notice to the library is settled. True puts each poem's live
 *  leaf where a poem has no other paper, with the library's citation, and the overview shows them too. */
export const SHOW_HOUGHTON_SHEETS = false;

const D = `${MEDIA_URL}/images/dickinson`;

/** The portrait under her paper. */
export const FACE: (Pic & { caption: string; credit: string }) | null = SHOW_DICKINSON_PORTRAIT
    ? { src: `${D}/portrait-1847-480.webp`, width: 480, height: 590, alt: 'Emily Dickinson as a girl of about sixteen, seated, a book on the table beside her. A daguerreotype.', caption: 'Emily Dickinson, daguerreotype, about 1847.', credit: 'Amherst College Archives & Special Collections.' }
    : null;

/** The colophon on a poem page and on the overview. */
export const COLOPHON = {
  one: 'Her poem and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers.',
  all: 'Her poems and our notes are set in Libre Caslon Text, a reading face of today. She wrote by hand, so no type is claimed as hers.',
};
