// A hyphenated word in a verse line stays whole when the line wraps on a phone: a word
// joiner (U+2060, invisible) after the hyphen takes away the break a browser allows there.
// The words and the hyphen are unchanged.
const WJ = '⁠';

type Line = { text: string };
type Block = { lines: Line[] } | { dir: string };

export const keepHyphens = <T extends Line>(line: T): T => ({
  ...line,
  text: line.text.replace(/(\p{L})-(?=\p{L})/gu, `$1-${WJ}`),
});

export const keepBlocks = <T extends Block>(blocks: T[]): T[] =>
  blocks.map((b) => ('lines' in b ? { ...b, lines: b.lines.map(keepHyphens) } : b));
