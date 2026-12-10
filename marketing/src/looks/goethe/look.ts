// Goethe's look: his pictures, each behind its rights switch, our lines at them, and the Erlkönig page's own notes
// (who speaks, the old words, the readings of the print of 1789), its controls, the door's tie and the colophon.
// Checked against the sources. His verse is never typed here: the page reads it from data/texts/erlkoenig.mjs.
import { MEDIA_URL } from '../../lib/urls';

/* The rights switches, one per picture. A picture shows only while its switch is true, and the page reads whole
   without it: its caption, its credit and the words that point at it go with it. */
export const SHOW_SCHRIFTEN_1789 = true; // Wikimedia Commons, a Google Books scan, public domain; the copy's library not named
export const SHOW_SCHNORR = true; // the holder's photograph via Wikimedia Commons, CC BY-SA 4.0: shown whole, credit and links at it
export const SHOW_SCHUBERT_1821 = true; // Wikimedia Commons from IMSLP, public domain
export const SHOW_STIELER = true; // Wikimedia Commons, a faithful copy of a public domain painting
export const SHOW_FARBENKREIS_1810 = true; // the Internet Archive scan via Wikimedia Commons, public domain
export const SHOW_TAFEL_2_1810 = true; // the same volume

const P = `${MEDIA_URL}/images/goethe`;
const PLATES = 'Zur Farbenlehre, Tübingen: Cotta 1810, Tafelband. Scan des Internet Archive, über Wikimedia Commons, gemeinfrei.';

/** width and height are the attributes the page writes (half the file's pixels: every file is cut for 2x). */
export type Pic = { src: string; width: number; height: number };
/** A credit with links: plain words, or a label with its address. */
export type CreditPart = string | { label: string; href: string };

/** Goethe's Schriften, Band 8, Leipzig: Göschen 1789, pages 157 and 158 (two-tone scans). */
export const SCHRIFTEN_1789 = SHOW_SCHRIFTEN_1789
  ? {
      head: { src: `${P}/schriften-1789-s157-head-640.webp`, width: 320, height: 239 } as Pic,
      page157: { src: `${P}/schriften-1789-s157-760.webp`, width: 380, height: 662 } as Pic,
      page157rest: { src: `${P}/schriften-1789-s157-rest-716.webp`, width: 358, height: 376 } as Pic,
      page158: { src: `${P}/schriften-1789-s158-760.webp`, width: 380, height: 662 } as Pic,
      /** The head's alt text ends with the first stanza, read from the data module. */
      headAlt: 'Der Kopf einer gedruckten Buchseite in Fraktur. Oben die Kopfzeile „Erste Sammlung“ und die Seitenzahl 157. Darunter gesperrt der Titel „Erlkönig.“, ein kurzer Strich und die erste Strophe: ',
      headCap: 'Goethes Schriften, Band 8, Leipzig 1789, Seite 157.',
      creditShort: 'Scan: Google Books, über Wikimedia Commons, gemeinfrei.',
      page157Alt: 'Buchseite 157 in Fraktur: die Kopfzeile „Erste Sammlung“, der Titel „Erlkönig.“ und die Strophen eins bis vier der Ballade, deren Wortlaut auf dieser Seite steht.',
      page157Cap: 'Seite 157: der Titel und die Strophen eins bis vier.',
      page157restAlt: 'Der untere Teil der Buchseite 157 in Fraktur: die Strophen zwei bis vier der Ballade, deren Wortlaut auf dieser Seite steht.',
      page157restCap: 'Seite 157, weiter unten: die Strophen zwei bis vier.',
      page158Alt: 'Buchseite 158 in Fraktur: die Kopfzeile „Vermischte Gedichte“ und die Strophen fünf bis acht der Ballade, deren Wortlaut auf dieser Seite steht. Ein Strich schließt das Gedicht ab.',
      page158Cap: 'Seite 158: die Strophen fünf bis acht. Ein Strich schließt das Gedicht.',
      credit: 'Goethe’s Schriften. Achter Band. Leipzig: Göschen 1789. Scan: Google Books, über Wikimedia Commons, gemeinfrei. Der Scan ist rein schwarzweiß, der Ton des Papiers fehlt.',
    }
  : null;

/** Ludwig Ferdinand Schnorr von Carolsfeld, Der Erlkönig, about 1830 to 1835, whole: a crop would be an adaptation. */
export const SCHNORR = SHOW_SCHNORR
  ? {
      pic: { src: `${P}/schnorr-erlkoenig-904.webp`, width: 452, height: 357 } as Pic,
      alt: 'Ein Gemälde bei Nacht: Ein Reiter im roten Mantel hält ein blondes Kind an sich gedrückt und galoppiert über eine Brücke aus Stämmen. Links schaut ein alter Mann mit weißem Bart und einer Krone aus Zacken auf das Kind und hält die offenen Hände zur Seite, rechts strecken zwei junge Frauen in hellen Kleidern mit Kränzen im Haar die Arme aus. Dahinter dunkle Bäume im Wind, oben eine helle Wolke am Nachthimmel.',
      cap: 'Ludwig Ferdinand Schnorr von Carolsfeld, Der Erlkönig, gemalt um 1830 bis 1835. Der Vater drückt das Kind an sich und reitet weiter. Links der Erlkönig mit Krone und weißem Bart, rechts zwei seiner Töchter, die die Arme nach dem Kind ausstrecken.',
      credit: [
        'Öl auf Leinwand, Sammlung Schack, München, Inv. 11462. Foto: ',
        { label: 'Bayerische Staatsgemäldesammlungen', href: 'https://www.sammlung.pinakothek.de/en/artwork/0vxoW7Kx2V' },
        ', über ',
        { label: 'Wikimedia Commons', href: 'https://commons.wikimedia.org/wiki/File:Ludwig_Ferdinand_Schnorr_von_Carolsfeld_-_Der_Erlk%C3%B6nig_-_11462_-_Bavarian_State_Painting_Collections.jpg' },
        ', ',
        { label: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/deed.de' },
        '.',
      ] as CreditPart[],
    }
  : null;

/** The title page of Schubert's Erlkönig, Op. 1, Vienna: Cappi und Diabelli 1821, whole. */
export const SCHUBERT_1821 = SHOW_SCHUBERT_1821
  ? {
      pic: { src: `${P}/schubert-op1-1821-1152.webp`, width: 576, height: 421 } as Pic,
      alt: 'Ein gestochenes Titelblatt mit vielen Schwüngen: ERLKÖNIG, BALLADE von GÖTHE, in Musik gesetzt und Seiner Exzellenz dem hochgebohrnen Herrn Herrn Moritz Grafen von Dietrichstein in tiefer Ehrfurcht gewidmet von Franz Schubert. 1tes Werk. WIEN in Comission bey Cappi und Diabelli, am Graben No 1133.',
      cap: 'Das Titelblatt der ersten Ausgabe von Schuberts Lied, Wien 1821: »Erlkönig, Ballade von Göthe«, gewidmet Moritz Grafen von Dietrichstein, »1tes Werk«, also sein Opus 1. Gedruckt elf Jahre vor Goethes Tod.',
      credit: 'Über IMSLP und Wikimedia Commons, gemeinfrei.',
    }
  : null;

/** Joseph Karl Stieler, Goethe, 1828, head and shoulders: with the history section, never beside the story door. */
export const STIELER_1828 = SHOW_STIELER
  ? {
      pic: { src: `${P}/stieler-1828-480.webp`, width: 240, height: 300 } as Pic,
      alt: 'Gemaltes Brustbild eines alten Mannes mit grauem, zurückgekämmtem Haar. Er trägt einen dunklen Rock und ein weißes Halstuch und blickt zur Seite.',
      cap: 'Goethe im Jahr 1828, gemalt von Joseph Karl Stieler. Dafür saß Goethe ihm in Weimar Modell.',
      credit: 'Öl auf Leinwand, Neue Pinakothek München, WAF 1048. Foto über Wikimedia Commons, gemeinfrei.',
    }
  : null;

/** His colour circle, Plate I fig. 1 of the Farbenlehre, 1810, cut round. */
export const FARBENKREIS_1810 = SHOW_FARBENKREIS_1810
  ? {
      pic: { src: `${P}/farbenkreis-1810-440.webp`, width: 220, height: 220 } as Pic,
      alt: 'Ein gedruckter, von Hand kolorierter Ring aus sechs Feldern auf gelblichem Papier: oben Rot, dann im Uhrzeigersinn ein graues Violett, Blau, unten Grün, dann Gelb und Orange.',
      cap: 'Goethes Farbenkreis auf Tafel I der Farbenlehre, 1810, von Hand koloriert. Oben steht das Rot, unten das Grün. Auf hellem Grund stehen unsere Anmerkungen in diesem Rot, etwas vertieft.',
      credit: PLATES,
    }
  : null;

/** The top row of discs on Plate II, 1810: the dark mode's ground and yellow. */
export const TAFEL_2_1810 = SHOW_TAFEL_2_1810
  ? {
      pic: { src: `${P}/tafel-2-1810-768.webp`, width: 384, height: 135 } as Pic,
      alt: 'Ein Streifen einer gedruckten, von Hand kolorierten Tafel: vier helle runde Scheiben auf schwarzem Grund. Die erste ist ein heller Ring um ein schwarzes Feld, gelb und blau gerandet. Die zweite hat keinen farbigen Rand, die kleine dritte einen gelben, die vierte einen blauen.',
      cap: 'Aus Tafel II der Farbenlehre, 1810: helle Scheiben auf schwarzem Grund, drei von ihnen mit farbigem Rand.',
      credit: PLATES,
    }
  : null;

/* The Erlkönig page: who speaks, per stanza (line index: the speaker who begins there). */
export const VOICES: Record<number, string>[] = [
  { 0: 'Erzähler' },
  { 0: 'Vater', 1: 'Sohn', 3: 'Vater' },
  { 0: 'Erlkönig' },
  { 0: 'Sohn', 2: 'Vater' },
  { 0: 'Erlkönig' },
  { 0: 'Sohn', 2: 'Vater' },
  { 0: 'Erlkönig', 2: 'Sohn' },
  { 0: 'Erzähler' },
];

/** Our plain word for an old one, keyed "stanza.line" (0-based): the word as the line prints it, then ours. */
export const GLOSSES: Record<string, [string, string]> = {
  '1.0': ['birgst', 'versteckst'],
  '1.2': ['Schweif', 'hier wohl die Schleppe eines Gewandes'],
  '2.3': ['gülden', 'golden'],
  '4.1': ['warten', 'pflegen, umsorgen'],
  '4.2': ['Reihn', 'Reigen, ein Tanz im Kreis'],
  '6.3': ['ein Leids getan', 'wehgetan'],
  '7.0': ['grauset’s', 'es graut ihm'],
};

/** The print of 1789, read off the two scans, only the lines that read or break differently. [..] differs from the
    text the page sets, {..} is a word our notes explain, | is where the print turns the verse over. Everything
    outside [..] must equal the data module's line, or the build fails. The long s stands as s. */
export const READINGS_1789: Record<string, string> = {
  '1.0': 'Mein Sohn, was {birgst} du so bang dein|Gesicht? —',
  '2.0': '„Du liebes Kind, komm, geh mit [mir;]',
  '2.1': '[„]Gar schöne Spiele spiel’ ich mit [dir,]',
  '2.2': '[„Manch] bunte Blumen sind an dem Strand,',
  '2.3': '[„]Meine Mutter hat manch {gülden} Gewand.“ —',
  '3.2': '[Sey] ruhig, bleibe ruhig, mein Kind;',
  '4.1': '[„]Meine Töchter sollen dich {warten} [schön:]',
  '4.2': '[„]Meine Töchter führen den nächtlichen {Reihn}[,]',
  '4.3': '[„]Und wiegen und tanzen und singen dich ein.“ —',
  '5.0': 'Mein Vater, mein Vater, und siehst du|nicht dort',
  '5.2': 'Mein Sohn, mein Sohn, ich seh’ es [genau;]',
  '6.0': '„Ich liebe dich, mich [reitzt] deine schöne Ge-|stalt;',
  '6.1': '[„]Und bist du nicht willig, so brauch’ ich Ge-|[walt!]“ —',
  '6.3': 'Erlkönig hat mir {ein Leids} [gethan]! —',
  '7.0': 'Dem Vater {grauset’s}[,] er [reiter] geschwind,',
  '7.2': 'Erreicht den Hof mit Mühe und [Noth];',
  '7.3': 'In seinen Armen das Kind war [todt].',
};
/** What the sentence on the print counts: lines that read differently, signs at a word's end, verses turned over. */
export const READINGS_COUNT = { differ: 15, signs: 7, turns: 4 };

export const POEM_LABEL = 'Erlkönig, das Gedicht';
export const AS_1789 = 'Wie 1789 gedruckt';
export const AS_NOW = 'Zum Text dieser Seite';
export const NOTE_1789 =
  'So steht die Ballade 1789 in Goethes Schriften, Band 8, auf den Seiten 157 und 158. Dort ist sie in Fraktur gesetzt, hier in Antiqua und mit rundem s. Was vom Text dieser Seite abweicht, ist durchgehend unterstrichen. Gepunktet unterstrichen sind die Wörter, die wir erklären.';
export const HIDE = 'Unsere Anmerkungen ausblenden';
export const SHOW = 'Unsere Anmerkungen zeigen';
export const KEY =
  'Die Verse sind Goethes Worte. Was kursiv und in Farbe steht, ist von uns: die Namen der Sprecher und die Erklärungen alter Wörter. Im Gedicht selbst endet jede wörtliche Rede mit einem Gedankenstrich.';
/** {year} and {place} come from story 1 as the shared door reads it. */
export const DOOR_TIE = 'Die erste Geschichte beginnt am {year} auf der {place}.';

export const PRINT = {
  h: 'Der Druck von 1789',
  p1: 'Im achten Band von Goethes Schriften, 1789 bei Göschen in Leipzig erschienen, steht die Ballade auf den Seiten 157 und 158, gesetzt in Fraktur.',
  p2: 'In 15 der 32 Verse liest sich der Druck anders als der Text dieser Seite. Es heißt „Sey ruhig“ statt „Sei ruhig“ und „reitzt“ statt „reizt“, „gethan“ und „Noth“ stehen mit th, „todt“ mit dt. An sieben Stellen weicht ein Satzzeichen ab, so steht nach „geh mit mir“ ein Strichpunkt statt des Ausrufezeichens und nach „so brauch’ ich Gewalt“ ein Ausrufezeichen statt des Punkts. Jeder Vers, den der Erlkönig spricht, beginnt mit einem Anführungszeichen. Vier lange Verse sind umbrochen, ihr Rest steht weit eingerückt in der nächsten Zeile.',
  p3: 'Am Anfang des Gedichts lässt sich der Text auf diese Lesart umstellen.',
};

export const COLOURS = {
  h: 'Bunt, gülden, grau',
  p1: 'Nur drei Farbwörter stehen in der Ballade. Bunt sind die Blumen und gülden die Gewänder, mit denen der Erlkönig lockt. Grau sind die Weiden, die der Vater sieht.',
  p2: '1810, 28 Jahre nach dem ersten Druck der Ballade, erschien Goethes Farbenlehre. Die erste Figur ihres Tafelbands ist dieser Farbenkreis.',
};

/** The colophon, "Schrift und Farben". */
export const COLOPHON_HEAD = 'Schrift und Farben';
export const COLOPHON = [
  'Titel und Verse stehen in Old Standard, einer Schrift von heute in klassizistischer Art. Die Leser von 1789 sahen die Ballade in Fraktur, wie die Seiten aus diesem Jahr zeigen. Unsere Texte stehen in Literata. Beide Schriften sind unter der SIL Open Font License frei.',
  'Das Rot, das Gelb und das Schwarz dieser Seite sind an den Tafeln der Farbenlehre von 1810 gemessen. Das Rot unserer Anmerkungen ist das Rot oben im Farbenkreis, für die Lesbarkeit etwas vertieft. Auf dunklem Grund stehen sie im Gelb vom Rand der hellen Scheiben auf Tafel II, und der dunkle Grund ist das Schwarz dieser Tafel. Der helle Grund ist ein kühles Grau aus der Palette des Hauses.',
];
