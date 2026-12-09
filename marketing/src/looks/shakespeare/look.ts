// Shakespeare's look: what is the figure's own on its pages beside its colours (client/src/index.css) and its type
// (look.css): its pictures, each with its rights switch, and the colophon lines. Each sentence was read by a fact
// check before it went live; a new one needs the same.
import { MEDIA_URL } from '../../lib/urls';

/** The cuts of the 1609 pages, on the media host. */
export const QUARTO_MEDIA = `${MEDIA_URL}/images/shakespeare/quarto-1609`;

/** The colophon's sentence on the type and the colours, on every sonnet page and the overview. */
export const COLOPHON = {
  type: 'The type is a revival of the Fell types, made in our time and not in 1609, under the SIL Open Font License. On phones and tablets the verse and our notes are set in Literata, a type made for reading on screens, under the same licence. The colours are from the Sikkens RIJKS Colors range.',
  /** The same on the play and quote pages, which are not set out from the book of 1609. */
  plays: 'The type is a revival of the Fell types, made in our time, under the SIL Open Font License. On phones and tablets his lines and our notes are set in Literata, a type made for reading on screens, under the same licence. The colours are from the Sikkens RIJKS Colors range.',
};
