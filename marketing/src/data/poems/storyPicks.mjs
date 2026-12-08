// The story a reading page offers at its door: always the figure's story 1, on every page, never a pick by
// the page's theme and never the introduction (story 0). `n` is the story's number, `hook` the few words the
// page shows with the door: one honest line about that figure's story 1, the same on all of the figure's
// pages. `hookDe` is the same line in German. One entry per page, so every page that has a door is listed.
// Plain ESM like the poem modules beside it. Keys are `<poet>:<key>` as in index.mjs, or a page name.

const SHAKESPEARE = { n: 1, hook: 'A boy of nine and the players at the Guildhall', hookDe: 'Ein Neunjähriger und die Schauspieler in der Ratshalle' };
const DICKINSON = { n: 1, hook: 'A girl who cannot look away from a bee', hookDe: 'Ein Mädchen, das von einer Biene nicht wegsehen kann' };
const BLAKE = { n: 1, hook: 'A boy of nine and the vision in the oak', hookDe: 'Ein Neunjähriger und die Vision in der Eiche' };
const AURELIUS = { n: 1, hook: 'A boy of twelve, his teacher and the cypress trees', hookDe: 'Ein Zwölfjähriger, sein Lehrer und die Zypressen' };

export const storyPicks = {
  // Shakespeare's sonnets
  'shakespeare:s18': SHAKESPEARE,
  'shakespeare:s29': SHAKESPEARE,
  'shakespeare:s30': SHAKESPEARE,
  'shakespeare:s60': SHAKESPEARE,
  'shakespeare:s65': SHAKESPEARE,
  'shakespeare:s73': SHAKESPEARE,
  'shakespeare:s116': SHAKESPEARE,
  'shakespeare:s130': SHAKESPEARE,

  // Dickinson's poems
  'dickinson:chariot': DICKINSON,
  'dickinson:hope': DICKINSON,
  'dickinson:nobody': DICKINSON,
  'dickinson:dying': DICKINSON,
  'dickinson:wildnights': DICKINSON,
  'dickinson:alabaster': DICKINSON,
  'dickinson:funeral': DICKINSON,
  'dickinson:success': DICKINSON,
  'dickinson:exclusion': DICKINSON,
  'dickinson:letter': DICKINSON,
  'dickinson:loadedgun': DICKINSON,
  'dickinson:brain': DICKINSON,
  'dickinson:frigate': DICKINSON,
  'dickinson:slant': DICKINSON,
  'dickinson:snake': DICKINSON,
  'dickinson:garden': DICKINSON,

  // Blake's poems
  'blake:tyger': BLAKE,
  'blake:lamb': BLAKE,
  'blake:london': BLAKE,
  'blake:poisontree': BLAKE,
  'blake:sickrose': BLAKE,
  'blake:clodpebble': BLAKE,
  'blake:gardenlove': BLAKE,
  'blake:infantjoy': BLAKE,
  'blake:divine': BLAKE,
  'blake:chimneyi': BLAKE,
  'blake:chimneye': BLAKE,
  'blake:introduction': BLAKE,

  // Pages that hold many texts
  'page:sonnets': SHAKESPEARE,
  'page:dickinson': DICKINSON,
  'page:blake': BLAKE,
  'page:meditations': AURELIUS,
};

/** The pick for a poem record or a page name; null where none is set. */
export const storyPick = (key) => storyPicks[key] ?? null;
