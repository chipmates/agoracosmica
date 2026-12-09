// The two prose reading pages' own words and pictures: the Meditations and the allegory of the cave. The figures'
// texts, the Greek, the live headings, intros and source notes come from the data modules and the routes; what
// stands here is ours, each sentence read by a fact check before it went live.
import { COLOPHON as AURELIUS_COLOPHON } from '../../looks/aurelius/look';
import { COLOPHON as PLATO_COLOPHON } from '../../looks/plato/look';

/* Each figure's pictures, with their rights switches, and its colophon stand in its look (looks/<slug>/look.ts). */
export { SHOW_TITLE_1558, SHOW_AUREUS_174, TITLE_1558, AUREUS_174 } from '../../looks/aurelius/look';
export { SHOW_ESTIENNE_TITLE, SHOW_ESTIENNE_TIMAEUS, ESTIENNE_TITLE, ESTIENNE_TIMAEUS } from '../../looks/plato/look';

export interface Pic {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** A caption is a list: a string is ours, ['words'] are words read off the object, ['grc', 'words'] is Greek
 *  set in its own face, a link is { href, text }. */
export type Part = string | [string] | ['grc', string] | { href: string; text: string };

/** Words both pages share. The second ink is red on the light wall and gold on the dark one. */
export const WORDS = {
  inkLight: 'red',
  inkDark: 'gold',
  hide: 'Hide our notes',
  show: 'Show our notes',
  copy: 'Copy',
  copied: 'Copied',
  copyFailed: 'Copy did not work here',
  citeAs: 'Cite as',
  sourceHead: 'About this translation',
};

export const MED = {
  book: 'Meditations',
  headLine: (translator: string, year: number) => `in ${translator}’s English of ${year}`,
  allLink: (countWord: string) => `All ${countWord} passages`,
  headCapBand: 'Title of the first printing, 1558 or 1559. ',
  headCapCoin: 'A gold coin of AD 174.',
  headCapCoinAlone: 'His face on a gold coin of AD 174.',
  coinCap: 'His face on a gold coin struck at Rome in AD 174.',
  coinBigCap: [
    'The same coin, front and back. Round his head, in the letters of his own mint: ',
    ['M ANTONINVS AVG TR P XXVIII'],
    ', his name and his titles. On the back, under ',
    ['IMP VI COS III'],
    ', he sits on a horse and raises his right hand. It was struck at Rome in AD 174, in the years when he kept these notes for himself.',
  ] as Part[],
  pageCap: [
    'The title page of the first printing. Its Latin names the author, ',
    ['M. Antonini Imperatoris Romani, et Philosophi'],
    ', Marcus Antoninus, Roman emperor and philosopher, and the work, ',
    ['De seipso seu vita sua Libri XII'],
    ', twelve books on himself or his own life, in Greek and Latin, now published for the first time. The year 1558 is written into this copy by hand, and some accounts give 1559. The scan is black and white, so the paper shows white.',
  ] as Part[],
  imprintCap: [
    'The foot of the same title page: ',
    ['Tiguri apud Andream Gesnerum F.'],
    ', at Zürich, at the press of Andreas Gesner, and the year added by hand. Notes he kept partly on campaign first reached print in a Swiss town, almost fourteen hundred years later.',
  ] as Part[],
  reachHeadCap: 'The head of the title page of the first printing, Zürich, 1558 or 1559.',
  nav: { mornings: 'Mornings', power: 'Judgment', people: 'People', mind: 'The mind', time: 'Time' } as Record<string, string>,
  navLabel: 'The five themes',
  more: (countWord: string, themesWord: string) => `${countWord} more, in ${themesWord} themes`,
  pointer: (countWord: string, label: string) => `The first of the ${countWord}, ${label}, opens this page.`,
  key: ['The words are his, in Long’s English, and one sentence in his Greek. Whatever is ', ' or in italics is ours.'],
  grcLabel: 'It begins, in his Greek:',
  doorTie: 'He wrote these as a grown man and an emperor. His stories begin when he was twelve.',
  noteHead: 'Our note.',
  // Set between the third and the fourth sentence of the live lead.
  noteOwn: 'So the thou in them is Marcus: the man he orders out of bed is himself.',
  reachHead: 'How the notes reached us',
  reach: 'The text rests almost entirely on two manuscripts. One, of the fourteenth century, is in the Vatican Library. The other was the copy the first edition was printed from, at Zürich in 1558 or 1559, in Greek with Wilhelm Xylander’s Latin translation. It has been lost since. The title page says the text came from the library of the most illustrious prince Otto Heinrich.',
  /** The old words of each passage, glossed at their first place in it. The last field marks the gloss that carries
   *  the Greek of the three words. */
  glosses: {
    'V. 1': [
      ['thou', 'an old word for you, like thee and thy. In these passages it means Marcus himself'],
      ['risest', 'rise, get up'],
      ['bed-clothes', 'sheets and blankets'],
      ['exertion', 'effort'],
    ],
    'II. 1': [
      ['busybody', 'someone who meddles in other people’s business'],
      ['kinsman', 'a relative'],
      ['vexed', 'annoyed'],
    ],
    'IV. 49': [['promontory', 'a point of high land that reaches out into the sea']],
    'VI. 6': [['avenging thyself', 'taking revenge']],
    'XII. 4': [['design', 'here: to plan']],
    'IV. 3': [
      ['art wont', 'are in the habit'],
      ['tranquillity', 'calm'],
    ],
    'V. 16': [['habitual', 'usual, done over and over']],
    'II. 17': [
      ['flux', 'a constant flow'],
      ['putrefaction', 'decay'],
      ['sojourn', 'a short stay'],
      ['daemon', 'a Greek word Long keeps, for a lesser divinity. Here: the one within a man'],
      ['Carnuntum', 'Long prints these three words at the end of the second book. In A. S. L. Farquharson’s Greek text of 1944 they stand at the head of the third:', 'carnuntum'],
    ],
  } as Record<string, string[][]>,
  findHead: (countWord: string) => `The ${countWord}, by book and section`,
  findNote: 'Roman numerals give the book, the number gives the section. The book and section over each passage link to that passage.',
  citeHead: 'To cite a passage',
  citeLine: (ref: string, translator: string, year: number) => `Marcus Aurelius, Meditations ${ref}, translated by ${translator}, ${year}.`,
  waysHead: 'From here',
  wayQuotes: (countWord: string, neverWord: string) => `${countWord} of his passages by theme, and ${neverWord} popular lines he never wrote`,
  wayFigure: (countWord: string) => `Marcus Aurelius: his life in ${countWord} short stories`,
  wayFigures: 'All thirty figures',
  colophon: AURELIUS_COLOPHON,
};

export const CAVE = {
  headLine: (first: string, last: string, translator: string, year: number) => `Republic VII, ${first} to ${last}, whole, in ${translator}’s English of ${year}`,
  bandCap: 'Henri Estienne’s Plato, 1578. Its pages number this text.',
  pageCap: [
    'The title page of Henri Estienne’s Plato, 1578. It gives the title twice, in Greek and in Latin: ',
    ['grc', 'ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ'],
    ', ',
    ['Platonis opera quae extant omnia'],
    ', all the works of Plato that survive. The year stands in the frame under the tree. A number like 514a still names a page of this edition and a part of that page. The name written at the top is a former owner’s: John Adams.',
  ] as Part[],
  nav: { meaning: 'What it means', before: 'Sun and line', margin: 'Jowett’s notes' } as Record<string, string>,
  marginLabel: 'Jowett’s margin',
  key: ['The words are Plato’s, in Jowett’s English. The lines under Jowett’s margin are Jowett’s, and the small numbers are the pages of Estienne’s edition. Whatever is ', ' or in italics is ours.'],
  timaeusCap: [
    'A page of the same edition: the Greek on the left, a Latin translation on the right, and letters in the margin between them, here an ',
    ['A'],
    '. A number like 514a names a page and the part beside one letter. We found no single page of the Republic from this printing on Wikimedia Commons. This page is from the Timaeus.',
  ] as Part[],
  sourcesHead: 'Source',
  wayFigure: (name: string, countWord: string) => `${name}: his life in ${countWord} short stories`,
  colophon: PLATO_COLOPHON,
};

/** The door's line, the text pages' own sentence (components/textpage/TextPageStories.astro). */
export const doorWhat = (life: string, countWord: string) =>
  `Agora Cosmica also tells ${life} in ${countWord} short stories, written with AI from the sources and read by a synthetic voice.`;

/** Typographic apostrophes between letters and double quotes, for prose the data holds with straight ones.
 *  The edition's own dashes and every other mark stay. */
export const curly = (s: string) => s.replace(/(\p{L})'(\p{L})/gu, '$1’$2').replace(/"([^"]*)"/g, '“$1”');

/** One paragraph cut into runs, each glossed word marked at its first place in the passage. */
export function marked(paras: string[], words: string[]): Array<Array<{ t: string; g?: boolean }>> {
  const out = paras.map((p) => [{ t: p }] as Array<{ t: string; g?: boolean }>);
  for (const w of words) {
    let done = false;
    for (const runs of out) {
      for (let i = 0; i < runs.length && !done; i++) {
        const r = runs[i];
        if (!r || r.g) continue;
        const at = r.t.indexOf(w);
        if (at < 0) continue;
        runs.splice(i, 1, { t: r.t.slice(0, at) }, { t: w, g: true }, { t: r.t.slice(at + w.length) });
        done = true;
      }
      if (done) break;
    }
    if (!done) throw new Error(`prose-page: the glossed word "${w}" is not in its passage`);
  }
  return out.map((runs) => runs.filter((r) => r.t));
}
