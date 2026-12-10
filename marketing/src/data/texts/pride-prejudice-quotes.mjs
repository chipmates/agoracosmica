// Jane Austen, Pride and Prejudice: 32 passages in the George Allen text of 1894, with the volume and chapter numbers of 1813, and four lines from the 2005 film.
// Generated from the research sources: regenerate it, never edit it by hand. Plain ESM, not
// TypeScript: the Node sitemap script imports the registry, which imports this.

/** The page's own path. Its crawl status follows the registry's flag. */
export const PRIDE_PREJUDICE_QUOTES_PATH = '/figures/jane-austen/pride-and-prejudice-quotes';

/** The text quoted. The hash is of the Gutenberg file read. */
export const prideSource = {
  "title": "Pride and Prejudice, by Jane Austen, with a preface by George Saintsbury and illustrations by Hugh Thomson (London: George Allen, 1894)",
  "gutenbergEbook": 1342,
  "url": "https://www.gutenberg.org/ebooks/1342",
  "file": "https://www.gutenberg.org/cache/epub/1342/pg1342-images.html",
  "sha256": "b53acfab75b73b242e4c30bf2e25803f5cc09d1798eca780ee4ba576d207360e"
};

/** Volume and chapter numbers only (no word of its text is quoted). */
export const prideVolumesSource = {
  "title": "Pride and Prejudice, edited by R. W. Chapman, Project Gutenberg ebook 42671",
  "url": "https://www.gutenberg.org/ebooks/42671",
  "chapters": {
    "1": 23,
    "2": 19,
    "3": 19
  }
};

/** In the novel's order. `chapter`: in its volume as in 1813; `chapter1894`:
 *  the 1894 edition's own number. `parts`: the words as the 1894 text prints
 *  them, `who` set when two people speak. `quoted`: printed with the novel's
 *  quotation marks because narration stands inside. `differs1813`: a word that
 *  ebook 42671 (the file that gives the 1813 volumes and chapters) has otherwise. */
export const prideQuotes = [
  {
    "id": "it-is-a-truth-universally-acknowledged",
    "volume": 1,
    "chapter": 1,
    "chapter1894": 1,
    "speaker": "The narrator",
    "toWhom": "in the first sentence of the novel",
    "narration": true,
    "parts": [
      {
        "who": null,
        "text": "It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "you-have-no-compassion-on-my",
    "volume": 1,
    "chapter": 1,
    "chapter1894": 1,
    "speaker": "Mrs. Bennet, then Mr. Bennet",
    "toWhom": "each other",
    "narration": false,
    "parts": [
      {
        "who": "Mrs. Bennet",
        "text": "You take delight in vexing me. You have no compassion on my poor nerves."
      },
      {
        "who": "Mr. Bennet",
        "text": "You mistake me, my dear. I have a high respect for your nerves. They are my old friends. I have heard you mention them with consideration these twenty years at least."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "she-is-tolerable-but-not-handsome",
    "volume": 1,
    "chapter": 3,
    "chapter1894": 3,
    "speaker": "Mr. Darcy",
    "toWhom": "Mr. Bingley, of Elizabeth, at the assembly",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "She is tolerable: but not handsome enough to tempt me; and I am in no humour at present to give consequence to young ladies who are slighted by other men."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "i-could-easily-forgive-his-pride",
    "volume": 1,
    "chapter": 5,
    "chapter1894": 5,
    "speaker": "Elizabeth",
    "toWhom": "Charlotte Lucas, who has said that Darcy has “an excuse” for his pride",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "and I could easily forgive his pride, if he had not mortified mine."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "vanity-and-pride-are-different-things",
    "volume": 1,
    "chapter": 5,
    "chapter1894": 5,
    "speaker": "Mary Bennet",
    "toWhom": "the same company",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Vanity and pride are different things, though the words are often used synonymously. A person may be proud without being vain. Pride relates more to our opinion of ourselves; vanity to what we would have others think of us."
      }
    ],
    "quoted": false,
    "differs1813": [
      {
        "y1813": "synonimously",
        "y1894": "synonymously"
      }
    ]
  },
  {
    "id": "happiness-in-marriage-is-entirely-a",
    "volume": 1,
    "chapter": 6,
    "chapter1894": 6,
    "speaker": "Charlotte Lucas",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Happiness in marriage is entirely a matter of chance."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "every-savage-can-dance",
    "volume": 1,
    "chapter": 6,
    "chapter1894": 6,
    "speaker": "Mr. Darcy",
    "toWhom": "Sir William Lucas",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "every savage can dance."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "a-pair-of-fine-eyes-in",
    "volume": 1,
    "chapter": 6,
    "chapter1894": 6,
    "speaker": "Mr. Darcy",
    "toWhom": "Miss Bingley",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I have been meditating on the very great pleasure which a pair of fine eyes in the face of a pretty woman can bestow."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "a-ladys-imagination-is-very-rapid",
    "volume": 1,
    "chapter": 6,
    "chapter1894": 6,
    "speaker": "Mr. Darcy",
    "toWhom": "Miss Bingley",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "A lady’s imagination is very rapid; it jumps from admiration to love, from love to matrimony, in a moment."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "only-six-accomplished-women",
    "volume": 1,
    "chapter": 8,
    "chapter1894": 8,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I am no longer surprised at your knowing only six accomplished women. I rather wonder now at your knowing any."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "bewitched",
    "volume": 1,
    "chapter": 10,
    "chapter1894": 10,
    "speaker": "The narrator",
    "toWhom": null,
    "narration": true,
    "parts": [
      {
        "who": null,
        "text": "Darcy had never been so bewitched by any woman as he was by her."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "there-is-no-enjoyment-like-reading",
    "volume": 1,
    "chapter": 11,
    "chapter1894": 11,
    "speaker": "Miss Bingley",
    "toWhom": "the company at Netherfield, with a yawn. She chose her book only because it was the second volume of Mr. Darcy’s",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I declare, after all, there is no enjoyment like reading! How much sooner one tires of anything than of a book! When I have a house of my own, I shall be miserable if I have not an excellent library."
      }
    ],
    "quoted": false,
    "differs1813": [
      {
        "y1813": "any thing",
        "y1894": "anything"
      }
    ]
  },
  {
    "id": "follies-and-nonsense-whims-and-inconsistencies",
    "volume": 1,
    "chapter": 11,
    "chapter1894": 11,
    "speaker": "Elizabeth",
    "toWhom": "Mr. Darcy",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I hope I never ridicule what is wise or good. Follies and nonsense, whims and inconsistencies, do divert me, I own, and I laugh at them whenever I can."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "my-good-opinion-once-lost-is",
    "volume": 1,
    "chapter": 11,
    "chapter1894": 11,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "My good opinion once lost is lost for ever."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "you-have-delighted-us-long-enough",
    "volume": 1,
    "chapter": 18,
    "chapter1894": 18,
    "speaker": "Mr. Bennet",
    "toWhom": "Mary, after her second song at the Netherfield ball",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "That will do extremely well, child. You have delighted us long enough."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "from-this-day-you-must-be",
    "volume": 1,
    "chapter": 20,
    "chapter1894": 20,
    "speaker": "Mr. Bennet",
    "toWhom": "Elizabeth, who has refused Mr. Collins",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "An unhappy alternative is before you, Elizabeth. From this day you must be a stranger to one of your parents. Your mother will never see you again if you do not marry Mr. Collins, and I will never see you again if you do."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "is-not-general-incivility-the-very",
    "volume": 2,
    "chapter": 2,
    "chapter1894": 25,
    "speaker": "Elizabeth",
    "toWhom": "Mrs. Gardiner, her aunt (our reading: the lines around it carry no names)",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Is not general incivility the very essence of love?"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "my-courage-always-rises-with-every",
    "volume": 2,
    "chapter": 8,
    "chapter1894": 31,
    "speaker": "Elizabeth",
    "toWhom": "Mr. Darcy, who has come to stand by the pianoforte while she plays",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "There is a stubbornness about me that never can bear to be frightened at the will of others. My courage always rises with every attempt to intimidate me."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "in-vain-have-i-struggled",
    "volume": 2,
    "chapter": 11,
    "chapter1894": 34,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth: his first proposal",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "In vain have I struggled. It will not do. My feelings will not be repressed. You must allow me to tell you how ardently I admire and love you."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "you-could-not-have-made-me",
    "volume": 2,
    "chapter": 11,
    "chapter1894": 34,
    "speaker": "Elizabeth",
    "toWhom": "Mr. Darcy",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "You could not have made me the offer of your hand in any possible way that would have tempted me to accept it."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "the-last-man-in-the-world",
    "volume": 2,
    "chapter": 11,
    "chapter1894": 34,
    "speaker": "Elizabeth",
    "toWhom": "Mr. Darcy",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I had not known you a month before I felt that you were the last man in the world whom I could ever be prevailed on to marry."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "till-this-moment-i-never-knew",
    "volume": 2,
    "chapter": 13,
    "chapter1894": 36,
    "speaker": "Elizabeth",
    "toWhom": "herself, after reading Mr. Darcy's letter",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "“How despicably have I acted!” she cried. “I, who have prided myself on my discernment! I, who have valued myself on my abilities! who have often disdained the generous candour of my sister, and gratified my vanity in useless or blameless distrust. How humiliating is this discovery! Yet, how just a humiliation! Had I been in love, I could not have been more wretchedly blind. But vanity, not love, has been my folly. Pleased with the preference of one, and offended by the neglect of the other, on the very beginning of our acquaintance, I have courted prepossession and ignorance, and driven reason away where either were concerned. Till this moment, I never knew myself.”"
      }
    ],
    "quoted": true,
    "differs1813": [
      {
        "y1813": "blameable",
        "y1894": "blameless"
      }
    ]
  },
  {
    "id": "to-be-mistress-of-pemberley-might",
    "volume": 3,
    "chapter": 1,
    "chapter1894": 43,
    "speaker": "The narrator",
    "toWhom": "as Elizabeth sees Pemberley",
    "narration": true,
    "parts": [
      {
        "who": null,
        "text": "and at that moment she felt that to be mistress of Pemberley might be something!"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "angry-people-are-not-always-wise",
    "volume": 3,
    "chapter": 3,
    "chapter1894": 45,
    "speaker": "The narrator",
    "toWhom": "of Miss Bingley",
    "narration": true,
    "parts": [
      {
        "who": null,
        "text": "but angry people are not always wise;"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "are-the-shades-of-pemberley-to",
    "volume": 3,
    "chapter": 14,
    "chapter1894": 56,
    "speaker": "Lady Catherine de Bourgh",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Heaven and earth! – of what are you thinking? Are the shades of Pemberley to be thus polluted?"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "for-what-do-we-live-but",
    "volume": 3,
    "chapter": 15,
    "chapter1894": 57,
    "speaker": "Mr. Bennet",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "For what do we live, but to make sport for our neighbours, and laugh at them in our turn?"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "you-are-too-generous-to-trifle",
    "volume": 3,
    "chapter": 16,
    "chapter1894": 58,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth: his second proposal",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "You are too generous to trifle with me. If your feelings are still what they were last April, tell me so at once. My affections and wishes are unchanged; but one word from you will silence me on this subject for ever."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "think-only-of-the-past-as",
    "volume": 3,
    "chapter": 16,
    "chapter1894": 58,
    "speaker": "Elizabeth",
    "toWhom": "Mr. Darcy",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "You must learn some of my philosophy. Think only of the past as its remembrance gives you pleasure."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "dearest-loveliest-elizabeth",
    "volume": 3,
    "chapter": 16,
    "chapter1894": 58,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "but for you, dearest, loveliest Elizabeth! What do I not owe you! You taught me a lesson, hard indeed at first, but most advantageous. By you, I was properly humbled."
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "do-anything-rather-than-marry-without",
    "volume": 3,
    "chapter": 17,
    "chapter1894": 59,
    "speaker": "Jane",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Oh, Lizzy! do anything rather than marry without affection."
      }
    ],
    "quoted": false,
    "differs1813": [
      {
        "y1813": "any thing",
        "y1894": "anything"
      }
    ]
  },
  {
    "id": "how-rich-and-how-great-you",
    "volume": 3,
    "chapter": 17,
    "chapter1894": 59,
    "speaker": "Mrs. Bennet",
    "toWhom": "Elizabeth",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "Oh, my sweetest Lizzy! how rich and how great you will be! What pin-money, what jewels, what carriages you will have!"
      }
    ],
    "quoted": false,
    "differs1813": []
  },
  {
    "id": "i-was-in-the-middle-before",
    "volume": 3,
    "chapter": 18,
    "chapter1894": 60,
    "speaker": "Mr. Darcy",
    "toWhom": "Elizabeth, who asks how he began to love her",
    "narration": false,
    "parts": [
      {
        "who": null,
        "text": "I cannot fix on the hour, or the spot, or the look, or the words, which laid the foundation. It is too long ago. I was in the middle before I knew that I had begun."
      }
    ],
    "quoted": false,
    "differs1813": []
  }
];

/** Lines of the 2005 film, as Wikiquote lists them; `notInNovel`: words we
 *  searched for in both novel texts and did not find. */
export const prideFilmLines = [
  {
    "line": "you have bewitched me body and soul and I love...I love... I love you",
    "notInNovel": "bewitched me body and soul",
    "fact": "\"you have bewitched me body and soul and I love...I love... I love you\" is a line of the 2005 film (Mr. Darcy, the closing proposal), as Wikiquote lists it. Its words \"bewitched me body and soul\" are in neither novel text (our search of Gutenberg 42671 and 1342).",
    "url": "https://en.wikiquote.org/wiki/Pride_and_Prejudice_(2005)"
  },
  {
    "line": "I love you. Most ardently.",
    "notInNovel": "most ardently",
    "fact": "\"I love you. Most ardently.\" is a line of the 2005 film (Mr. Darcy, the first proposal), as Wikiquote lists it. Its words \"most ardently\" are in neither novel text (our search of Gutenberg 42671 and 1342).",
    "url": "https://en.wikiquote.org/wiki/Pride_and_Prejudice_(2005)"
  },
  {
    "line": "We are all fools in love.",
    "notInNovel": "fools in love",
    "fact": "\"We are all fools in love.\" is a line of the 2005 film (Charlotte), as Wikiquote lists it. Its words \"fools in love\" are in neither novel text (our search of Gutenberg 42671 and 1342).",
    "url": "https://en.wikiquote.org/wiki/Pride_and_Prejudice_(2005)"
  },
  {
    "line": "You may only call me \"Mrs. Darcy\"... when you are completely, perfectly, and incandescently happy.",
    "notInNovel": "incandescently happy",
    "fact": "\"You may only call me \"Mrs. Darcy\"... when you are completely, perfectly, and incandescently happy.\" is a line of the 2005 film (Elizabeth Bennet, in the scene Wikiquote labels \"Alternate USA ending\"), as Wikiquote lists it. Its words \"incandescently happy\" are in neither novel text (our search of Gutenberg 42671 and 1342).",
    "url": "https://en.wikiquote.org/wiki/Pride_and_Prejudice_(2005)"
  }
];
