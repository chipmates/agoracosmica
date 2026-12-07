// Leonardo's own words behind the Leonardo reading pages: the one copy of these
// texts on the site. Jean Paul Richter's edition (London 1883, public domain):
// his Italian of the Vitruvian sheet from the 1883 scan, his English from the
// Wikisource transcription of Project Gutenberg etext 5000; and the Latin of
// the 1503 margin note as the Heidelberg University magazine prints it. Each
// text is inserted verbatim with the hash of the page it was copied from and of
// the text itself. Generated file: regenerate it, never edit it by hand.
// Plain ESM, not TypeScript: the Node sitemap script imports the registry,
// which imports this module.

/** The figure slug the Leonardo pages live under. */
export const LEONARDO_SLUG = 'leonardo-da-vinci';

/** The pages' own paths. Their crawl status follows the registry's flags. */
export const LEONARDO_PATHS = {
  vitruvianMan: '/figures/leonardo-da-vinci/vitruvian-man',
  quotes: '/figures/leonardo-da-vinci/quotes',
  notebooks: '/figures/leonardo-da-vinci/notebooks',
  monaLisa: '/figures/leonardo-da-vinci/who-was-the-mona-lisa',
};

/** The editions the texts are copied from. Each hash is of the page fetched. */
export const richterSources = {
  italian: {
    title: 'Jean Paul Richter, The Literary Works of Leonardo da Vinci, vol. 1 (London, 1883)',
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e0/The_literary_works_of_Leonardo_da_Vinci_%28IA_literaryworksofl01leon%29.pdf",
    sha256: "b2849e2a22331bd66538660767f4c973b5fa43a35f4c487470d3c71f1f3d8edf",
    ref: 'paragraph 343, pp. 182-183; the sheet as Plate XVIII',
  },
  englishChapterVII: {
    title: 'The Notebooks of Leonardo da Vinci, chapter VII, Richter’s translation (Wikisource, from Project Gutenberg etext 5000)',
    url: "https://en.wikisource.org/wiki/The_Notebooks_of_Leonardo_Da_Vinci/VII",
    sha256: "6c7d5701ccc9802fd69a0eaadccfda7339c0b6e80d7ecfce70287ce7401fdc62",
  },
  englishChapterXIX: {
    title: 'The Notebooks of Leonardo da Vinci, chapter XIX, Richter’s translation (Wikisource, from Project Gutenberg etext 5000)',
    url: "https://en.wikisource.org/wiki/The_Notebooks_of_Leonardo_Da_Vinci/XIX",
    sha256: "0028114a08bbc072abca8d92d896ca51e6b949b30058e7d0af8fa2a33bdbc882",
  },
};

/** The two texts on the Vitruvian sheet, Richter 343: his Italian and his English. */
export const vitruvianBlocks = [
  {
    "id": "above",
    "block": "text above the figure",
    "it": "Vetruuio · architecto mette nella sua · opera · d'architectura ·, che le misure dell'omo sono · dalla · natura distribuite · in questo · modo · cioè · che · 4 diti fā · uno palmo · e 4 palmi · fā · uno pie ·, 6 palmi fā un cubito · 4 cubiti · fā · uno uomo · e 4 · cubiti fā uno · passo · e 24 palmi · fā uno uomo · e queste misure son ne' sua edifiti; Se tu apri tāto le gābe · che tu cali da capo 1/14 di tua altezza e apri e alzi tanto le braccia che colle lunghe dita tu tochi la linia della som̄ità del capo, sappi che 'l ciētro delle stremità delle aperte mēbra fia il bellico e lo spatio che si truova infra le gābe, fia triāgolo equilatero.",
    "en": "Vitruvius, the architect, says in his work on architecture that the measurements of the human body are distributed by Nature as follows: that is that 4 fingers make 1 palm, and 4 palms make 1 foot, 6 palms make 1 cubit; 4 cubits make a man's height. And 4 cubits make one pace and 24 palms make a man; and these measures he used in his buildings. If you open your legs so much as to decrease your height 1/14 and spread and raise your arms till your middle fingers touch the level of the top of your head you must know that the centre of the outspread limbs will be in the navel and the space between the legs will be an equilateral triangle.",
    "itSha256": "5b32cbc388aefdf518477e39d3d31c182396e7708210d05ced82e36175cb50a8",
    "enSha256": "6ca1dcc15210107b8667e79be31e421dad511eb9f6840902e133af80099617b8"
  },
  {
    "id": "below",
    "block": "text below the figure",
    "it": "Tanto apre l'omo nelle braccia · quāto · è la · sua · altezza. Dal nascimento · de' capegli · al fine di sotto del mento · è · il decimo dell'altezza · del uomo; dal di sotto · del mento · alla · som̄ità · del capo · è · l'octauo · dell'altezza · dell'omo: dal di sopra · del petto · alla · som̄ità · del capo · fia il · sexto dell'omo; dal di sopra · del petto al nascimēto de' capegli · fia · la settima · parte · di tutto · l'omo; dalle · tette al di sopra · del capo fia la · quarta · parte · dell'omo: la maggiore · larghezza · delle · spalle · contiene · in se la quarta parte dell'omo ·, dal gomito · alla punta · della · mano · fia la · quinta · parte · dell'omo: da esso · gomito · al termine della · spalla · fia la octaua parte · d'esso omo: tutta · la mano · fia la decima · parte · dell'omo: il menbro · virile · nascie · nel mezzo dell'omo; il piè · fia la settima · parte · dell'omo; dal di sotto · del piè · al di sotto del ginochio · fia · la quarta · parte · dell'omo; dal di sotto · del ginochio · al nascimēto del membro · fia · la quarta parte · dell'omo: le parti che si truovano · infra il mēto · e 'l naso e 'l nascimēto de' capegli e quel de' cigli · ciascūno spatio · per se è simile all'orechio ed è 'l terzo del uolto.",
    "en": "The length of a man's outspread arms is equal to his height. From the roots of the hair to the bottom of the chin is the tenth of a man's height; from the bottom of the chin to the top of his head is one eighth of his height; from the top of the breast to the top of his head will be one sixth of a man. From the top of the breast to the roots of the hair will be the seventh part of the whole man. From the nipples to the top of the head will be the fourth part of a man. The greatest width of the shoulders contains in itself the fourth part of the man. From the elbow to the tip of the hand will be the fifth part of a man; and from the elbow to the angle of the armpit will be the eighth part of the man. The whole hand will be the tenth part of the man; the beginning of the genitals marks the middle of the man. The foot is the seventh part of the man. From the sole of the foot to below the knee will be the fourth part of the man. From below the knee to the beginning of the genitals will be the fourth part of the man. The distance from the bottom of the chin to the nose and from the roots of the hair to the eyebrows is, in each case the same, and like the ear, a third of the face.",
    "itSha256": "bc5719274fa801a3cc4a9619970ba6df797e5a8acd760c065e0e1119eb6bd2f2",
    "enSha256": "6819a536cfb3630d6218dac088edb14c299da45bf4cb5d7a7891bc939d7ed264"
  }
];

/** Richter's paragraph 343 as Wikisource gives it uses "fifth part" for elbow to
 *  fingertip; a 2019 transcription reads "quarta". The page says so beside it. */
export const VITRUVIAN_DISPUTED = { it: 'quinta', en: 'fifth part' };

/** Thirty-eight passages from Richter's chapter XIX, in page order, each with
 *  its paragraph number in his edition. */
const QUOTES = [
  {
    "n": 1150,
    "theme": "experience",
    "text": "Wisdom is the daughter of experience.",
    "sha256": "ea27992b29c58c14b79c0350e62517538a7c241f3f9d78f250bc8a33e1bf14cb"
  },
  {
    "n": 1180,
    "theme": "experience",
    "text": "The greatest deception men suffer is from their own opinions.",
    "sha256": "6d151c4e01ef09883ac3e04a8f00a4428b85319d51e7d3129f2d69b9f5b70468"
  },
  {
    "n": 1153,
    "theme": "experience",
    "text": "Experience never errs; it is only your judgments that err by promising themselves effects such as are not caused by your experiments. Experience does not err; only your judgments err by expecting from her what is not in her power. Men wrongly complain of Experience; with great abuse they accuse her of leading them astray but they set Experience aside, turning from it with complaints as to our ignorance causing us to be carried away by vain and foolish desires to promise ourselves, in her name, things that are not in her power; saying that she is fallacious. Men are unjust in complaining of innocent Experience, constantly accusing her of error and of false evidence.",
    "sha256": "1b269558348dd495b2108dae84907894da3c7909e3d2c6feeb39dad4f87d06b1"
  },
  {
    "n": 1147,
    "theme": "experience",
    "text": "All our knowledge has its origin in our preceptions.",
    "sha256": "a03cac2addedf3c830754b9b9788e54dd4ec39e896916cebcbe414a3ced30697"
  },
  {
    "n": 1145,
    "theme": "experience",
    "text": "The senses are of the earth; Reason, stands apart in contemplation.",
    "sha256": "04a7e7e401acee0b41d899bfce22b9bfbe901bedbd804dbf217dbb65666de244"
  },
  {
    "n": 1149,
    "theme": "experience",
    "text": "Experience, the interpreter between formative nature and the human race, teaches how that nature acts among mortals; and being constrained by necessity cannot act otherwise than as reason, which is its helm, requires her to act.",
    "sha256": "bf048015fb3302f9483a8f6bdbcb4b518844e63124c022503aad0ab5adfcf623"
  },
  {
    "n": 1151,
    "theme": "experience",
    "text": "Nature is full of infinite causes that have never occured in experience.",
    "sha256": "18a5ee59e7244997dd37c6dea01060e0d947f1212ea20b712bddda009121dd93"
  },
  {
    "n": 1152,
    "theme": "experience",
    "text": "Truth was the only daughter of Time.",
    "sha256": "c2a441685adac9e827d86aa62fec3298c9f043f5ed8d4f0249c1cdeb966db819"
  },
  {
    "n": 1156,
    "theme": "experience",
    "text": "Every instrument requires to be made by experience.",
    "sha256": "af9f88d01277ace28c14fc73df175661f1902269072642ac77b39cbe029c187b"
  },
  {
    "n": 1159,
    "theme": "experience",
    "text": "Any one who in discussion relies upon authority uses, not his understanding, but rather his memory. Good culture is born of a good disposition; and since the cause is more to be praised than the effect, I will rather praise a good disposition without culture, than good culture without the disposition.",
    "sha256": "c1e8a36df1ca91c05d6c36e13bd941b0cc09c446d65a58bd52cb3016e4572107"
  },
  {
    "n": 1160,
    "theme": "science",
    "text": "Science is the captain, and practice the soldiers.",
    "sha256": "9ceb6c0c6c59879afbce33d8a357551ea336e62dc8dc2319b628d4bdcfcdc816"
  },
  {
    "n": 1161,
    "theme": "science",
    "text": "OF THE ERRORS OF THOSE WHO DEPEND ON PRACTICE WITHOUT SCIENCE. Those who fall in love with practice without science are like a sailor who enters a ship without a helm or a compass, and who never can be certain whither he is going.",
    "sha256": "fb864df53e21d054fd654ad9f74244b82640494b9db7351f8b96e2591145a724"
  },
  {
    "n": 1155,
    "theme": "science",
    "text": "OF MECHANICS. Mechanics are the Paradise of mathematical science, because here we come to the fruits of mathematics.",
    "sha256": "87f6859765120541c98a5d889aada902a89d6433556a8df0ed36c3f76fb197b8"
  },
  {
    "n": 1158,
    "theme": "science",
    "text": "There is no certainty in sciences where one of the mathematical sciences cannot be applied, or which are not in relation with these mathematics.",
    "sha256": "a57d2fda34e94fe4912b951d0e86dd7dc9d91492f65ff6f1201ebd693f9068be"
  },
  {
    "n": 1157,
    "theme": "science",
    "text": "The man who blames the supreme certainty of mathematics feeds on confusion, and can never silence the contradictions of sophistical sciences which lead to an eternal quackery.",
    "sha256": "da4765da53312b878fc9a9d8013fc58b500220e99114163e6a8ba8f011ec0fc2"
  },
  {
    "n": 1148,
    "theme": "science",
    "text": "Science is the observation of things possible, whether present or past; prescience is the knowledge of things which may come to pass, though but slowly.",
    "sha256": "4c3993ee31313b5ea1340bd6c86b0c873e7bee1b5906a087e504c8a283c9a2ea"
  },
  {
    "n": 1135,
    "theme": "science",
    "text": "Necessity is the mistress and guide of nature. Necessity is the theme and the inventress, the eternal curb and law of nature.",
    "sha256": "839a2e40b5c74351c9f316691271989d1b8cf20ad7621f62aaa355ecdf87f3d0"
  },
  {
    "n": 1210,
    "theme": "science",
    "text": "Abbreviators do harm to knowledge and to love, seeing that the love of any thing is the offspring of this knowledge, the love being the more fervent in proportion as the knowledge is more certain. And this certainty is born of a complete knowledge of all the parts, which, when combined, compose the totality of the thing which ought to be loved. Of what use then is he who abridges the details of those matters of which he professes to give thorough information, while he leaves behind the chief part of the things of which the whole is composed? It is true that impatience, the mother of stupidity, praises brevity, as if such persons had not life long enough to serve them to acquire a complete knowledge of one single subject, such as the human body; and then they want to comprehend the mind of God in which the universe is included, weighing it minutely and mincing it into infinite parts, as if they had to dissect it! Oh! human stupidity, do you not perceive that, though you have been with yourself all your life, you are not yet aware of the thing you possess most of, that is of your folly? and then, with the crowd of sophists, you deceive yourselves and others, despising the mathematical sciences, in which truth dwells and the knowledge of the things included in them. And then you occupy yourself with miracles, and write that you possess information of those things of which the human mind is incapable and which cannot be proved by any instance from nature. And you fancy you have wrought miracles when you spoil a work of some speculative mind, and do not perceive that you are falling into the same error as that of a man who strips a tree of the ornament of its branches covered with leaves mingled with the scented blossoms or fruit.......  as Justinus did, in abridging the histories written by Trogus Pompeius, who had written in an ornate style all the worthy deeds of his forefathers, full of the most admirable and ornamental passages; and so composed a bald work worthy only of those impatient spirits, who fancy they are losing as much time as that which they employ usefully in studying the works of nature and the deeds of men. But these may remain in company of beasts; among their associates should be dogs and other animals full of rapine and they may hunt with them after...., and then follow helpless beasts, which in time of great snows come near to your houses asking alms as from their master....",
    "sha256": "eac3ad4945e523663b185ffa500f6af94323995d7f37f10075cdd24ebfb77920"
  },
  {
    "n": 1173,
    "theme": "time",
    "text": "As a day well spent procures a happy sleep, so a life well employed procures a happy death.",
    "sha256": "974d1ee3ed68b542b94d9d08243eda06224995225b9907dc2cb60c2a8286d0c0"
  },
  {
    "n": 1174,
    "theme": "time",
    "text": "The water you touch in a river is the last of that which has passed, and the first of that which is coming. Thus it is with time present. Life if well spent, is long.",
    "sha256": "dd1284a4187f90e776c0403fdcb6608e8006afcb34c4fda542f96dec96e1d046"
  },
  {
    "n": 1170,
    "theme": "time",
    "text": "Men are in error when they lament the flight of time, accusing it of being too swift, and not perceiving that it is sufficient as it passes; but good memory, with which nature has endowed us, causes things long past to seem present.",
    "sha256": "43c97fd5f6eae4a7a6eb2fb1076e954660902276e0409ad648bab9e800f1596d"
  },
  {
    "n": 1164,
    "theme": "time",
    "text": "Every evil leaves behind a grief in our memory, except the supreme evil, that is death, which destroys this memory together with life.",
    "sha256": "7e72ba9ffc633dbc305aa38b2fc13bbe7a97553e897802c7f0d53a73f5d7c8f3"
  },
  {
    "n": 1163,
    "theme": "time",
    "text": "O Time! consumer of all things; O envious age! thou dost destroy all things and devour all things with the relentless teeth of years, little by little in a slow death. Helen, when she looked in her mirror, seeing the withered wrinkles made in her face by old age, wept and wondered why she had twice been carried away. O Time! consumer of all things, and O envious age! by which all things are all devoured.",
    "sha256": "a7e8ce32a4751a9a162981052d02c609885be95c2c314cb1aae4ecf08185699c"
  },
  {
    "n": 1177,
    "theme": "learning",
    "text": "On Mount Etna the words freeze in your mouth and you may make ice of them. Just as iron rusts unless it is used, and water putrifies or, in cold, turns to ice, so our intellect spoils unless it is kept in use. You do ill if you praise, and still worse if you reprove in a matter you do not understand. When Fortune comes, seize her in front with a sure hand, because behind she is bald.",
    "sha256": "4c1a82b9032d1b4c446e41abbe81a8a7ea783b6ae8e705fa3a0e0d3cd7683265"
  },
  {
    "n": 1171,
    "theme": "learning",
    "text": "Learning acquired in youth arrests the evil of old age; and if you understand that old age has wisdom for its food, you will so conduct yourself in youth that your old age will not lack for nourishment.",
    "sha256": "6fa10cefda029cef11381c4a2945bd21a86e09eac1172fb7548ab882f982527e"
  },
  {
    "n": 1172,
    "theme": "learning",
    "text": "The acquisition of any knowledge is always of use to the intellect, because it may thus drive out useless things and retain the good. For nothing can be loved or hated unless it is first known.",
    "sha256": "0fb9fd01ea6adcde6c21dac122529f959e73b4a14fb5def2a2e097077e695551"
  },
  {
    "n": 1169,
    "theme": "learning",
    "text": "Avoid studies of which the result dies with the worker.",
    "sha256": "55dc62673dbdd8b45257483986a3735235371357626f906bdb4130f0519ab1e0"
  },
  {
    "n": 1167,
    "theme": "learning",
    "text": "The knowledge of past times and of the places on the earth is both an ornament and nutriment to the human mind.",
    "sha256": "278b078fc75f2bd28275be2c53555d9675173db146b1b2aa40192fc3ae3ebf7d"
  },
  {
    "n": 1175,
    "theme": "learning",
    "text": "Just as food eaten without caring for it is turned into loathsome nourishment, so study without a taste for it spoils memory, by retaining nothing which it has taken in.",
    "sha256": "ef7d1d9c1d9ad56a30b71d6189910d77b497efa4e21cb9a799555854780d25d5"
  },
  {
    "n": 1176,
    "theme": "learning",
    "text": "Just as eating against one's will is injurious to health, so study without a liking for it spoils the memory, and it retains nothing it takes in.",
    "sha256": "5b468c4c66c94af0a6fa54a3ebb634b6f808a8ca0857758f688c40119070cc99"
  },
  {
    "n": 1186,
    "theme": "conduct",
    "text": "He who wishes to be rich in a day will be hanged in a year.",
    "sha256": "7b69f1c8eb87e38ba7f3b8eca6d68af29e2fd5bd5f7153a4fb67b223c0ca15a8"
  },
  {
    "n": 1183,
    "theme": "conduct",
    "text": "That is not riches, which may be lost; virtue is our true good and the true reward of its possessor. That cannot be lost; that never deserts us, but when life leaves us. As to property and external riches, hold them with trembling; they often leave their possessor in contempt, and mocked at for having lost them.",
    "sha256": "a817e8450d372dac3ce9eba44c802fa589e543162ab5a50f49c65b0901d07956"
  },
  {
    "n": 1185,
    "theme": "conduct",
    "text": "He who possesses most must be most afraid of loss.",
    "sha256": "57be0f81a3ac7a2e60e66e29a61ea24e40a45c81f3c577a29fd44945305e1eb9"
  },
  {
    "n": 1200,
    "theme": "conduct",
    "text": "Just as courage imperils life, fear protects it. Threats alone are the weapons of the threatened man. Wherever good fortune enters, envy lays siege to the place and attacks it; and when it departs, sorrow and repentance remain behind. He who walks straight rarely falls. It is bad if you praise, and worse if you reprove a thing, I mean, if you do not understand the matter well. It is ill to praise, and worse to reprimand in matters that you do not understand.",
    "sha256": "03027e1066cc2f677a65b85fa23e5e07124cc33441b0e24b550ede45181aac44"
  },
  {
    "n": 1199,
    "theme": "conduct",
    "text": "Fear arises sooner than any thing else.",
    "sha256": "efe8873d86c86897d7ee443c6652a7669f27f06bb811cc71d0a31ae70517a993"
  },
  {
    "n": 1190,
    "theme": "conduct",
    "text": "We ought not to desire the impossible.",
    "sha256": "e851390a5cf139c8ba4aa1e256d306e7ea3a9551beee5c0a2673a5d926664c26"
  },
  {
    "n": 1204,
    "theme": "conduct",
    "text": "To preserve Nature's chiefest boon, that is freedom, I can find means of offence and defence, when it is assailed by ambitious tyrants, and first I will speak of the situation of the walls, and also I shall show how communities can maintain their good and just Lords.",
    "sha256": "3bd2b4cd7d10423186166e76fe93eafd2fcd7abafac8864ddae6bae475ff4345"
  },
  {
    "n": 1133,
    "theme": "conduct",
    "text": "A PRAYER. Thou, O God, dost sell us all good things at the price of labour.",
    "sha256": "9cba2852d769b8359976059b233d963e740e73db0e1ae01d5f03aa0a8bed67c1"
  }
];

export const leonardoQuotes = QUOTES.map((q) => ({ ...q, id: `richter-${q.n}` }));

/** The passages of one theme, in page order. */
export const quotesByTheme = (theme) => leonardoQuotes.filter((q) => q.theme === theme);

/** Lines that travel under his name, each traced to where it really comes from.
 *  The `line` is the form in which it circulates. */
export const notByLeonardo = [
  {
    "id": "simplicity",
    "line": "Simplicity is the ultimate sophistication.",
    "verdict": "not found in his writings",
    "sources": [
      "https://quoteinvestigator.com/2015/04/02/simple/",
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci"
    ]
  },
  {
    "id": "tasted-flight",
    "line": "Once you have tasted flight, you will forever walk the earth with your eyes turned skyward, for there you have been, and there you will always long to return.",
    "verdict": "misattributed",
    "sources": [
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci",
      "https://quoteinvestigator.com/category/leonardo-da-vinci/"
    ]
  },
  {
    "id": "meat",
    "line": "I have from an early age abjured the use of meat, and the time will come when men such as I will look upon the murder of animals as they now look upon the murder of men.",
    "verdict": "misattributed",
    "sources": [
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci"
    ]
  },
  {
    "id": "life-is-simple",
    "line": "Life is pretty simple: You do some stuff. Most fails. Some works. You do more of what works. ...",
    "verdict": "misattributed",
    "sources": [
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci"
    ]
  },
  {
    "id": "awoke",
    "line": "I awoke, only to find that the rest of the world is still asleep.",
    "verdict": "misattributed",
    "sources": [
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci"
    ]
  },
  {
    "id": "knowing",
    "line": "Knowing is not enough; we must apply. Being willing is not enough; we must do.",
    "verdict": "disputed (Wikiquote)",
    "sources": [
      "https://en.wikiquote.org/wiki/Leonardo_Da_Vinci"
    ]
  }
];

/** Agostino Vespucci's Latin note of October 1503, as transcribed in Ruperto
 *  Carola 3/2008 (Heidelberg University). */
export const vespucciNote = {
  latin: "Apelles pictor. Ita Leonardus Vincius facit in omnibus suis picturis, ut enim caput Lise del Giocondo et Anne matris virginis. Videbimus, quid faciet de aula magni consilii, de qua re convenit iam cum vexillifero. 1503 octobris.",
  shelfmark: 'D 7620 qt. INC',
  book: 'Cicero, Epistulae ad familiares, printed in Bologna in 1477',
  holder: 'Heidelberg University Library',
  url: "https://www.uni-heidelberg.de/presse/ruca/ruca08-3/mona.html",
  sha256: "6b9f612690edc08879eb98b3f4b6fe7cceb128d22d9b09a187a60b1873100f37",
  textSha256: "d8ff86d5797176c15d9d2fae7cc1c53fb1ced2b529a71120d8b3f870e170fb73",
};
