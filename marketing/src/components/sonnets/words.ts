// The sonnet pages' own labels in both languages. Our notes, captions and readings of the poems exist in
// English only: a German page shows them marked as English and says so.
export type Lang = 'en' | 'de';

export interface Words {
  listen: string;
  pause: string;
  voice: string;
  as1609: string;
  asToday: string;
  hide: string;
  show: string;
  turn: string;
  /** The sentence on the two inks, around the ink's name; the clause on the type stands only where the verse is
      set in it (wide screens). */
  inks: [string, string, string, string];
  inkLight: string;
  inkDark: string;
  back: string;
  next: (n: number) => string;
  nextHere: (n: number) => string;
  stripLabel: (n: number) => string;
  /** Under the strip on a phone: the woodcut above it and the lines on it. */
  stripCap: (n: number, printedAs?: number) => string;
  ourNote: string;
  plain: string;
  where: string;
  cite: string;
  copy: string;
  print: string;
  copied: string;
  copyFailed: string;
  begins: (n: number, count: string) => string;
  eight: string;
  readLines: string;
  whatAre: string;
  facts: string;
  face: string;
  previous: string;
  following: string;
  /** Shown on the German page only: which of our texts are not written in German yet. */
  missing?: string;
  finis: string;
  open: string;
  close: string;
}

export const WORDS: Record<Lang, Words> = {
  en: {
    listen: 'Listen',
    pause: 'Pause',
    voice: 'a synthetic voice',
    as1609: 'as printed in 1609',
    asToday: 'in today’s spelling',
    hide: 'Hide our notes',
    show: 'Show our notes',
    turn: 'the turn',
    inks: ['The fourteen lines are his', ', set in a revival of an old printing type', '. Whatever is ', ' or in italics is ours.'],
    inkLight: 'red',
    inkDark: 'gold',
    back: 'All the sonnets',
    next: (n) => `read next, Sonnet ${n}`,
    nextHere: (n) => `the next set out here, Sonnet ${n}`,
    stripLabel: (n) => `The first printing of Sonnet ${n}, 1609. Go to the page as printed.`,
    stripCap: (n, printedAs) =>
      printedAs
        ? `The title page’s woodcut and Sonnet ${n}, printed as ${printedAs}, London 1609`
        : `The title page’s woodcut and Sonnet ${n} as first printed, London 1609`,
    ourNote: 'Our note.',
    plain: 'Plain English, our version',
    where: 'Where it sits among the 154.',
    cite: 'Cite this page.',
    copy: 'Copy',
    print: 'Print one page',
    copied: 'Copied',
    copyFailed: 'Copy did not work here',
    begins: (n, count) => `So begins story ${n} of his life in ${count} short stories, written with AI from the sources and read by a synthetic voice.`,
    eight: 'The eight, each with a short note.',
    readLines: 'Read the fourteen lines',
    whatAre: 'What the sonnets are.',
    facts: 'Three facts about the book.',
    face: 'Which face is really his?',
    previous: 'before it here',
    following: 'after it here',
    finis: 'Finis.',
    open: '“',
    close: '”',
  },
  de: {
    listen: 'Anhören',
    pause: 'Pause',
    voice: 'eine synthetische Stimme',
    as1609: 'wie 1609 gedruckt',
    asToday: 'in heutiger Schreibung',
    hide: 'Unsere Anmerkungen ausblenden',
    show: 'Unsere Anmerkungen zeigen',
    turn: 'die Wende',
    inks: ['Die vierzehn Zeilen sind von ihm', ', gesetzt in einer Nachbildung einer alten Druckschrift', '. Was ', ' oder kursiv ist, stammt von uns.'],
    inkLight: 'rot',
    inkDark: 'golden',
    back: 'Alle Sonette',
    next: (n) => `als Nächstes, Sonett ${n}`,
    nextHere: (n) => `das nächste hier, Sonett ${n}`,
    stripLabel: (n) => `Der erste Druck von Sonett ${n}, 1609. Zur Seite, wie sie gedruckt wurde.`,
    stripCap: (n, printedAs) =>
      printedAs
        ? `Der Holzschnitt des Titelblatts und Sonett ${n}, gedruckt als ${printedAs}, London 1609`
        : `Der Holzschnitt des Titelblatts und Sonett ${n} im ersten Druck, London 1609`,
    ourNote: 'Unsere Anmerkung.',
    plain: 'In einfachem Englisch, unsere Fassung',
    where: 'Wo es unter den 154 steht.',
    cite: 'Diese Seite zitieren.',
    copy: 'Kopieren',
    print: 'Eine Seite drucken',
    copied: 'Kopiert',
    copyFailed: 'Kopieren ging hier nicht',
    begins: (n, count) => `So beginnt Geschichte ${n} seines Lebens in ${count} kurzen Geschichten, mit KI aus den Quellen geschrieben und von einer synthetischen Stimme gelesen.`,
    eight: 'Die acht, jedes mit einer kurzen Anmerkung.',
    readLines: 'Die vierzehn Zeilen lesen',
    whatAre: 'Was die Sonette sind.',
    facts: 'Drei Tatsachen über das Buch.',
    face: 'Welches Gesicht ist wirklich seines?',
    previous: 'davor hier',
    following: 'danach hier',
    missing: 'Unsere Anmerkungen, Bildtexte und Erläuterungen gibt es bisher nur auf Englisch.',
    finis: 'Finis.',
    open: '„',
    close: '“',
  },
};

/** The first sentence of a story's opening, as the stories file holds it. */
export const firstSentence = (opening: string) => {
  const cut = opening.search(/[.!?](\s|$)/);
  return (cut < 0 ? opening : opening.slice(0, cut + 1)).trim();
};

/** Typographic quotes: in the period face a straight quote reads as a typewriter mark. */
export const curly = (t: string) => t.replace(/'/g, '’');
