// The two prose reading pages' own words and pictures: the Meditations and the allegory of the cave. The figures'
// texts, the Greek, the live headings, intros and source notes come from the data modules and the routes; what
// stands here is ours, each sentence read by a fact check before it went live.
import { COLOPHON as AURELIUS_COLOPHON } from '../../looks/aurelius/look';
import { COLOPHON as PLATO_COLOPHON, COLOPHON_DE as PLATO_COLOPHON_DE, INK_WORD as PLATO_INK, LISTEN as PLATO_LISTEN } from '../../looks/plato/look';

/* Each figure's pictures, with their rights switches, and its colophon stand in its look (looks/<slug>/look.ts). */
export { BUST_RA61B, FIRST_PRINTING, TITLE_1558, AUREUS_174, SCAN_NOTE, INK_WORD, LISTEN } from '../../looks/aurelius/look';
export { SHOW_ESTIENNE_TITLE, SHOW_ESTIENNE_TIMAEUS, ESTIENNE_TITLE, ESTIENNE_TIMAEUS, RAPHAEL, ESTIENNE_514, SAENREDAM_CAVE } from '../../looks/plato/look';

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
  nav: { mornings: 'Mornings', power: 'Judgment', people: 'People', mind: 'The mind', time: 'Time' } as Record<string, string>,
  navLabel: 'The five themes',
  more: (countWord: string, themesWord: string) => `${countWord} more, in ${themesWord} themes`,
  pointer: (countWord: string, label: string) => `The first of the ${countWord}, ${label}, opens this page.`,
  key: ['The words are his, in Long’s English, and one sentence in his Greek. Whatever is ', ' or in italics is ours.'],
  grcNote: 'The passage opens with its first sentence in his Greek.',
  /** The door on the quotes page, after passages from his whole book. */
  doorTie: 'He wrote these as a grown man and an emperor. His stories begin when he was twelve.',
  /** The door on this page, after the morning passage. */
  doorTieFirst: 'The man who argues with himself here about getting up was once a boy of twelve. His stories begin there.',
  noteHead: 'Our note.',
  // Set between the third and the fourth sentence of the live lead.
  noteOwn: 'So the thou in them is Marcus: the man he orders out of bed is himself.',
  reachHead: 'How the notes reached us',
  picturesHead: 'The pictures',
  picturesCoin: 'The coin. ',
  credits: 'Credits',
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
  pageCap: [
    'The title page of Henri Estienne’s Plato, 1578. It gives the title twice, in Greek and in Latin: ',
    ['grc', 'ΠΛΑΤΩΝΟΣ ΑΠΑΝΤΑ ΤΑ ΣΩΖΟΜΕΝΑ'],
    ', ',
    ['Platonis opera quae extant omnia'],
    ', all the works of Plato that survive. The year stands in the frame under the tree. A number like 514a still names a page of this edition and a part of that page. The name written at the top is a former owner’s: John Adams.',
  ] as Part[],
  nav: { meaning: 'What it means', before: 'Sun and line', margin: 'Jowett’s notes' } as Record<string, string>,
  marginLabel: 'Jowett’s margin',
  key: ['The words are Plato’s, in Jowett’s English. The lines under Jowett’s margin are Jowett’s, and the numbers in the margin are the pages of Estienne’s edition. Whatever is ', ' or in italics is ours, apart from words in quotation marks.'],
  ink: PLATO_INK,
  /** Replaces the live how-to's second sentence, now that the margin carries strokes. */
  howtoStroke: 'Our short stroke in the margin marks each change of speaker. A papyrus of the Phaedo copied in the third century BC already marks a change of speaker with a short stroke, set under the start of a line.',
  creditsHead: 'The pictures at the top.',
  listen: PLATO_LISTEN.en,
  /** Old or hard words in Jowett's text, glossed at their first place in the passage. */
  glosses: [
    ['marionette players', 'puppeteers. They stand hidden behind a screen and hold the puppets up above it.'],
    ['felicitate', 'congratulate. Here: think himself lucky.'],
    ['vessels', 'pots, jars and other containers'],
    ['beatific vision', 'a blessed sight. Christian writers use the phrase for seeing God. Here it is the sight of the good.'],
    ['circumcision of such natures', 'a cutting away. Socrates means cutting away from such natures, while they are young, the pleasures that weigh them down.'],
    ['den', 'a cave, a hollow in the ground where animals live'],
    ['misapprehend', 'misunderstand'],
  ] as Array<[string, string]>,
  /** The engraving stands after the paragraph that has drawn the whole scene. */
  engravingAfter: 'opposite wall of the cave',
  readingHead: 'Our reading',
  reading: 'The passage gives a picture first and its meaning after. Prisoners who have only ever seen shadows take the shadows for the things themselves. One is set free, turns round, and is hurt by the light. He is dragged up into the daylight, sees the things of the upper world, and at last the sun. Then he goes back down, and the others laugh at him, and they would kill anyone who tried to free them. From 517b Socrates explains it himself. The cave is the world of sight, the climb is the soul rising to what only thought can grasp, and the sun stands for the idea of the good. So education does not put sight into the soul. It turns the whole soul round toward the light.',
  doorTie: 'The freed prisoner is dragged up a steep, rough slope into the light. Story 1 of Plato’s life begins after a long climb up a mountain.',
  sourcesHead: 'Source',
  wayFigure: (name: string, countWord: string) => `${name}: his life in ${countWord} short stories`,
  colophon: PLATO_COLOPHON,
};

/** The German page on the cave (a retelling of its own): the head's line and our words around its pictures and door. */
export const CAVE_DE = {
  line: 'Politeia, siebtes Buch, mit eigenen Worten erzählt',
  creditsHead: 'Die Bilder oben.',
  listen: PLATO_LISTEN.de,
  doorTie: 'Der Befreite wird den steilen, rauen Gang hinauf ans Licht gezogen. Geschichte 1 aus Platons Leben beginnt nach einem langen Aufstieg auf einen Berg.',
  colophon: PLATO_COLOPHON_DE,
};

/** The door's line, the text pages' own sentence (components/textpage/TextPageStories.astro). */
export const doorWhat = (life: string, countWord: string) =>
  `Agora Cosmica also tells ${life} in ${countWord} short stories, written with AI from the sources and read by a synthetic voice.`;

/** The same line in German, the German text pages' own sentence (components/textpage/TextPageStories.astro). */
export const doorWhatDe = (life: string, countWord: string) =>
  `Agora Cosmica erzählt ${life} auch in ${countWord} kurzen Geschichten, mit KI aus den Quellen geschrieben und von einer synthetischen Stimme gelesen.`;

/** Typographic apostrophes between letters and double quotes, for prose the data holds with straight ones.
 *  The edition's own dashes and every other mark stay. */
export const curly = (s: string) => s.replace(/(\p{L})'(\p{L})/gu, '$1’$2').replace(/"([^"]*)"/g, '“$1”');

/** Every straight quote and apostrophe set typographic, for Jowett's text on the cave page (its colophon says so). An
 *  opening mark follows the start, a space, a bracket or a dash. */
export const curlyAll = (s: string) =>
  s
    .replace(/([\p{L}\p{N}])'([\p{L}\p{N}])/gu, '$1’$2')
    .replace(/(^|[\s(\[—–-])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s(\[—–-])"/g, '$1“')
    .replace(/"/g, '”');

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
