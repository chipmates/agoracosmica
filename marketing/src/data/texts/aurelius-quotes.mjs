// Marcus Aurelius quotes: passages from George Long's 1862 translation of the Meditations, and the popular lines he never wrote, traced.
// Generated from the research sources: regenerate it, never edit it by hand. Plain ESM, not
// TypeScript: the Node sitemap script imports the registry, which imports this.

/** The page's own path. Its crawl status follows the registry's flag. */
export const AURELIUS_QUOTES_PATH = '/figures/marcus-aurelius/quotes';

/** The translation every passage is copied from; the hash is of the file read. */
export const aureliusQuotesSource = {
  "title": "Thoughts of Marcus Aurelius Antoninus, translated by George Long (first published 1862)",
  "translator": "George Long",
  "translatorDates": "1800 to 1879",
  "firstPublished": 1862,
  "gutenbergEbook": 15877,
  "url": "https://www.gutenberg.org/ebooks/15877",
  "sha256": "6584df7e90d6035eece30d8028527290bf2508076963ee0376cb41db9cf88d5b"
};

/** Wikiquote's page, as read for the lines he never wrote. */
export const aureliusWikiquote = {
  "title": "Wikiquote, \"Marcus Aurelius\" (last edited 1 December 2026), sections Disputed and Misattributed",
  "url": "https://en.wikiquote.org/wiki/Marcus_Aurelius"
};

/** The passages in page order. `part`: cut from a longer section. `cut`: we
 *  shortened it further, marked with an ellipsis. `knownAs`: the popular
 *  wording the passage answers. `sha256` is of the text before any cut. */
const QUOTES = [
  {
    "id": "book-5-16",
    "theme": "mind",
    "book": "V",
    "section": 16,
    "ref": "V. 16",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "Such as are thy habitual thoughts, such also will be the character of thy mind; for the soul is dyed by the thoughts.",
    "knownAs": "The happiness of your life depends upon the quality of your thoughts.",
    "sha256": "1e81ee0cace1e31c34b6646c11deffbad189278d0a198057f49edd77689f2758"
  },
  {
    "id": "book-4-3",
    "theme": "mind",
    "book": "IV",
    "section": 3,
    "ref": "IV. 3",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "The universe is transformation: life is opinion.",
    "knownAs": "The universe is change; our life is what our thoughts make it.",
    "sha256": "7b788628545b2fd2676c5baaee02e58e6e5aa9412dfcdde9dd0cb721dec3d391"
  },
  {
    "id": "book-8-47",
    "theme": "mind",
    "book": "VIII",
    "section": 47,
    "ref": "VIII. 47",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "If thou art pained by any external thing, it is not this thing that disturbs thee, but thy own judgment about it.",
    "knownAs": null,
    "sha256": "78e0a19600257f0e965c7cb9e1c312630755791e83d843cf07239266698a2e7d"
  },
  {
    "id": "book-4-3-b",
    "theme": "mind",
    "book": "IV",
    "section": 3,
    "ref": "IV. 3",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "One is that things do not touch the soul, for they are external and remain immovable; but our perturbations come only from the opinion which is within.",
    "knownAs": null,
    "sha256": "223ed0850105a02ba4f9f9f2451f4518732bf7cad8f9351fec8beea65a03f4dc"
  },
  {
    "id": "book-4-7",
    "theme": "mind",
    "book": "IV",
    "section": 7,
    "ref": "IV. 7",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Take away thy opinion, and then there is taken away the complaint, \"I have been harmed.\" Take away the complaint, \"I have been harmed,\" and the harm is taken away.",
    "knownAs": "Reject your sense of injury and the injury itself disappears.",
    "sha256": "48689a727344abdd89c799ea5ef66ac394694d777581bc2780f1ca8618f5c49e"
  },
  {
    "id": "book-7-59",
    "theme": "mind",
    "book": "VII",
    "section": 59,
    "ref": "VII. 59",
    "part": false,
    "cut": false,
    "onMeditations": true,
    "text": "Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.",
    "knownAs": "Look within. Within is the fountain of good.",
    "sha256": "b07092be2426256509cc91bfec475ea609e8173d03c43fa72535a9f0e759274f"
  },
  {
    "id": "book-4-3-c",
    "theme": "mind",
    "book": "IV",
    "section": 3,
    "ref": "IV. 3",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "Men seek retreats for themselves, houses in the country, sea-shores, and mountains; and thou too art wont to desire such things very much.",
    "knownAs": "Nowhere can a man find a quieter retreat than in his own soul.",
    "sha256": "a25f570e820b833b4adfa28a21ed0a69beb0b58c063eda08f453ebac2814c4b3"
  },
  {
    "id": "book-2-15",
    "theme": "mind",
    "book": "II",
    "section": 15,
    "ref": "II. 15",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Remember that all is opinion. For what was said by the Cynic Monimus is manifest: and manifest too is the use of what was said, if a man receives what may be got out of it as far as it is true.",
    "knownAs": null,
    "sha256": "389ea258545fdefcf4e5be791e6b1e72589f132e76ba3a4ab5026b16fb5e9daf"
  },
  {
    "id": "book-8-11",
    "theme": "mind",
    "book": "VIII",
    "section": 11,
    "ref": "VIII. 11",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "This thing, what is it in itself, in its own constitution? What is its substance and material? And what its causal nature [or form]? And what is it doing in the world? And how long does it subsist?",
    "knownAs": "Of each particular thing ask: what is it in itself?",
    "sha256": "e01db2c0ff838e1843f1329700bb22805c4dd89cafa6713af5442f356df42168"
  },
  {
    "id": "book-5-20",
    "theme": "obstacles",
    "book": "V",
    "section": 20,
    "ref": "V. 20",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Now it is true that these may impede my action, but they are no impediments to my affects and disposition, which have the power of acting conditionally and changing: for the mind converts and changes every hindrance to its activity into an aid; and so that which is a hindrance is made a furtherance to an act; and that which is an obstacle on the road helps us on this road.",
    "knownAs": "The impediment to action advances action. What stands in the way becomes the way.",
    "sha256": "556845a5388e830eb8a1dfcfcd6ea747a569cd5d171951e3717891925acea95f"
  },
  {
    "id": "book-4-49",
    "theme": "obstacles",
    "book": "IV",
    "section": 49,
    "ref": "IV. 49",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "Be like the promontory against which the waves continually break, but it stands firm and tames the fury of the water around it.",
    "knownAs": "Be like the rocky headland on which the waves constantly break.",
    "sha256": "f41e6f29a74325888b210b32798d37ff568a00baec3e88c09493ea0fcab52daf"
  },
  {
    "id": "book-7-61",
    "theme": "obstacles",
    "book": "VII",
    "section": 61,
    "ref": "VII. 61",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "The art of life is more like the wrestler's art than the dancer's, in respect of this, that it should stand ready and firm to meet onsets which are sudden and unexpected.",
    "knownAs": "The art of living is more like wrestling than dancing.",
    "sha256": "eb83e23b3e8f19da659c01cdd016da68c273e8a4b89c196c62964570e2d8d581"
  },
  {
    "id": "book-4-10",
    "theme": "obstacles",
    "book": "IV",
    "section": 10,
    "ref": "IV. 10",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Consider that everything which happens, happens justly, and if thou observest carefully, thou wilt find it to be so.",
    "knownAs": "Everything that happens happens as it should.",
    "sha256": "95960c851c34325f8dc659abc4a4a4be421ba4a5e85bb30956d5acd93c4872ba"
  },
  {
    "id": "book-6-39",
    "theme": "obstacles",
    "book": "VI",
    "section": 39,
    "ref": "VI. 39",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Adapt thyself to the things with which thy lot has been cast: and the men among whom thou hast received thy portion, love them, but do it truly [sincerely].",
    "knownAs": "Accept the things to which fate binds you, and love the people with whom fate brings you together.",
    "sha256": "ff332a755a5f51d8e68ca984403d772444073dc098819b26878cbf9280d92c57"
  },
  {
    "id": "book-9-35",
    "theme": "obstacles",
    "book": "IX",
    "section": 35,
    "ref": "IX. 35",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Loss is nothing else than change. But the universal nature delights in change, and in obedience to her all things are now done well, and from eternity have been in like form, and will be such to time without end. What, then, dost thou say, – that all things have been and all things always will be bad, and that no power has ever been found in so many gods to rectify these things, but the world has been condemned to be bound in never ceasing evil (iv. 45, vii. 18)?",
    "knownAs": "Loss is nothing else but change, and change is nature's delight.",
    "sha256": "160baef4367632488dccb2bf5f4192e064421f0ec7a6c06ae8a1458cd2297798"
  },
  {
    "id": "book-10-16",
    "theme": "good-life",
    "book": "X",
    "section": 16,
    "ref": "X. 16",
    "part": false,
    "cut": false,
    "onMeditations": true,
    "text": "No longer talk at all about the kind of man that a good man ought to be, but be such.",
    "knownAs": "Waste no more time arguing what a good man should be. Be one.",
    "sha256": "ddbc47e239a30c32971d8d938e2671dcb3bfffd0f6e0fef0b9d17c36afb13160"
  },
  {
    "id": "book-12-17",
    "theme": "good-life",
    "book": "XII",
    "section": 17,
    "ref": "XII. 17",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "If it is not right, do not do it: if it is not true, do not say it.",
    "knownAs": "If it is not right, do not do it; if it is not true, do not say it.",
    "sha256": "463ec3e8460b8aa828c4df78ad8841800afdfe152538a1056be2e3add2e20540"
  },
  {
    "id": "book-7-67",
    "theme": "good-life",
    "book": "VII",
    "section": 67,
    "ref": "VII. 67",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Always bear this in mind; and another thing too, that very little indeed is necessary for living a happy life.",
    "knownAs": "Very little is needed to make a happy life.",
    "sha256": "2a8f7ace0eac250b03a8c062926327d325f824ed015c90599891fbe30eab0404"
  },
  {
    "id": "book-7-27",
    "theme": "good-life",
    "book": "VII",
    "section": 27,
    "ref": "VII. 27",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Think not so much of what thou hast not as of what thou hast: but of the things which thou hast select the best, and then reflect how eagerly they would have been sought, if thou hadst them not. At the same time, however, take care that thou dost not through being so pleased with them accustom thyself to overvalue them, so as to be disturbed if ever thou shouldst not have them.",
    "knownAs": "Do not dwell on what you lack, but on what you have.",
    "sha256": "09834f67e85e1e775eab7b361c2701ecbe3b5385ac4bde8c8f88a7f704d28685"
  },
  {
    "id": "book-3-7",
    "theme": "good-life",
    "book": "III",
    "section": 7,
    "ref": "III. 7",
    "part": true,
    "cut": true,
    "onMeditations": false,
    "text": "Never value anything as profitable to thyself which shall compel thee to break thy promise, to lose thy self-respect, to hate any man, to suspect, to curse, to act the hypocrite, to desire anything which needs walls and curtains …",
    "knownAs": "Never esteem anything as of advantage to you that will make you break your word or lose your self-respect.",
    "sha256": "8326050cb812ea3c27f92b82c28716bac611ac17470f408be478ab545af2a523"
  },
  {
    "id": "book-5-1",
    "theme": "good-life",
    "book": "V",
    "section": 1,
    "ref": "V. 1",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "In the morning when thou risest unwillingly, let this thought be present, – I am rising to the work of a human being.",
    "knownAs": null,
    "sha256": "a0673f29d732d0fc505f1271633e700401bffc906efcf344318177ccf71a3681"
  },
  {
    "id": "book-7-47",
    "theme": "good-life",
    "book": "VII",
    "section": 47,
    "ref": "VII. 47",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Look round at the courses of the stars, as if thou wert going along with them; and constantly consider the changes of the elements into one another, for such thoughts purge away the filth of the terrene life.",
    "knownAs": "Dwell on the beauty of life. Watch the stars, and see yourself running with them.",
    "sha256": "64dc8ae01bf57dc608160e53977a92b576f5c7b53414bb7ccbf39f4b3bf3565f"
  },
  {
    "id": "book-4-43",
    "theme": "time",
    "book": "IV",
    "section": 43,
    "ref": "IV. 43",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Time is like a river made up of the events which happen, and a violent stream; for as soon as a thing has been seen, it is carried away, and another comes in its place, and this will be carried away too.",
    "knownAs": "Time is a sort of river of passing events, and strong is its current.",
    "sha256": "85f80c63c0072c55e1c785034006f8a4be980a251459e5d008a2524bec57beba"
  },
  {
    "id": "book-4-17",
    "theme": "time",
    "book": "IV",
    "section": 17,
    "ref": "IV. 17",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Do not act as if thou wert going to live ten thousand years. Death hangs over thee. While thou livest, while it is in thy power, be good.",
    "knownAs": "Do not act as if you were going to live ten thousand years. Death hangs over you.",
    "sha256": "0ffc19d7b273096fd51234d7a640a5b6fdf296406ff349457e43fe9bbc784d63"
  },
  {
    "id": "book-2-5",
    "theme": "time",
    "book": "II",
    "section": 5,
    "ref": "II. 5",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "And thou wilt give thyself relief if thou doest every act of thy life as if it were the last, laying aside all carelessness and passionate aversion from the commands of reason, and all hypocrisy, and self-love, and discontent with the portion which has been given to thee.",
    "knownAs": "Do every act of your life as though it were the very last act of your life.",
    "sha256": "3073f72c50cffdf571d14ac46ee416c0087d1aa82f26846726448a9b9d28a874"
  },
  {
    "id": "book-7-56",
    "theme": "time",
    "book": "VII",
    "section": 56,
    "ref": "VII. 56",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Consider thyself to be dead, and to have completed thy life up to the present time; and live according to nature the remainder which is allowed thee.",
    "knownAs": "Think of yourself as dead. You have lived your life. Now take what's left and live it properly.",
    "sha256": "e7efef8218ccabc7220ea3ac33fec48bd2711952ccd53d63dcc8eb3004363e94"
  },
  {
    "id": "book-2-11",
    "theme": "time",
    "book": "II",
    "section": 11,
    "ref": "II. 11",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Since it is possible that thou mayest depart from life this very moment, regulate every act and thought accordingly.",
    "knownAs": null,
    "sha256": "4813ad82c0a8107876dec55cbb45c02965956a1ba9361ec60456db01a66f2278"
  },
  {
    "id": "book-3-10",
    "theme": "time",
    "book": "III",
    "section": 10,
    "ref": "III. 10",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Throwing away then all things, hold to these only which are few; and besides, bear in mind that every man lives only this present time, which is an indivisible point, and that all the rest of his life is either past or it is uncertain.",
    "knownAs": "Remember that man lives only in the present, in this fleeting instant.",
    "sha256": "300d5d4ebce7151c44b0c96627b52e4ce377df1b210c1e874f1d7af9b332546e"
  },
  {
    "id": "book-7-29",
    "theme": "time",
    "book": "VII",
    "section": 29,
    "ref": "VII. 29",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Wipe out the imagination. Stop the pulling of the strings. Confine thyself to the present. Understand well what happens either to thee or to another. Divide and distribute every object into the causal [formal] and the material. Think of thy last hour. Let the wrong which is done by a man stay there where the wrong was done (viii. 29).",
    "knownAs": "Confine yourself to the present.",
    "sha256": "5129ba66fa55fd1d5a3857365dce2506f132a2e792076e05156610375fa0d06c"
  },
  {
    "id": "book-2-17",
    "theme": "time",
    "book": "II",
    "section": 17,
    "ref": "II. 17",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "Of human life the time is a point, and the substance is in a flux, and the perception dull, and the composition of the whole body subject to putrefaction, and the soul a whirl, and fortune hard to divine, and fame a thing devoid of judgment.",
    "knownAs": "Of human life the time is a point.",
    "sha256": "a90f0a01849e30fdaf0cfadeb6cf2b57272b68be627c1121d614b6b3c5620ce2"
  },
  {
    "id": "book-7-10",
    "theme": "time",
    "book": "VII",
    "section": 10,
    "ref": "VII. 10",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "Everything material soon disappears in the substance of the whole; and everything formal [causal] is very soon taken back into the universal reason; and the memory of everything is very soon overwhelmed in time.",
    "knownAs": "Everything is soon forgotten.",
    "sha256": "488885595325236b9785fa5d48a8ce9dee2c1973584f9ff35bca1a709c1e2163"
  },
  {
    "id": "book-7-8",
    "theme": "time",
    "book": "VII",
    "section": 8,
    "ref": "VII. 8",
    "part": false,
    "cut": false,
    "onMeditations": true,
    "text": "Let not future things disturb thee, for thou wilt come to them, if it shall be necessary, having with thee the same reason which now thou usest for present things.",
    "knownAs": "Never let the future disturb you.",
    "sha256": "1000783f7f469527fa9a131131e7f3d729b8180391651a30400013016c999cca"
  },
  {
    "id": "book-2-1",
    "theme": "people",
    "book": "II",
    "section": 1,
    "ref": "II. 1",
    "part": true,
    "cut": false,
    "onMeditations": true,
    "text": "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial.",
    "knownAs": "Begin each day by telling yourself: today I shall be meeting with interference, ingratitude, insolence...",
    "sha256": "49e8ba7d97a75c87be22f353520ce36e124b3dad46f8657cc670124ba196efff"
  },
  {
    "id": "book-6-6",
    "theme": "people",
    "book": "VI",
    "section": 6,
    "ref": "VI. 6",
    "part": false,
    "cut": false,
    "onMeditations": true,
    "text": "The best way of avenging thyself is not to become like [the wrong-doer].",
    "knownAs": "The best revenge is not to be like your enemy.",
    "sha256": "363c9e1f6441465d3dcfe0790ec974ca279841698851f5be6532f6e0c5639df3"
  },
  {
    "id": "book-11-18",
    "theme": "people",
    "book": "XI",
    "section": 18,
    "ref": "XI. 18",
    "part": true,
    "cut": false,
    "onMeditations": false,
    "text": "Eighth, consider how much more pain is brought on us by the anger and vexation caused by such acts than by the acts themselves, at which we are angry and vexed.",
    "knownAs": "How much more grievous are the consequences of anger than the causes of it.",
    "sha256": "3e765fc571fd36335d5ce4f7994b0e2458b639a4fba1a387d34283f4132746db"
  },
  {
    "id": "book-6-54",
    "theme": "people",
    "book": "VI",
    "section": 54,
    "ref": "VI. 54",
    "part": false,
    "cut": false,
    "onMeditations": false,
    "text": "That which is not good for the swarm, neither is it good for the bee.",
    "knownAs": "What is not good for the swarm is not good for the bee.",
    "sha256": "4f912744d9b52509a8eafc7cbb01b44a16ad8cc2e36bbcdf11efb5efd9a7cd94"
  }
];

export const aureliusQuotes = QUOTES;
export const aureliusQuotesByTheme = (theme) => QUOTES.filter((q) => q.theme === theme);

/** Popular lines that are not in the Meditations, each traced to where it comes from. */
export const notByAurelius = [
  {
    "id": "live-a-good-life",
    "line": "Live a good life. If there are gods and they are just",
    "nearest": "book-2-11",
    "source": "https://en.wikiquote.org/wiki/Marcus_Aurelius",
    "fact": "\"Live a good life. If there are gods and they are just\": Wikiquote: \"No printed sources exist for this prior to 2009\", an attribution that \"arose on the internet\"; it \"may be a paraphrase of Meditations, Book II\" (Long II. 11, \"Since it is possible that thou mayest depart from life this very moment\")."
  },
  {
    "id": "power-over-your-mind",
    "line": "You have power over your mind",
    "nearest": "book-4-3-b",
    "source": "https://en.wikiquote.org/wiki/Marcus_Aurelius",
    "fact": "\"You have power over your mind\": Wikiquote: \"Not from any known translation of the Meditations\"; met in a 2006 self-help book; maybe a paraphrase of Meditations IV. 3 (Long: \"things do not touch the soul, for they are external and remain immovable; but our perturbations come only from the opinion which is within\")."
  },
  {
    "id": "when-you-arise",
    "line": "When you arise in the morning, think of what a precious privilege it is to be alive",
    "nearest": "book-5-1",
    "source": "https://en.wikiquote.org/wiki/Marcus_Aurelius",
    "fact": "\"When you arise in the morning, think of what a precious privilege it is to be alive\": Wikiquote names Elbert Hubbard, The Fra, vol. 12, no. 6, p. 171 as the actual source. We did not read The Fra: Wikiquote's trace, not checked by us (and we did not open the forum link Wikiquote gives). Marcus's own morning passage is V. 1."
  }
];
