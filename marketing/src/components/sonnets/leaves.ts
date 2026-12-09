// Where each of the eight sonnets stands in the 1609 Quarto (the British Library's copy) and on our cuts of
// its pages. The numbers are measured on the scans by script: a new cut needs a new measure, never a hand edit.
// The pages take these values as rules of the stylesheet (its values block), one class per sonnet and cut,
// because the site's policy allows no style attribute: the block is written again whenever a number changes.

/** The cuts of the 1609 pages stand on the media host, under the look's folder (looks/shakespeare/look.ts). */
export { QUARTO_MEDIA } from '../../looks/shakespeare/look';

export interface Cut {
  /** File name without its width and ending, eg 's18-leaf' for s18-leaf-1200.webp. */
  file: string;
  width: number;
  height: number;
  /** The verse lines this cut shows, counted from 0. */
  from: number;
  to: number;
  /** Centre of the line `from` and the step to the next line, as fractions of the cut's height. */
  first: number;
  pitch: number;
}

export interface Leaf {
  /** The Quarto's own page marks, eg 'B4 verso'. Two where the sonnet runs over a page turn. */
  pages: string[];
  leaf: Cut[];
  strip: Cut[];
  /** The number the Quarto prints over the sonnet, where it is not the sonnet's own. */
  printedAs?: number;
}

export const LEAVES: Record<string, Leaf> = {
  s18: {
    pages: ['B4 verso'],
    leaf: [{ file: 's18-leaf', width: 1200, height: 1817, from: 0, to: 13, first: 0.36002, pitch: 0.02234 }],
    strip: [{ file: 's18-strip', width: 720, height: 564, from: 0, to: 13, first: 0.12229, pitch: 0.060107 }],
  },
  s29: {
    pages: ['C2 verso', 'C3 recto'],
    leaf: [{ file: 's29-leaf-a', width: 1200, height: 528, from: 0, to: 1, first: 0.4719, pitch: 0.072526 }, { file: 's29-leaf-b', width: 1200, height: 787, from: 2, to: 13, first: 0.17834, pitch: 0.049827 }],
    strip: [{ file: 's29-strip-a', width: 720, height: 158, from: 0, to: 1, first: 0.44186, pitch: 0.215049 }, { file: 's29-strip-b', width: 720, height: 496, from: 2, to: 13, first: 0.13998, pitch: 0.06827 }],
  },
  s30: {
    pages: ['C3 recto'],
    leaf: [{ file: 's30-leaf', width: 1200, height: 1754, from: 0, to: 13, first: 0.37402, pitch: 0.022331 }],
    strip: [{ file: 's30-strip', width: 720, height: 563, from: 0, to: 13, first: 0.12302, pitch: 0.060091 }],
  },
  s60: {
    pages: ['E1 recto', 'E1 verso'],
    leaf: [{ file: 's60-leaf-a', width: 1200, height: 655, from: 0, to: 4, first: 0.40446, pitch: 0.062168 }, { file: 's60-leaf-b', width: 1200, height: 665, from: 5, to: 13, first: 0.21211, pitch: 0.058421 }],
    strip: [{ file: 's60-strip-a', width: 720, height: 266, from: 0, to: 4, first: 0.26756, pitch: 0.130872 }, { file: 's60-strip-b', width: 720, height: 398, from: 5, to: 13, first: 0.1757, pitch: 0.085913 }],
  },
  s65: {
    pages: ['E2 recto', 'E2 verso'],
    leaf: [{ file: 's65-leaf-a', width: 1200, height: 522, from: 0, to: 1, first: 0.48813, pitch: 0.07508 }, { file: 's65-leaf-b', width: 1200, height: 773, from: 2, to: 13, first: 0.17005, pitch: 0.050302 }],
    strip: [{ file: 's65-strip-a', width: 720, height: 157, from: 0, to: 1, first: 0.44318, pitch: 0.215571 }, { file: 's65-strip-b', width: 720, height: 497, from: 2, to: 13, first: 0.14018, pitch: 0.068325 }],
  },
  s73: {
    pages: ['E4 recto'],
    leaf: [{ file: 's73-leaf', width: 1200, height: 1748, from: 0, to: 13, first: 0.30619, pitch: 0.022657 }],
    strip: [{ file: 's73-strip', width: 720, height: 565, from: 0, to: 13, first: 0.12288, pitch: 0.060122 }],
  },
  s116: {
    pages: ['H1 recto'],
    leaf: [{ file: 's116-leaf', width: 1200, height: 1751, from: 0, to: 13, first: 0.20585, pitch: 0.022832 }],
    strip: [{ file: 's116-strip', width: 720, height: 564, from: 0, to: 13, first: 0.12329, pitch: 0.060074 }],
    printedAs: 119,
  },
  s130: {
    pages: ['H4 recto'],
    leaf: [{ file: 's130-leaf', width: 1200, height: 1730, from: 0, to: 13, first: 0.08661, pitch: 0.022617 }],
    strip: [{ file: 's130-strip', width: 720, height: 562, from: 0, to: 13, first: 0.12275, pitch: 0.060144 }],
  },
};

// The two tables below are measured in the rendered page, in em of the verse size: a new sonnet or a new
// cut of the type needs a new measure.
// The room the two-line initial takes at the head of the first two lines, by its letter.
const INITIAL_EM: Record<string, number> = {
  A: 2.27, B: 2.23, C: 2.39, D: 2.66, E: 2.33, F: 2.15, G: 2.63, H: 2.83, I: 1.53, J: 1.47, K: 2.42, L: 2.38, M: 3.07, N: 2.85, O: 2.74, P: 1.98, Q: 2.71, R: 2.52, S: 1.78, T: 2.43, U: 2.79, V: 2.21, W: 3.11, X: 2.68, Y: 2.29, Z: 2.35,
};

/** The indent of the first two lines beside the initial, for the sonnet's first letter. */
export const initialOf = (text: string) => `${INITIAL_EM[text.trim()[0]?.toUpperCase()] ?? 3.11}em`;

// The widest verse line of each sonnet, the initial's room and the couplet's indent counted.
const WIDEST_EM: Record<string, number> = {
  s18: 20.85, s29: 21.73, s30: 20.61, s60: 22.55, s65: 22.49, s73: 24.08, s116: 22.6, s130: 20.89,
};

/** The measure a page is set to: its sonnet's widest line and a little air. */
export const measureOf = (key: string) => ((WIDEST_EM[key] ?? 24.1) + 0.15).toFixed(2);
