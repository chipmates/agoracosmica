// Every hosted poem as one record, plus the tables the "Poems to read" page
// and the sitemap script read. The texts stay in the per-poet modules, which
// hold the only copy on the site.
// Plain ESM, not TypeScript: the Node sitemap script imports this module too.

import {
  dickinsonPoems,
  dickinsonFacsimileLeaves,
  dickinsonFacsimileSources,
  dickinsonOrder,
  dickinsonSourceNote,
} from './dickinson.mjs';
import { blakePoems, blakeGroups, blakeOrder, blakeSourceNote } from './blake.mjs';
import {
  shakespearePoems,
  shakespeareSonnets,
  shakespeareOrder,
  shakespeareSourceNote,
} from './shakespeare.mjs';
import { MEDITATIONS_PATH } from '../texts/aurelius.mjs';
import { LEONARDO_PATHS } from '../texts/leonardo.mjs';
import { CAVE_PATH } from '../texts/plato-cave.mjs';
import { TO_BE_PATH } from '../texts/hamlet-to-be.mjs';
import { ERLKOENIG_PATH } from '../texts/erlkoenig.mjs';
import { AURELIUS_QUOTES_PATH } from '../texts/aurelius-quotes.mjs';
import { ZAUBERLEHRLING_PATH } from '../texts/zauberlehrling.mjs';
import { STAGE_PATH } from '../texts/all-the-worlds-a-stage.mjs';
import { MACBETH_QUOTES_PATH } from '../texts/macbeth-quotes.mjs';
import { TAO_PATH } from '../texts/tao-te-ching.mjs';
import { AMOR_FATI_PATH } from '../texts/amor-fati.mjs';
import { ROOM_PATH } from '../texts/room-of-ones-own.mjs';
import { APOLOGY_PATH } from '../texts/apology.mjs';
import { TUBMAN_PATH } from '../texts/tubman-words.mjs';
import { OSTER_PATH } from '../texts/osterspaziergang.mjs';
import { PROMETHEUS_PATH } from '../texts/prometheus.mjs';
import { VITRUV_DE_PATH } from '../texts/vitruvianischer-mensch.mjs';
import { BUDDHA_QUOTES_PATH } from '../texts/buddha-quotes.mjs';
import { RUMI_QUOTES_PATH } from '../texts/rumi-quotes.mjs';
import { SOCRATES_QUOTES_PATH } from '../texts/socrates-quotes.mjs';
import { NIETZSCHE_QUOTES_PATH } from '../texts/nietzsche-quotes.mjs';
import { EINSTEIN_QUOTES_PATH } from '../texts/einstein-quotes.mjs';
import { GANDHI_QUOTES_PATH } from '../texts/gandhi-quotes.mjs';
import { PLATO_QUOTES_PATH } from '../texts/plato-quotes.mjs';
import { LAOZI_QUOTES_PATH } from '../texts/laozi-quotes.mjs';
import { ROMEO_JULIET_QUOTES_PATH } from '../texts/romeo-juliet-quotes.mjs';
import { PRIDE_PREJUDICE_QUOTES_PATH } from '../texts/pride-prejudice-quotes.mjs';
import { HAMLET_QUOTES_PATH } from '../texts/hamlet-quotes.mjs';
import { DHAMMAPADA_PATH } from '../texts/dhammapada.mjs';
import { SYMPOSIUM_PATH } from '../texts/symposium.mjs';
import { GOD_IS_DEAD_PATH } from '../texts/god-is-dead.mjs';
import { ZARATHUSTRA_PATH } from '../texts/zarathustra-prologue.mjs';
import { BGE_PATH } from '../texts/beyond-good-and-evil.mjs';
import { SCHOPENHAUER_QUOTES_PATH } from '../texts/schopenhauer-quotes.mjs';
import { AUSTEN_QUOTES_PATH } from '../texts/austen-quotes.mjs';
import { WOOLF_QUOTES_PATH } from '../texts/woolf-quotes.mjs';
import { ET_TU_PATH } from '../texts/et-tu-brute.mjs';
import { FRIENDS_PATH } from '../texts/friends-romans-countrymen.mjs';
import { JULIUS_CAESAR_QUOTES_PATH } from '../texts/julius-caesar-quotes.mjs';
import { MERCY_PATH } from '../texts/quality-of-mercy.mjs';
import { REPUBLIC_PATH } from '../texts/republic-passages.mjs';
import { OTHELLO_QUOTES_PATH } from '../texts/othello-quotes.mjs';
import { GLITTERS_PATH } from '../texts/all-that-glitters.mjs';
import { OWN_SELF_PATH } from '../texts/to-thine-own-self.mjs';
import { BREACH_PATH } from '../texts/once-more-unto-the-breach.mjs';
import { WINTER_PATH } from '../texts/winter-of-our-discontent.mjs';
import { CRISPIN_PATH } from '../texts/st-crispins-day.mjs';
import { DOUBLE_PATH } from '../texts/double-double.mjs';
import { ROTTEN_PATH } from '../texts/something-is-rotten.mjs';
import { BREVITY_PATH } from '../texts/brevity-soul-of-wit.mjs';
import { SPOT_PATH } from '../texts/out-damned-spot.mjs';
import { AUGURIES_PATH } from '../texts/auguries-of-innocence.mjs';
import { EPPUR_PATH } from '../texts/eppur-si-muove.mjs';
import { GALILEO_QUOTES_PATH } from '../texts/galileo-quotes.mjs';
import { GOETHE_QUOTES_PATH } from '../texts/goethe-quotes.mjs';
import { MOZART_QUOTES_PATH } from '../texts/mozart-quotes.mjs';
import { LOVELACE_QUOTES_PATH } from '../texts/lovelace-quotes.mjs';
import { TOMORROW_PATH } from '../texts/tomorrow-and-tomorrow.mjs';
import { PROTEST_PATH } from '../texts/lady-doth-protest.mjs';
import { HELL_PATH } from '../texts/hell-is-empty.mjs';
import { IDES_PATH } from '../texts/ides-of-march.mjs';
import { ROSE_PATH } from '../texts/rose-by-any-other-name.mjs';
import { FAIR_PATH } from '../texts/fair-is-foul.mjs';
import { PARTING_PATH } from '../texts/parting-sweet-sorrow.mjs';
import { NUNNERY_PATH } from '../texts/get-thee-to-a-nunnery.mjs';
import { HAVOC_PATH } from '../texts/cry-havoc.mjs';
import { YORICK_PATH } from '../texts/alas-poor-yorick.mjs';
import { UNEASY_PATH } from '../texts/uneasy-lies-the-head.mjs';
import { DAGGER_PATH } from '../texts/is-this-a-dagger.mjs';
import { FOUR_TRUTHS_PATH } from '../texts/four-noble-truths.mjs';
import { DALLOWAY_PATH } from '../texts/mrs-dalloway.mjs';
import { BE_THE_CHANGE_PATH } from '../texts/be-the-change.mjs';
import { RECURRENCE_PATH } from '../texts/eternal-recurrence.mjs';
import { DEATH_PATH } from '../texts/death-of-socrates.mjs';
import { GYGES_PATH } from '../texts/ring-of-gyges.mjs';

/** The master switch for the crawl status of the poem pages and of the other
 *  reading pages that go with them. A page is crawlable only when this is true
 *  and its own `indexable` flag is too; the robots meta on each page and its
 *  sitemap membership both read `isIndexable`. */
export const POEM_PAGES_INDEXABLE = true;

/** Whether a poem record or a reading page below may be indexed. */
export const isIndexable = (page) => POEM_PAGES_INDEXABLE && page.indexable === true;

/** Reading pages that hold several texts on one page, each with its own flag. */
export const readingPages = {
  rumi: { path: '/figures/rumi/poems', indexable: true },
  meditations: { path: MEDITATIONS_PATH, indexable: true },
  // Leonardo's pages: a line with a `leonardo` label also puts its page in the
  // strip of Leonardo pages, in the player's companion list and in the sitemap.
  leoVitruvianMan: { path: LEONARDO_PATHS.vitruvianMan, indexable: true, leonardo: 'The Vitruvian Man' },
  leoQuotes: { path: LEONARDO_PATHS.quotes, indexable: true, leonardo: 'His real words' },
  leoNotebooks: { path: LEONARDO_PATHS.notebooks, indexable: true, leonardo: 'The notebooks' },
  leoMonaLisa: { path: LEONARDO_PATHS.monaLisa, indexable: true, leonardo: 'Who was the Mona Lisa?' },
  // Single text pages: `text` names the page's module in data/texts/. The line
  // puts the page in the sitemap, as a single-language page without a twin.
  txtCave: { path: CAVE_PATH, indexable: true, text: 'plato-cave' },
  txtToBe: { path: TO_BE_PATH, indexable: true, text: 'hamlet-to-be' },
  txtErlkoenig: { path: ERLKOENIG_PATH, indexable: true, text: 'erlkoenig' },
  txtAureliusQuotes: { path: AURELIUS_QUOTES_PATH, indexable: true, text: 'aurelius-quotes' },
  txtZauberlehrling: { path: ZAUBERLEHRLING_PATH, indexable: true, text: 'zauberlehrling' },
  txtStage: { path: STAGE_PATH, indexable: true, text: 'all-the-worlds-a-stage' },
  txtMacbethQuotes: { path: MACBETH_QUOTES_PATH, indexable: true, text: 'macbeth-quotes' },
  txtTaoTeChing: { path: TAO_PATH, indexable: true, text: 'tao-te-ching' },
  txtAmorFati: { path: AMOR_FATI_PATH, indexable: true, text: 'amor-fati' },
  txtRoomOfOnesOwn: { path: ROOM_PATH, indexable: true, text: 'room-of-ones-own' },
  txtApology: { path: APOLOGY_PATH, indexable: true, text: 'apology' },
  txtTubmanQuotes: { path: TUBMAN_PATH, indexable: true, text: 'tubman-words' },
  txtOsterspaziergang: { path: OSTER_PATH, indexable: true, text: 'osterspaziergang' },
  txtPrometheus: { path: PROMETHEUS_PATH, indexable: true, text: 'prometheus' },
  // The German Vitruvian page: no `leonardo` label, so it stays out of the
  // English strip; its text module holds only our German summaries.
  txtVitruvDe: { path: VITRUV_DE_PATH, indexable: true, text: 'vitruvianischer-mensch' },
  txtBuddhaQuotes: { path: BUDDHA_QUOTES_PATH, indexable: true, text: 'buddha-quotes' },
  txtRumiQuotes: { path: RUMI_QUOTES_PATH, indexable: true, text: 'rumi-quotes' },
  txtSocratesQuotes: { path: SOCRATES_QUOTES_PATH, indexable: true, text: 'socrates-quotes' },
  txtNietzscheQuotes: { path: NIETZSCHE_QUOTES_PATH, indexable: true, text: 'nietzsche-quotes' },
  txtEinsteinQuotes: { path: EINSTEIN_QUOTES_PATH, indexable: true, text: 'einstein-quotes' },
  txtGandhiQuotes: { path: GANDHI_QUOTES_PATH, indexable: true, text: 'gandhi-quotes' },
  txtPlatoQuotes: { path: PLATO_QUOTES_PATH, indexable: true, text: 'plato-quotes' },
  txtLaoziQuotes: { path: LAOZI_QUOTES_PATH, indexable: true, text: 'laozi-quotes' },
  txtRomeoJulietQuotes: { path: ROMEO_JULIET_QUOTES_PATH, indexable: true, text: 'romeo-juliet-quotes' },
  txtPridePrejudiceQuotes: { path: PRIDE_PREJUDICE_QUOTES_PATH, indexable: true, text: 'pride-prejudice-quotes' },
  txtHamletQuotes: { path: HAMLET_QUOTES_PATH, indexable: true, text: 'hamlet-quotes' },
  txtDhammapada: { path: DHAMMAPADA_PATH, indexable: true, text: 'dhammapada' },
  txtSymposium: { path: SYMPOSIUM_PATH, indexable: true, text: 'symposium' },
  txtGodIsDead: { path: GOD_IS_DEAD_PATH, indexable: true, text: 'god-is-dead' },
  txtZarathustra: { path: ZARATHUSTRA_PATH, indexable: true, text: 'zarathustra-prologue' },
  txtBeyondGoodAndEvil: { path: BGE_PATH, indexable: true, text: 'beyond-good-and-evil' },
  txtSchopenhauerQuotes: { path: SCHOPENHAUER_QUOTES_PATH, indexable: true, text: 'schopenhauer-quotes' },
  txtAustenQuotes: { path: AUSTEN_QUOTES_PATH, indexable: true, text: 'austen-quotes' },
  txtWoolfQuotes: { path: WOOLF_QUOTES_PATH, indexable: true, text: 'woolf-quotes' },
  txtEtTuBrute: { path: ET_TU_PATH, indexable: true, text: 'et-tu-brute' },
  txtFriendsRomans: { path: FRIENDS_PATH, indexable: true, text: 'friends-romans-countrymen' },
  txtJuliusCaesarQuotes: { path: JULIUS_CAESAR_QUOTES_PATH, indexable: true, text: 'julius-caesar-quotes' },
  txtQualityOfMercy: { path: MERCY_PATH, indexable: true, text: 'quality-of-mercy' },
  txtRepublic: { path: REPUBLIC_PATH, indexable: true, text: 'republic-passages' },
  txtOthelloQuotes: { path: OTHELLO_QUOTES_PATH, indexable: true, text: 'othello-quotes' },
  txtAllThatGlitters: { path: GLITTERS_PATH, indexable: true, text: 'all-that-glitters' },
  txtToThineOwnSelf: { path: OWN_SELF_PATH, indexable: true, text: 'to-thine-own-self' },
  txtOnceMoreBreach: { path: BREACH_PATH, indexable: true, text: 'once-more-unto-the-breach' },
  txtWinterDiscontent: { path: WINTER_PATH, indexable: true, text: 'winter-of-our-discontent' },
  txtStCrispin: { path: CRISPIN_PATH, indexable: true, text: 'st-crispins-day' },
  txtDoubleDouble: { path: DOUBLE_PATH, indexable: true, text: 'double-double' },
  txtSomethingRotten: { path: ROTTEN_PATH, indexable: true, text: 'something-is-rotten' },
  txtBrevitySoulWit: { path: BREVITY_PATH, indexable: true, text: 'brevity-soul-of-wit' },
  txtOutDamnedSpot: { path: SPOT_PATH, indexable: true, text: 'out-damned-spot' },
  txtAuguries: { path: AUGURIES_PATH, indexable: true, text: 'auguries-of-innocence' },
  txtEppurSiMuove: { path: EPPUR_PATH, indexable: true, text: 'eppur-si-muove' },
  txtGalileoQuotes: { path: GALILEO_QUOTES_PATH, indexable: true, text: 'galileo-quotes' },
  txtGoetheQuotes: { path: GOETHE_QUOTES_PATH, indexable: true, text: 'goethe-quotes' },
  txtMozartQuotes: { path: MOZART_QUOTES_PATH, indexable: true, text: 'mozart-quotes' },
  txtLovelaceQuotes: { path: LOVELACE_QUOTES_PATH, indexable: true, text: 'lovelace-quotes' },
  txtTomorrowTomorrow: { path: TOMORROW_PATH, indexable: true, text: 'tomorrow-and-tomorrow' },
  txtLadyDothProtest: { path: PROTEST_PATH, indexable: true, text: 'lady-doth-protest' },
  txtHellIsEmpty: { path: HELL_PATH, indexable: true, text: 'hell-is-empty' },
  txtIdesOfMarch: { path: IDES_PATH, indexable: true, text: 'ides-of-march' },
  txtRoseByAnyName: { path: ROSE_PATH, indexable: true, text: 'rose-by-any-other-name' },
  txtFairIsFoul: { path: FAIR_PATH, indexable: true, text: 'fair-is-foul' },
  txtPartingSweetSorrow: { path: PARTING_PATH, indexable: true, text: 'parting-sweet-sorrow' },
  txtGetTheeNunnery: { path: NUNNERY_PATH, indexable: true, text: 'get-thee-to-a-nunnery' },
  txtCryHavoc: { path: HAVOC_PATH, indexable: true, text: 'cry-havoc' },
  txtAlasPoorYorick: { path: YORICK_PATH, indexable: true, text: 'alas-poor-yorick' },
  txtUneasyHead: { path: UNEASY_PATH, indexable: true, text: 'uneasy-lies-the-head' },
  txtIsThisADagger: { path: DAGGER_PATH, indexable: true, text: 'is-this-a-dagger' },
  txtFourNobleTruths: { path: FOUR_TRUTHS_PATH, indexable: true, text: 'four-noble-truths' },
  txtMrsDalloway: { path: DALLOWAY_PATH, indexable: true, text: 'mrs-dalloway' },
  txtBeTheChange: { path: BE_THE_CHANGE_PATH, indexable: true, text: 'be-the-change' },
  txtEternalRecurrence: { path: RECURRENCE_PATH, indexable: true, text: 'eternal-recurrence' },
  txtDeathOfSocrates: { path: DEATH_PATH, indexable: true, text: 'death-of-socrates' },
  txtRingOfGyges: { path: GYGES_PATH, indexable: true, text: 'ring-of-gyges' },
};

/** The single text pages, in the registry's order. */
export const textPages = Object.values(readingPages).filter((page) => typeof page.text === 'string');

/** Leonardo's reading pages, in the registry's order. */
export const leonardoPages = Object.values(readingPages).filter((page) => typeof page.leonardo === 'string');

/** A poem counts as short at or under this many verse lines. */
export const SHORT_POEM_MAX_LINES = 12;

/** The index page's own path. */
export const POEM_INDEX_PATH = '/poems';

export const poets = {
  dickinson: {
    id: 'dickinson',
    name: 'Emily Dickinson',
    dates: '1830-1886',
    birthDate: '1830-12-10',
    deathDate: '1886-05-15',
    sameAs: [
      'https://en.wikipedia.org/wiki/Emily_Dickinson',
      'https://www.wikidata.org/wiki/Q4441',
    ],
    figurePath: '/figures/emily-dickinson/',
    collectionPath: '/figures/emily-dickinson/poems/',
    collectionLabel: 'Poems',
    moreLabel: 'More poems by Emily Dickinson',
    eyebrow: 'In her own words',
    door: {
      href: '/app?figure=emily-dickinson&lang=en&ask=f:dickinson:4',
      label: 'Ask her Echo about it',
      shapedBy: 'her poems and letters',
    },
    sourceNote: dickinsonSourceNote,
  },
  blake: {
    id: 'blake',
    name: 'William Blake',
    dates: '1757-1827',
    birthDate: '1757-11-28',
    deathDate: '1827-08-12',
    sameAs: ['https://en.wikipedia.org/wiki/William_Blake', 'https://www.wikidata.org/wiki/Q41513'],
    figurePath: '/figures/william-blake/',
    collectionPath: '/figures/william-blake/poems/',
    collectionLabel: 'Poems',
    moreLabel: 'More poems by William Blake',
    eyebrow: 'In his own words',
    door: {
      href: '/app?figure=william-blake&lang=en&ask=f:blake:4',
      label: 'Ask his Echo about it',
      shapedBy: 'his real work',
    },
    sourceNote: blakeSourceNote,
  },
  shakespeare: {
    id: 'shakespeare',
    name: 'William Shakespeare',
    dates: '1564-1616',
    birthDate: '1564-04',
    deathDate: '1616-04-23',
    sameAs: [
      'https://en.wikipedia.org/wiki/William_Shakespeare',
      'https://www.wikidata.org/wiki/Q692',
    ],
    figurePath: '/figures/william-shakespeare/',
    collectionPath: '/figures/william-shakespeare/sonnets/',
    collectionLabel: 'Sonnets',
    moreLabel: 'More sonnets by William Shakespeare',
    eyebrow: 'In his own words',
    // Slot 4 of the app's ask contract: the poem question, no anchor seed.
    door: {
      href: '/app?figure=william-shakespeare&lang=en&ask=f:shakespeare:4',
      label: 'Ask his Echo about it',
      shapedBy: 'his real work',
    },
    sourceNote: shakespeareSourceNote,
  },
};

/** A title in quotation marks, unless it already carries its own ("Hope" is the thing with feathers). */
export const quoted = (title) => (/["“”]/.test(title) ? title : `"${title}"`);

const verseLines = (text) => text.split('\n').filter((line) => line.trim()).length;

const firstVerseLine = (text) => (text.split('\n').find((line) => line.trim()) || '').trim();

const dickinsonRecords = dickinsonOrder.map(({ key, slug, indexable }) => {
  const poem = dickinsonPoems[key];
  return {
    poet: 'dickinson',
    key,
    slug,
    indexable,
    path: `${poets.dickinson.collectionPath}${slug}/`,
    title: poem.firstLine,
    metaTitle: `${poem.firstLine} by Emily Dickinson`,
    description: poem.heldNote
      ? `The text of ${quoted(poem.firstLine)} by Emily Dickinson, as she wrote it, with her dashes kept and one stanza left out for now.`
      : `The full text of ${quoted(poem.firstLine)} by Emily Dickinson, as she wrote it, with her dashes kept.`,
    firstLine: poem.firstLine,
    text: poem.text,
    note: poem.heldNote ?? '',
    intro: '',
    collectionLine: '',
    lineCount: verseLines(poem.text),
    manuscript: dickinsonFacsimileLeaves[key]
      ? { leaves: dickinsonFacsimileLeaves[key], ...dickinsonFacsimileSources[key] }
      : null,
  };
});

const blakeByKey = new Map(
  blakeGroups.flatMap((group) => group.poems.map((poem) => [poem.key, { group, poem }])),
);
const blakeRecords = blakeOrder.map(({ key, slug, indexable }) => {
  const { group, poem } = blakeByKey.get(key);
  const text = blakePoems[key].text;
  // Two poems share the title "The Chimney Sweeper", so the half of the book
  // they come from keeps their titles apart in a search result.
  const half = group.id === 'innocence' ? 'Innocence' : 'Experience';
  const sameTitle = blakeOrder.filter(
    (other) => blakeByKey.get(other.key).poem.title === poem.title,
  ).length;
  const metaName = sameTitle > 1 ? `${poem.title} (${half})` : poem.title;
  return {
    poet: 'blake',
    key,
    slug,
    indexable,
    path: `${poets.blake.collectionPath}${slug}/`,
    title: poem.title,
    metaTitle: `${metaName} by William Blake`,
    description: `The full text of ${quoted(poem.title)} by William Blake, from ${group.title.replace('From ', '')}, free to read.`,
    firstLine: firstVerseLine(text),
    text,
    intro: poem.intro,
    collectionLine: group.title,
    lineCount: verseLines(text),
    manuscript: null,
  };
});

const sonnetByKey = new Map(shakespeareSonnets.map((sonnet) => [sonnet.key, sonnet]));
const shakespeareRecords = shakespeareOrder.map(({ key, slug, indexable }) => {
  const sonnet = sonnetByKey.get(key);
  const text = shakespearePoems[key].text;
  return {
    poet: 'shakespeare',
    key,
    slug,
    indexable,
    path: `${poets.shakespeare.collectionPath}${slug}/`,
    title: `Sonnet ${sonnet.num}`,
    metaTitle: `Sonnet ${sonnet.num} by William Shakespeare`,
    description: `The full text of Sonnet ${sonnet.num} by William Shakespeare, ${quoted(sonnet.firstLine)}, free to read.`,
    firstLine: sonnet.firstLine,
    text,
    intro: sonnet.intro,
    // The number already says which book it comes from, so the by-line stays
    // one line on a phone.
    collectionLine: '',
    lineCount: verseLines(text),
    manuscript: null,
  };
});

/** Every hosted poem, in each collection page's reading order. */
export const poems = [...dickinsonRecords, ...blakeRecords, ...shakespeareRecords];

const byRef = new Map(poems.map((poem) => [`${poem.poet}:${poem.key}`, poem]));

/** The poems of one poet, in reading order. Prev and next follow this list. */
export const poemsByPoet = (poetId) => poems.filter((poem) => poem.poet === poetId);

/** The poem named by a `<poet>:<key>` reference. */
export const poemByRef = (ref) => byRef.get(ref) || null;

// The index page's sections. Each one is a list of `<poet>:<key>` references,
// so moving a poem between themes is a single line. `short` is computed from
// the line counts instead, and `famous` is the fixed order the ads name.
const SECTION_REFS = {
  famous: [
    'dickinson:chariot',
    'dickinson:hope',
    'dickinson:nobody',
    'dickinson:dying',
    'dickinson:wildnights',
    'blake:tyger',
    'blake:lamb',
    'blake:london',
    'blake:poisontree',
    'blake:sickrose',
    'shakespeare:s18',
    'shakespeare:s29',
    'shakespeare:s116',
    'shakespeare:s130',
  ],
  death: [
    'dickinson:chariot',
    'dickinson:dying',
    'dickinson:alabaster',
    'dickinson:funeral',
    'shakespeare:s73',
    'shakespeare:s30',
    'shakespeare:s60',
    'shakespeare:s65',
  ],
  love: [
    'shakespeare:s18',
    'shakespeare:s116',
    'shakespeare:s130',
    'shakespeare:s29',
    'dickinson:wildnights',
    'blake:clodpebble',
    'blake:gardenlove',
    'blake:sickrose',
  ],
  nature: [
    'blake:tyger',
    'blake:lamb',
    'dickinson:snake',
    'dickinson:garden',
    'blake:introduction',
  ],
  hope: [
    'dickinson:hope',
    'dickinson:success',
    'dickinson:nobody',
    'dickinson:exclusion',
    'dickinson:letter',
    'dickinson:loadedgun',
    'dickinson:brain',
    'dickinson:frigate',
    'dickinson:slant',
    'blake:infantjoy',
    'blake:divine',
    'blake:chimneyi',
  ],
};

/** The index page's sections, in page order. The heading ids are stable:
 *  ad links point at them. */
export const poemSections = [
  {
    id: 'short',
    title: 'Short poems',
    navLabel: 'Short poems',
    blurb: 'Twelve lines or fewer, each one whole, nothing cut.',
    poems: poems.filter((poem) => poem.lineCount <= SHORT_POEM_MAX_LINES),
  },
  {
    id: 'famous',
    title: 'Famous poems',
    navLabel: 'Famous poems',
    blurb: 'The ones people come looking for.',
    poems: SECTION_REFS.famous.map(poemByRef),
  },
  {
    id: 'death',
    title: 'Poems about death',
    navLabel: 'Death',
    blurb: 'What the end looks like from close up, and what might be on the other side.',
    poems: SECTION_REFS.death.map(poemByRef),
  },
  {
    id: 'love',
    title: 'Poems about love',
    navLabel: 'Love',
    blurb: 'Love promised, love argued with, love looked at without flattery.',
    poems: SECTION_REFS.love.map(poemByRef),
  },
  {
    id: 'nature',
    title: 'Poems about nature',
    navLabel: 'Nature',
    blurb: 'A snake in the grass, a bird on the path, a tiger burning in the dark.',
    poems: SECTION_REFS.nature.map(poemByRef),
  },
  {
    id: 'hope',
    title: 'Poems about hope and the inner life',
    navLabel: 'Hope and the inner life',
    blurb: 'Hope that keeps singing in bad weather, and the private life it belongs to.',
    poems: SECTION_REFS.hope.map(poemByRef),
  },
];

/** The routes of this data that may be indexed, for the sitemap script: the
 *  index page, which follows the master switch alone, and each poem page that
 *  passes `isIndexable`. */
export const poemRoutes = POEM_PAGES_INDEXABLE
  ? [POEM_INDEX_PATH, ...poems.filter(isIndexable).map((poem) => poem.path)]
  : [];
