// Leonardo's look: the pictures of his Vitruvian pages, each behind its own rights switch, and the words of ours that
// stand around his texts (key, notes, captions, alts, our count, the colophon), in English and German. His texts and
// the pages' own sentences stay in the data modules and the page files.
import { MEDIA_URL } from '../../lib/urls';

const P = `${MEDIA_URL}/images/leonardo`;

/** The colour photograph of the sheet, 2019 (CC BY-SA 4.0; the Italian code's non-profit exemption). Whole and
 *  unaltered, never linked at full size, never a share image. Off: the page keeps the plate of 1883. */
export const SHOW_VENICE = true;
/** Richter 1883, Plate XVIII, the whole book page (public domain). */
export const SHOW_PLATE_1883 = true;
/** A piece of the scale under the figure, cut from Plate XVIII, levels raised (the caption says so). */
export const SHOW_SCALE_BAND = true;
/** Richter 1883, page 182 whole (public domain). */
export const SHOW_P182 = true;
/** Two crops of page 182 at the misprint (public domain). */
export const SHOW_P182_SLIP = true;
/** Richter 1883, page 183: paragraph 346 with its arm (public domain). */
export const SHOW_P183_346 = true;
/** Richter 1883, page 183: the last lines of 343 (public domain). */
export const SHOW_P183_END = true;
/** Paris Ms B f. 3v in the facsimile of 1883, taken through archive.org before 10 Dec 2026: off if a read of its
 *  terms finds a ban on automated reading. */
export const SHOW_MS_B_3V = true;

export type Lang = 'en' | 'de';
type Words = Record<Lang, string>;
export interface Img {
  src: string;
  width: number;
  height: number;
}

const PD_RICHTER = 'Jean Paul Richter, The Literary Works of Leonardo da Vinci, vol. 1 (London: Sampson Low, 1883). Public domain.';

export const VENICE = SHOW_VENICE
  ? {
      jpg: { src: `${P}/vitruvian-venice-633x900.jpg`, width: 633, height: 900 },
      webp: { src: `${P}/vitruvian-venice-633x900.webp`, width: 633, height: 900 },
      webpLarge: { src: `${P}/vitruvian-venice-1126x1600.webp`, width: 1126, height: 1600 },
      /** The store row's label word for word, "not the painting" read as "not the drawing". */
      label:
        'Vitruvian Man. Leonardo da Vinci. Public domain work. Reproduction from Wikimedia Commons. The museum labels the reproduction, not the drawing. Non-profit cultural use. Photographed in November 2019. Reproduction of the Venice drawing; this file is not a measurement of its present colour. Holder: Gallerie dell’Accademia, Venice. Italian Codice dei beni culturali, art. 108 comma 3-bis: exemption for non-profit study, research and promotion of knowledge of the cultural heritage. Photo: Paris Orlando, CC BY-SA 4.0',
      licence: { text: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      /** Before the English label on the German page. It names no place: the sheet was on loan that month. */
      labelDe: 'Das Foto zeigt das ganze Blatt, aufgenommen im November 2019.',
      /** The Commons record, named by its title and author, without a link. */
      source: {
        en: {
          label: 'Wikimedia Commons, the record of the photograph of the sheet shown on this page: “File:Vitruvian Man by Leonardo da Vinci.jpg”, by Paris Orlando',
          note: 'The photograph of November 2019 by Paris Orlando, and its licence.',
        },
        de: {
          label: 'Wikimedia Commons, der Eintrag zum Foto des Blatts auf dieser Seite: „File:Vitruvian Man by Leonardo da Vinci.jpg“, von Paris Orlando',
          note: 'Das Foto vom November 2019 von Paris Orlando und seine Lizenz.',
        },
      },
    }
  : null;

export const PLATE = SHOW_PLATE_1883
  ? {
      img: { src: `${P}/richter-1883-plate-xviii-600.jpg`, width: 600, height: 889 } as Img,
      alt: {
        en: 'The same sheet as a grey plate on a page of a book, with the book’s wide margins.',
        de: 'Dasselbe Blatt als graue Tafel auf einer Buchseite, mit den breiten Rändern des Buchs.',
      } as Words,
      credit: {
        en: 'The whole sheet as Plate XVIII of Jean Paul Richter, The Literary Works of Leonardo da Vinci (London, 1883), a printed reproduction.',
        de: 'Das ganze Blatt als Tafel XVIII in Jean Paul Richter, The Literary Works of Leonardo da Vinci (London, 1883), eine gedruckte Wiedergabe.',
      } as Words,
      licence: 'Public domain.',
      more: { en: 'The printed page of the text', de: 'Die gedruckte Seite mit dem Text' } as Words,
    }
  : null;

export const SCALE = SHOW_SCALE_BAND
  ? {
      img: { src: `${P}/richter-1883-plate-xviii-scale.jpg`, width: 699, height: 156 } as Img,
      alt: {
        en: 'The left end of a ruled line: five small ticks close together, then three ticks set wider. Under them two short words in mirror writing.',
        de: 'Das linke Ende einer Linie mit Teilstrichen: fünf kleine Striche dicht beieinander, dann drei in weiterem Abstand. Darunter zwei kurze Wörter in Spiegelschrift.',
      } as Words,
      caption: {
        en: 'His scale as printed in 1883, levels raised: four fingers, then palms.',
        de: 'Sein Maßstab im Druck von 1883, Kontrast angehoben: vier Finger, dann Handbreiten.',
      } as Words,
    }
  : null;

export const P182 = SHOW_P182
  ? {
      img: { src: `${P}/richter-1883-p182-1000.jpg`, width: 1000, height: 1481 } as Img,
      alt: {
        en: 'A printed book page in two columns under the number 343: Italian on the left, English on the right. The Italian is set in type on this page.',
        de: 'Eine gedruckte Buchseite in zwei Spalten unter der Nummer 343: links Italienisch, rechts Englisch. Das Italienische steht auf dieser Seite auch als Text.',
      } as Words,
      caption: {
        en: 'Page 182 of Richter’s first volume, London 1883. Paragraph 343 begins under the mark “Ven.”: his Italian on the left, Richter’s English on the right. It ends on page 183.',
        de: 'Seite 182 in Richters erstem Band, London 1883. Absatz 343 beginnt unter dem Zeichen „Ven.“: links sein Italienisch, rechts Richters Englisch. Er endet auf Seite 183.',
      } as Words,
      credit: PD_RICHTER,
    }
  : null;

export const SLIP = SHOW_P182_SLIP
  ? {
      it: { src: `${P}/richter-1883-p182-decimo.jpg`, width: 640, height: 100 } as Img,
      en: { src: `${P}/richter-1883-p182-length.jpg`, width: 640, height: 58 } as Img,
      altIt: {
        en: 'Three printed lines in Italian. Across the second and the third: è il decimo dell’altezza del uomo.',
        de: 'Drei gedruckte Zeilen Italienisch. In der zweiten und dritten: è il decimo dell’altezza del uomo.',
      } as Words,
      altEn: {
        en: 'Two printed lines in English: From the roots of the hair to the bottom of the chin is the length of a man’s height.',
        de: 'Zwei gedruckte Zeilen Englisch: From the roots of the hair to the bottom of the chin is the length of a man’s height.',
      } as Words,
      caption: {
        en: 'Richter 1883, page 182: the Italian, and the English beside it.',
        de: 'Richter 1883, Seite 182: das Italienische und das Englische daneben.',
      } as Words,
    }
  : null;

export const P183_346 = SHOW_P183_346
  ? {
      img: { src: `${P}/richter-1883-p183-346.jpg`, width: 1240, height: 260 } as Img,
      alt: {
        en: 'A printed passage numbered 346 under the mark B. 3b: Italian on the left, English on the right. Between them a small engraved arm under a line marked in four parts.',
        de: 'Ein gedruckter Absatz mit der Nummer 346 unter dem Zeichen B. 3b: links Italienisch, rechts Englisch. Dazwischen ein kleiner gestochener Arm unter einer Linie mit vier Teilen.',
      } as Words,
      caption: {
        en: 'Richter printed the second of these notes as his paragraph 346, with a small cut of an arm under a line marked in four. It stands on page 183, the page where paragraph 343 ends.',
        de: 'Die zweite dieser Notizen druckte Richter als seinen Absatz 346, mit einem kleinen Stich eines Arms unter einer Linie mit vier Teilen. Er steht auf Seite 183, der Seite, auf der Absatz 343 endet.',
      } as Words,
      credit: PD_RICHTER,
    }
  : null;

export const P183_END = SHOW_P183_END
  ? {
      it: { src: `${P}/richter-1883-p183-end-it.jpg`, width: 598, height: 102 } as Img,
      en: { src: `${P}/richter-1883-p183-end-en.jpg`, width: 602, height: 102 } as Img,
      altIt: {
        en: 'Three printed lines in Italian. The last words: ed è ’l terzo del uolto.',
        de: 'Drei gedruckte Zeilen Italienisch. Die letzten Worte: ed è ’l terzo del uolto.',
      } as Words,
      altEn: {
        en: 'Three printed lines in English. The last words: a third of the face.',
        de: 'Drei gedruckte Zeilen Englisch. Die letzten Worte: a third of the face.',
      } as Words,
      caption: {
        en: 'The last lines of paragraph 343, at the head of page 183: the Italian, and Richter’s English.',
        de: 'Die letzten Zeilen von Absatz 343, oben auf Seite 183: das Italienische und Richters Englisch.',
      } as Words,
    }
  : null;

export const MS_B = SHOW_MS_B_3V
  ? {
      img: { src: `${P}/paris-ms-b-3v-lines.jpg`, width: 780, height: 315 } as Img,
      alt: {
        en: 'Lines of small brown handwriting on a stained page, two short notes. The letters lean and run from right to left.',
        de: 'Zeilen in kleiner brauner Handschrift auf einer fleckigen Seite, zwei kurze Notizen. Die Buchstaben sind geneigt und laufen von rechts nach links.',
      } as Words,
      altTurned: {
        en: 'The same lines turned left to right.',
        de: 'Dieselben Zeilen, von links nach rechts gewendet.',
      } as Words,
      as: { en: 'As the facsimile of 1883 prints them', de: 'Wie das Faksimile von 1883 sie druckt' } as Words,
      turned: {
        en: 'The same lines turned by us, as a mirror shows them',
        de: 'Dieselben Zeilen, von uns gewendet, wie ein Spiegel sie zeigt',
      } as Words,
      caption: {
        en: 'His hand, from right to left: lines from a page of his Paris notebook B, folio 3 verso. They are two notes on the proportions of the foot, the leg and the arm.',
        de: 'Seine Hand, von rechts nach links: Zeilen von einer Seite seines Pariser Notizbuchs B, Blatt 3 verso. Es sind zwei Notizen zu den Verhältnissen von Fuß, Bein und Arm.',
      } as Words,
      /** The row's holder and licence words, shown whole. */
      credit:
        'Institut de France, Paris (Ms. B and Ms. D); facsimile by C. Ravaisson-Mollien, Paris 1883. Public domain by age (published Paris, A. Quantin, 1883; editor Charles Ravaisson-Mollien d. 1919). Photolithographic facsimile of a public-domain manuscript: no new right under EU Directive 2019/790 art. 14 / UrhG s.68.',
    }
  : null;

/** Our words around his texts. */
export const WORDS = {
  en: {
    key: 'In his two texts, upright letters are Leonardo’s words. Italic or plainer letters are ours.',
    hide: 'Hide our notes',
    show: 'Show our notes',
    gloss: [
      ['palm', '1/24 of the man'],
      ['cubit', '1/4'],
      ['pace', 'here the whole man'],
    ] as [string, string][],
    listNote: 'Set here one measure to a line, with our count of each part in the margin. The words and the points are Richter’s.',
    itNote: 'Set here one measure to a line. The words, the dots and the points are Richter’s.',
    faceNote: 'Here a third of the face, not of the height.',
    slip: 'A misprint of 1883. Richter’s printed English has “the length of a man’s height” in this line. His Italian has “il decimo”, the tenth.',
    storyLabel: (n: number) => `Story ${n} begins:`,
    doorAria: 'The stories',
    countCap: 'Our count, not his drawing',
    count1: (a: string, b: string) => `By the text above, “${a}” and “${b}”. Counted so, the foot is a sixth of a man.`,
    names1: ['a foot, 4 palms', 'a man, 24 palms'],
    count2: (a: string) => `The text below says: “${a}”`,
    names2: ['a foot', 'a man'],
    countEnd: 'The two texts do not agree on the foot.',
    copies: 'The sheet is shown here twice: in a photograph of 2019 and as a plate from a book printed in 1883. Both are shown whole and credited, on a page without ads.',
  },
  de: {
    key: 'In seinen beiden Texten: aufrecht in der alten Schrift Leonardos Worte, schlichter oder kursiv von uns.',
    hide: 'Unsere Anmerkungen ausblenden',
    show: 'Unsere Anmerkungen einblenden',
    underNote: 'Unter jedem Maß steht unser Deutsch.',
    listNote: 'Hier ein Maß je Zeile gesetzt, am Rand unsere Rechnung für jeden Teil. Die Worte, die Punkte und die Zeichen sind die von Richter.',
    aboveNote: 'Hier ein Maß je Zeile gesetzt. Die Worte, die Punkte und die Zeichen sind die von Richter.',
    faceNote: 'Hier ein Drittel des Gesichts, nicht der Körpergröße.',
    slip: 'Ein Druckfehler von 1883. In Richters englischer Spalte steht in dieser Zeile „the length of a man’s height“, die Länge der Körpergröße. Sein Italienisch hat „il decimo“, das Zehntel.',
    storyLabel: (n: number) => `Geschichte ${n} beginnt:`,
    doorAria: 'Die Geschichten',
    countCap: 'Unsere Rechnung, nicht seine Zeichnung',
    count1: (a: string, b: string) => `Der Text über der Figur zählt: ${a} und ${b}. So gerechnet ist der Fuß ein Sechstel des Menschen.`,
    names1: ['ein Fuß, 4 Handbreiten', 'ein Mensch, 24 Handbreiten'],
    count2: (a: string) => `Der Text unter der Figur sagt es anders: ${a}`,
    names2: ['ein Fuß', 'ein Mensch'],
    countEnd: 'Die beiden Texte sind sich beim Fuß nicht einig.',
    copies: 'Das Blatt ist hier zweimal zu sehen: in einem Foto von 2019 und als Tafel aus einem Buch, das 1883 gedruckt wurde. Beide sind ganz und mit Nachweis zu sehen, auf einer Seite ohne Werbung.',
  },
};

/** The colophon: the type, the colours and the pictures of this look. */
export const COLOPHON: Words = {
  en: 'Leonardo’s words, the headings and our notes are set in EB Garamond, a face of today drawn after a type specimen of 1592 that shows Claude Garamond’s roman and Granjon’s italic. Our own text is set in Literata, a reading face of today. The sheet is written by hand, so no typeface on this page is of Leonardo’s time. The dark ink is read from the strokes of the sheet in the photograph of 2019, the red from a red chalk drawing, made darker until small letters read. The grey of the wall is the house’s. By night the wall and the letters are read from a volume of the 1883 facsimile of his notebook, its dark board and its paper, and the pages of 1883 are dimmed. The photograph of the sheet is never changed. The piece of his scale under the title is cut from the plate of 1883, with its levels raised. The two ruled lines of our count are ours. The page follows the sheet: the text above the figure, the figure, the text below it.',
  de: 'Leonardos Worte, die Überschriften und unsere Notizen sind in EB Garamond gesetzt, einer Schrift von heute nach einem Schriftmusterblatt von 1592 mit Claude Garamonds Antiqua und Granjons Kursive. Unser eigener Text steht in Literata, einer Leseschrift von heute. Das Blatt ist mit der Hand geschrieben, keine Druckschrift auf dieser Seite stammt also aus Leonardos Zeit. Die dunkle Tinte ist an den Strichen des Blatts im Foto von 2019 abgelesen, das Rot an einer Rötelzeichnung, dunkler gemacht, bis kleine Buchstaben lesbar sind. Das Grau der Wand ist das des Hauses. Bei Nacht sind die Wand und die Buchstaben an einem Band des Faksimiles seines Notizbuchs von 1883 abgelesen, an seinem dunklen Deckel und seinem Papier, und die Seiten von 1883 sind abgedunkelt. Das Foto des Blatts wird nie verändert. Das Stück seines Maßstabs unter dem Titel ist aus der Tafel von 1883 geschnitten, der Kontrast angehoben. Die beiden Linien unserer Rechnung sind von uns. Die Seite folgt dem Blatt: der Text über der Figur, die Figur, der Text darunter.',
};
