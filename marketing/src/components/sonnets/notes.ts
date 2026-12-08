// What these pages add around each sonnet: rhyme letters, the turn, old words explained, our plain-English
// version, the 1609 spelling. The verse itself is never here, it comes from data/poems/shakespeare.mjs.

export interface Gloss {
  /** Verse line, counted from 1. */
  line: number;
  /** The word as the edition prints it, curly apostrophe included. */
  word: string;
  note: string;
}

export interface SonnetNotes {
  /** One rhyme letter per verse line. */
  rhyme: string;
  /** The line the argument turns on, where a source names it. */
  turn?: number;
  glosses: Gloss[];
  /** Our plain-English version, told about the poem, never in its voice. */
  plain: string;
  /** The 1609 Quarto's spelling, line for line. */
  quarto?: string[];
  /** Our note, where the data module's intro addresses the reader. */
  note?: string;
}

export const SONNET_NOTES: Record<string, SonnetNotes> = {
  s18: {
    rhyme: 'ababcdcdefefgg',
    turn: 9,
    glosses: [
      { line: 2, word: 'temperate', note: 'mild and steady, in weather and in temper' },
      { line: 4, word: 'lease', note: 'a term that runs out, like a rented house' },
      { line: 5, word: 'eye of heaven', note: 'the sun' },
      { line: 6, word: 'complexion', note: 'the face of the sun, and in his day also a temperament' },
      { line: 8, word: 'untrimm’d', note: 'stripped of its finery, or like a sail not set to the wind' },
      { line: 10, word: 'ow’st', note: 'ownest, and also owest, as if beauty were a loan' },
    ],
    plain:
      'Should he compare the one he loves to a summer’s day? The beloved is lovelier and milder. Rough winds shake the May buds, and summer’s time runs out too soon. The sun is sometimes too hot and often clouded over, and every beautiful thing loses its beauty in the end, by accident or by nature’s course. But the beloved’s summer will not fade or lose its beauty, and Death will not boast of holding the beloved in his shadow, because these lines carry that beauty on through time. As long as people breathe and see, this poem lives, and it keeps the beloved alive.',
    quarto: [
      'Shall I compare thee to a Summers day?',
      'Thou art more louely and more temperate:',
      'Rough windes do shake the darling buds of Maie,',
      'And Sommers lease hath all too short a date:',
      'Sometime too hot the eye of heauen shines,',
      'And often is his gold complexion dimm\'d,',
      'And euery faire from faire some-time declines,',
      'By chance, or natures changing course vntrim\'d:',
      'But thy eternall Sommer shall not fade,',
      'Nor loose possession of that faire thou ow\'st,',
      'Nor shall death brag thou wandr\'st in his shade,',
      'When in eternall lines to time thou grow\'st,',
      'So long as men can breath or eyes can see,',
      'So long liues this, and this giues life to thee,',
    ],
  },
  s29: {
    rhyme: 'ababcdcdebebgg',
    glosses: [],
    plain:
      'When luck and people have turned against him, he weeps alone over being an outcast, cries to a heaven that will not listen, and curses his fate. He wishes he were someone with better prospects, better looks and more friends, envies one man’s talent and another’s range, and takes least pleasure in what he usually enjoys most. Then, in the middle of this self-contempt, he happens to think of the beloved, and his mood rises like a lark at daybreak, singing at heaven’s gate. Remembering that love makes him so rich that he would not change places with a king.',
  },
  s30: {
    rhyme: 'ababcdcdefefgg',
    glosses: [],
    plain:
      'In quiet hours of thought, when he calls up the past, he sighs for the many things he wanted and never got, and grieves again over time wasted. Eyes not used to tears fill up for dear friends lost to death, and he weeps over loves long finished and mourns faces long gone. He goes from one old grief to the next and counts out the sad account again, paying it as if it had never been paid. But if he thinks of his dear friend meanwhile, every loss is made good and the sorrow ends.',
  },
  s60: {
    rhyme: 'ababcdcdefefgg',
    glosses: [],
    plain:
      'Like waves running up a pebbled shore, our minutes hurry to their end, each one taking the place of the one before. A newborn comes into the light, crawls on to its prime, and once it is crowned, dark eclipses fight against its glory, and Time, which gave the gift, now ruins it. Time pierces the bloom of youth, digs lines into a lovely forehead, feeds on the rarest things nature makes, and nothing stands that his scythe will not cut down. And still, the poet hopes, his verse will stand in times to come and praise the beloved, despite Time’s cruel hand.',
  },
  s65: {
    rhyme: 'ababcdcdefefgg',
    glosses: [],
    plain:
      'If brass, stone, earth and the endless sea all give way to death, how can beauty, no stronger than a flower, hold out against such force? How can summer’s sweet breath survive the siege of battering days, when rock and gates of steel decay in time? A frightening thought: where can Time’s finest jewel hide from Time himself? What hand can hold back his quick foot, or stop him robbing beauty? None, unless one miracle works, that the poet’s love may go on shining in black ink.',
  },
  s73: {
    rhyme: 'ababcdcdefefgg',
    glosses: [],
    note:
      'Three images for growing old: bare autumn branches, fading twilight, a fire down to its embers. Then a quiet last line about loving well what must soon be left.',
    plain:
      'In him the beloved can see late autumn, a few yellow leaves or none on branches shaking in the cold, like the ruined choir of a church where birds sang not long ago. In him the beloved sees the last light after sunset, soon taken by black night, which is death’s double and closes everything in rest. In him the beloved sees a fire’s last glow on the ashes of its youth, dying on the very fuel that once fed it. Seeing this makes the beloved’s love stronger, to love well what must soon be left.',
  },
  s116: {
    rhyme: 'ababcdcdefefgg',
    glosses: [],
    plain:
      'He will admit no obstacle to the marriage of true minds. Love is not love if it changes when it finds a change, or pulls away when the other pulls away. It is a fixed mark that looks on storms and is never shaken, the star that guides every lost ship, whose height can be measured though its worth is beyond knowing. Love is not Time’s fool, even if rosy lips and cheeks fall within the sweep of his sickle. It does not change with his brief hours and weeks, but holds out to the edge of doom. If this is wrong and can be proved against him, then he never wrote and no man ever loved.',
  },
  s130: {
    rhyme: 'ababcdcdefefgg',
    turn: 13,
    glosses: [
      { line: 5, word: 'damask’d', note: 'like damask roses, mingled red and white' },
    ],
    plain:
      'His mistress’s eyes are nothing like the sun. Coral is far redder than her lips, her breasts are a dull brown next to snow, and if hair is wire, black wire grows on her head. He has seen roses mingled red and white, but no such roses in her cheeks, and some perfumes smell sweeter than her breath. He loves to hear her speak, though music sounds better. He never saw a goddess walk, and his mistress walks on the ground. And yet, he swears, his love is as rare as any woman ever praised with false comparisons.',
  },
};

/** Where the eight sit in the sequence of 154, as the strip groups them. */
export const SEQUENCE_GROUPS = [
  { from: 1, to: 17, key: 'heirs', label: '1 to 17 urge a young man to have children, so his beauty lives on' },
  { from: 18, to: 126, key: 'youth', label: '18 to 126 go on speaking to the young man' },
  { from: 127, to: 152, key: 'lady', label: '127 to 152 speak of a dark-haired woman' },
  { from: 153, to: 154, key: 'last', label: '153 and 154 fit neither group' },
] as const;
