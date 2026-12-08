// Jane Austen, thirty-three passages from her six novels by novel, volume and chapter, and four lines that are not in the novels.
// Generated from the research sources: regenerate it, never edit it by hand. Plain ESM, not
// TypeScript: the Node sitemap script imports the registry, which imports this.

/** The page's own path. Its crawl status follows the registry's flag. */
export const AUSTEN_QUOTES_PATH = '/figures/jane-austen/quotes';

/** The six novel texts, in the page's order; each hash is of the file read. */
export const austenNovels = [
  {
    "id": "sense-and-sensibility",
    "title": "Sense and Sensibility",
    "gutenbergEbook": 21839,
    "year": "1811",
    "url": "https://www.gutenberg.org/ebooks/21839",
    "sha256": "a63080f892d5193dfba112a3615ff13e936c9e802361dbc1f68881c65567c021"
  },
  {
    "id": "pride-and-prejudice",
    "title": "Pride and Prejudice",
    "gutenbergEbook": 1342,
    "year": "1813",
    "url": "https://www.gutenberg.org/ebooks/1342",
    "sha256": "b53acfab75b73b242e4c30bf2e25803f5cc09d1798eca780ee4ba576d207360e"
  },
  {
    "id": "mansfield-park",
    "title": "Mansfield Park",
    "gutenbergEbook": 141,
    "year": "1814",
    "url": "https://www.gutenberg.org/ebooks/141",
    "sha256": "4bc7c34e0ae73e04556ea52f56542ded863d1e17109ee8794149b41ffd5fb769"
  },
  {
    "id": "emma",
    "title": "Emma",
    "gutenbergEbook": 158,
    "year": "1815",
    "url": "https://www.gutenberg.org/ebooks/158",
    "sha256": "813c2be31cc56065a0bce825c5e27c0c4841b04724b60f59c761dde060043ed1"
  },
  {
    "id": "northanger-abbey",
    "title": "Northanger Abbey",
    "gutenbergEbook": 121,
    "year": "1817",
    "url": "https://www.gutenberg.org/ebooks/121",
    "sha256": "77b298c5ebb4225171a625dd73f3c1043514deb586324acd511bcf75a8b4c298"
  },
  {
    "id": "persuasion",
    "title": "Persuasion",
    "gutenbergEbook": 105,
    "year": null,
    "url": "https://www.gutenberg.org/ebooks/105",
    "sha256": "26bf48bbc65a7d75e832b729b2c813c9ee7be3d7ff1139497ce70787ee71d205"
  }
];

/** The passages by novel, in each novel's order. `volume` only where the text prints volumes (Emma) or as
 *  the 1813 numbers of Pride and Prejudice; `chapter1894` the 1894 chapter; `page` the 1902 page of Sense and
 *  Sensibility. `marks`: the novel's quotation marks kept round narration inside. */
export const austenQuotes = [
  {
    "id": "mama-the-more-i-know-of",
    "novel": "sense-and-sensibility",
    "volume": null,
    "chapter": "III",
    "chapter1894": null,
    "page": "15",
    "who": "Marianne, to her mother, Mrs. Dashwood.",
    "marks": false,
    "startsInside": false,
    "text": "Mama, the more I know of the world, the more am I convinced that I shall never see a man whom I can really love."
  },
  {
    "id": "it-is-not-time-or-opportunity",
    "novel": "sense-and-sensibility",
    "volume": null,
    "chapter": "XII",
    "chapter1894": null,
    "page": "50",
    "who": "Marianne, to Elinor, defending Willoughby’s gift of a horse.",
    "marks": false,
    "startsInside": false,
    "text": "It is not time or opportunity that is to determine intimacy; it is disposition alone. Seven years would be insufficient to make some people acquainted with each other, and seven days are more than enough for others."
  },
  {
    "id": "how-have-i-delighted-as-i",
    "novel": "sense-and-sensibility",
    "volume": null,
    "chapter": "XVI",
    "chapter1894": null,
    "page": "77",
    "who": "Marianne, to Elinor and Edward, of the dead leaves at Norland.",
    "marks": false,
    "startsInside": false,
    "text": "How have I delighted, as I walked, to see them driven in showers about me by the wind!"
  },
  {
    "id": "know-your-own-happiness-you-want",
    "novel": "sense-and-sensibility",
    "volume": null,
    "chapter": "XIX",
    "chapter1894": null,
    "page": "90",
    "who": "Mrs. Dashwood, to Edward.",
    "marks": false,
    "startsInside": false,
    "text": "Know your own happiness. You want nothing but patience – or give it a more fascinating name, call it hope."
  },
  {
    "id": "i-will-be-calm-i-will",
    "novel": "sense-and-sensibility",
    "volume": null,
    "chapter": "XLVIII",
    "chapter1894": null,
    "page": "321",
    "who": "Elinor, to herself, as she believes Edward is arriving.",
    "marks": false,
    "startsInside": false,
    "text": "I will be calm, I will be mistress of myself."
  },
  {
    "id": "it-is-a-truth-universally-acknowledged",
    "novel": "pride-and-prejudice",
    "volume": 1,
    "chapter": "1",
    "chapter1894": "I",
    "page": null,
    "who": "The narrator, the novel’s first sentence.",
    "marks": false,
    "startsInside": false,
    "text": "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife."
  },
  {
    "id": "she-is-tolerable-but-not-handsome",
    "novel": "pride-and-prejudice",
    "volume": 1,
    "chapter": "3",
    "chapter1894": "III",
    "page": null,
    "who": "Mr. Darcy, to Mr. Bingley, of Elizabeth, at the assembly.",
    "marks": false,
    "startsInside": false,
    "text": "She is tolerable: but not handsome enough to tempt me; and I am in no humour at present to give consequence to young ladies who are slighted by other men."
  },
  {
    "id": "i-declare-after-all-there-is",
    "novel": "pride-and-prejudice",
    "volume": 1,
    "chapter": "11",
    "chapter1894": "XI",
    "page": null,
    "who": "Miss Bingley, to the company at Netherfield.",
    "marks": false,
    "startsInside": false,
    "text": "I declare, after all, there is no enjoyment like reading! How much sooner one tires of anything than of a book!"
  },
  {
    "id": "in-vain-have-i-struggled-it",
    "novel": "pride-and-prejudice",
    "volume": 2,
    "chapter": "11",
    "chapter1894": "XXXIV",
    "page": null,
    "who": "Mr. Darcy, to Elizabeth, in his first proposal.",
    "marks": false,
    "startsInside": false,
    "text": "In vain have I struggled. It will not do. My feelings will not be repressed. You must allow me to tell you how ardently I admire and love you."
  },
  {
    "id": "till-this-moment-i-never-knew",
    "novel": "pride-and-prejudice",
    "volume": 2,
    "chapter": "13",
    "chapter1894": "XXXVI",
    "page": null,
    "who": "Elizabeth, to herself, after reading Mr. Darcy’s letter.",
    "marks": false,
    "startsInside": false,
    "text": "Till this moment, I never knew myself."
  },
  {
    "id": "selfishness-must-always-be-forgiven-you",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "VII",
    "chapter1894": null,
    "page": null,
    "who": "Mary Crawford, to Fanny Price, after keeping the horse too long.",
    "marks": false,
    "startsInside": false,
    "text": "Selfishness must always be forgiven, you know, because there is no hope of a cure."
  },
  {
    "id": "from-the-time-of-their-sitting",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "X",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, as the day at Sotherton ends.",
    "marks": false,
    "startsInside": true,
    "text": "from the time of their sitting down to table, it was a quick succession of busy nothings till the carriage came to the door"
  },
  {
    "id": "if-any-one-faculty-of-our",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "XXII",
    "chapter1894": null,
    "page": null,
    "who": "Fanny Price, to Mary Crawford, in the shrubbery.",
    "marks": false,
    "startsInside": false,
    "text": "If any one faculty of our nature may be called more wonderful than the rest, I do think it is memory."
  },
  {
    "id": "a-large-income-is-the-best",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "XXII",
    "chapter1894": null,
    "page": null,
    "who": "Mary Crawford, to Edmund, with Fanny listening.",
    "marks": false,
    "startsInside": false,
    "text": "A large income is the best recipe for happiness I ever heard of."
  },
  {
    "id": "we-have-all-a-better-guide",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "XLII",
    "chapter1894": null,
    "page": null,
    "who": "Fanny Price, to Henry Crawford.",
    "marks": false,
    "startsInside": false,
    "text": "We have all a better guide in ourselves, if we would attend to it, than any other person can be."
  },
  {
    "id": "let-other-pens-dwell-on-guilt",
    "novel": "mansfield-park",
    "volume": null,
    "chapter": "XLVIII",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, opening the last chapter.",
    "marks": false,
    "startsInside": false,
    "text": "Let other pens dwell on guilt and misery."
  },
  {
    "id": "emma-woodhouse-handsome-clever-and-rich",
    "novel": "emma",
    "volume": 1,
    "chapter": "I",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, the novel’s first sentence.",
    "marks": false,
    "startsInside": false,
    "text": "Emma Woodhouse, handsome, clever, and rich, with a comfortable home and happy disposition, seemed to unite some of the best blessings of existence; and had lived nearly twenty-one years in the world with very little to distress or vex her."
  },
  {
    "id": "one-half-of-the-world-cannot",
    "novel": "emma",
    "volume": 1,
    "chapter": "IX",
    "chapter1894": null,
    "page": null,
    "who": "Emma, to her father, Mr. Woodhouse.",
    "marks": false,
    "startsInside": false,
    "text": "One half of the world cannot understand the pleasures of the other."
  },
  {
    "id": "were-i-to-fall-in-love",
    "novel": "emma",
    "volume": 1,
    "chapter": "X",
    "chapter1894": null,
    "page": null,
    "who": "Emma, to Harriet Smith.",
    "marks": false,
    "startsInside": false,
    "text": "Were I to fall in love, indeed, it would be a different thing! but I never have been in love; it is not my way, or my nature; and I do not think I ever shall."
  },
  {
    "id": "perfect-happiness-even-in-memory-is",
    "novel": "emma",
    "volume": 2,
    "chapter": "IX",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, of Emma after the Coles’ party.",
    "marks": false,
    "startsInside": false,
    "text": "Perfect happiness, even in memory, is not common"
  },
  {
    "id": "there-is-no-charm-equal-to",
    "novel": "emma",
    "volume": 2,
    "chapter": "XIII",
    "chapter1894": null,
    "page": null,
    "who": "Emma, to herself, of Harriet.",
    "marks": "cut",
    "startsInside": false,
    "text": "“There is no charm equal to tenderness of heart,” said she afterwards to herself. “There is nothing to be compared to it.”"
  },
  {
    "id": "it-was-badly-done-indeed",
    "novel": "emma",
    "volume": 3,
    "chapter": "VII",
    "chapter1894": null,
    "page": null,
    "who": "Mr. Knightley, to Emma, after Box Hill.",
    "marks": false,
    "startsInside": false,
    "text": "It was badly done, indeed!"
  },
  {
    "id": "if-i-loved-you-less-i",
    "novel": "emma",
    "volume": 3,
    "chapter": "XIII",
    "chapter1894": null,
    "page": null,
    "who": "Mr. Knightley, to Emma: his proposal.",
    "marks": false,
    "startsInside": false,
    "text": "If I loved you less, I might be able to talk about it more. But you know what I am. – You hear nothing but truth from me."
  },
  {
    "id": "no-one-who-had-ever-seen",
    "novel": "northanger-abbey",
    "volume": null,
    "chapter": "1",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, the novel’s first sentence.",
    "marks": false,
    "startsInside": false,
    "text": "No one who had ever seen Catherine Morland in her infancy would have supposed her born to be an heroine."
  },
  {
    "id": "oh-it-is-only-a-novel",
    "novel": "northanger-abbey",
    "volume": null,
    "chapter": "5",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, in defence of the novel.",
    "marks": false,
    "startsInside": false,
    "text": "“Oh! It is only a novel!” replies the young lady, while she lays down her book with affected indifference, or momentary shame. “It is only Cecilia, or Camilla, or Belinda”; or, in short, only some work in which the greatest powers of the mind are displayed, in which the most thorough knowledge of human nature, the happiest delineation of its varieties, the liveliest effusions of wit and humour, are conveyed to the world in the best-chosen language."
  },
  {
    "id": "the-person-be-it-gentleman-or",
    "novel": "northanger-abbey",
    "volume": null,
    "chapter": "14",
    "chapter1894": null,
    "page": null,
    "who": "Henry Tilney, to Catherine Morland.",
    "marks": false,
    "startsInside": false,
    "text": "The person, be it gentleman or lady, who has not pleasure in a good novel, must be intolerably stupid."
  },
  {
    "id": "where-people-wish-to-attach-they",
    "novel": "northanger-abbey",
    "volume": null,
    "chapter": "14",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, with irony (our reading).",
    "marks": false,
    "startsInside": false,
    "text": "Where people wish to attach, they should always be ignorant. To come with a well-informed mind is to come with an inability of administering to the vanity of others, which a sensible person would always wish to avoid. A woman especially, if she have the misfortune of knowing anything, should conceal it as well as she can."
  },
  {
    "id": "she-had-been-forced-into-prudence",
    "novel": "persuasion",
    "volume": null,
    "chapter": "IV",
    "chapter1894": null,
    "page": null,
    "who": "The narrator, of Anne Elliot.",
    "marks": false,
    "startsInside": false,
    "text": "She had been forced into prudence in her youth, she learned romance as she grew older: the natural sequel of an unnatural beginning."
  },
  {
    "id": "but-i-hate-to-hear-you",
    "novel": "persuasion",
    "volume": null,
    "chapter": "VIII",
    "chapter1894": null,
    "page": null,
    "who": "Mrs. Croft, to her brother, Captain Wentworth.",
    "marks": false,
    "startsInside": false,
    "text": "But I hate to hear you talking so like a fine gentleman, and as if women were all fine ladies, instead of rational creatures."
  },
  {
    "id": "my-idea-of-good-company-mr",
    "novel": "persuasion",
    "volume": null,
    "chapter": "XVI",
    "chapter1894": null,
    "page": null,
    "who": "Anne Elliot to Mr. Elliot, then his reply.",
    "marks": "cut",
    "startsInside": false,
    "text": "“My idea of good company, Mr Elliot, is the company of clever, well-informed people, who have a great deal of conversation; that is what I call good company.” “You are mistaken,” said he gently, “that is not good company; that is the best.”"
  },
  {
    "id": "men-have-had-every-advantage-of",
    "novel": "persuasion",
    "volume": null,
    "chapter": "XXIII",
    "chapter1894": null,
    "page": null,
    "who": "Anne Elliot, to Captain Harville.",
    "marks": false,
    "startsInside": false,
    "text": "Men have had every advantage of us in telling their own story. Education has been theirs in so much higher a degree; the pen has been in their hands."
  },
  {
    "id": "all-the-privilege-i-claim-for",
    "novel": "persuasion",
    "volume": null,
    "chapter": "XXIII",
    "chapter1894": null,
    "page": null,
    "who": "Anne Elliot, to Captain Harville, with Wentworth listening.",
    "marks": false,
    "startsInside": false,
    "text": "All the privilege I claim for my own sex (it is not a very enviable one; you need not covet it), is that of loving longest, when existence or when hope is gone."
  },
  {
    "id": "i-can-listen-no-longer-in",
    "novel": "persuasion",
    "volume": null,
    "chapter": "XXIII",
    "chapter1894": null,
    "page": null,
    "who": "Captain Wentworth, in a letter to Anne Elliot.",
    "marks": false,
    "startsInside": false,
    "text": "I can listen no longer in silence. I must speak to you by such means as are within my reach. You pierce my soul. I am half agony, half hope."
  }
];

/** Lines given to the novels that are not in them; `searched` the words we looked for in all six texts. */
export const notInAustenNovels = [
  {
    "id": "busy-nothings",
    "line": "Life seems but a quick succession of busy nothings.",
    "lead": false,
    "searched": [
      "seems but a quick succession"
    ]
  },
  {
    "id": "defines-us",
    "line": "It isn’t what we say or think that defines us, but what we do.",
    "lead": false,
    "searched": [
      "defines us",
      "what we say or think"
    ]
  },
  {
    "id": "run-mad",
    "line": "Run mad as often as you choose but do not faint.",
    "lead": false,
    "searched": [
      "run mad as often",
      "do not faint"
    ]
  },
  {
    "id": "imperfections",
    "line": "Perhaps it is our imperfections that make us so perfect for each other.",
    "lead": true,
    "searched": [
      "imperfections that make us",
      "perfect for each other"
    ]
  }
];
