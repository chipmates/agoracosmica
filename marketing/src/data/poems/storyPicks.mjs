// The story a reading page offers first, under its title: one of the poet's twelve, picked for what the poem is
// about, never the introduction. One line per page: `n` is the story's number, `hook` the few words the page shows
// under the button, `why` the reason for the pick (for whoever changes it; never shown).
// Plain ESM like the poem modules beside it. Keys are `<poet>:<key>` as in index.mjs, or a page name.

export const storyPicks = {
  // Shakespeare: 2 The Power of Words, 3 Plays Within Plays, 5 Emotional Complexity, 11 Moments of Truth, 12 Happy Endings
  'shakespeare:s18': { n: 12, hook: 'His last years, and what will outlive him', why: 'The sonnet bets that verse outlives death; in story 12 he watches the mulberry at New Place and thinks the plays may outlive it.' },
  'shakespeare:s29': { n: 3, hook: 'Called an upstart crow, the theatres shut', why: 'The sonnet starts "in disgrace with fortune and men\'s eyes", envying other men\'s art; story 3 is the year Greene\'s "upstart crow" attack stung him and plague closed the playhouses.' },
  'shakespeare:s30': { n: 5, hook: 'Coming home after his son Hamnet died', why: 'The sonnet grieves friends "hid in death\'s dateless night"; story 5 is his ride home after the death of his son Hamnet.' },
  'shakespeare:s60': { n: 12, hook: 'His last years, and what will outlive him', why: 'The sonnet ends with verse standing against time\'s cruel hand; story 12 is his last years, asking what will outlast him.' },
  'shakespeare:s65': { n: 12, hook: 'His last years, and what will outlive him', why: 'The sonnet trusts only black ink against time; in story 12 he decides the plays may outlive the mulberry he planted.' },
  'shakespeare:s73': { n: 12, hook: 'Growing old at home in Stratford', why: 'The sonnet looks at its own old age and a love that knows it must leave; story 12 is his last years at New Place.' },
  'shakespeare:s116': { n: 11, hook: 'Home to Anne after 28 years of marriage', why: 'The sonnet says love does not alter with time; story 11 brings him home to Anne after twenty-eight years of a marriage spent mostly apart.' },
  'shakespeare:s130': { n: 2, hook: 'A schoolboy drilled in figures of speech', why: 'The sonnet mocks the stock comparisons of love poetry; story 2 is the schoolroom where he learned those figures by rote.' },

  // Dickinson: 1 Observation, 2 Nature, 3 Solitude, 4 Emotional Truth, 5 Images, 6 Slant, 7 Doubt, 8 Edge of Knowing, 9 Dualities, 10 Death, 12 Possibility
  'dickinson:chariot': { n: 10, hook: 'The room after her father died', why: 'The poem rides calmly beside Death; story 10 is her first step into her father\'s room after his death, where she has "written death a hundred ways".' },
  'dickinson:hope': { n: 3, hook: 'Counted among the girls “without hope”', why: 'The poem says hope never asked her for a crumb; in story 3, at Mount Holyoke, she stays seated and is counted among the ones "without hope".' },
  'dickinson:nobody': { n: 8, hook: 'Hundreds of poems, and a letter to a stranger', why: 'The poem turns down being somebody; story 8 is the night she first sends her hidden poems to a stranger.' },
  'dickinson:dying': { n: 1, hook: 'A girl who cannot look away from a bee', why: 'The poem ends on a fly at the window; story 1 is a child who cannot look away from a bee beating against the glass.' },
  'dickinson:wildnights': { n: 6, hook: 'An evening by the fire with Sue', why: 'The poem is her most open longing; story 6 is an evening with Sue, the person she sent the most poems to, when feeling passes between them unsaid.' },
  'dickinson:alabaster': { n: 7, hook: 'A Sunday at home while the family prays', why: 'The poem doubts the calm promise of resurrection; story 7 is a Sunday she stays home from church and asks what resurrection is.' },
  'dickinson:funeral': { n: 4, hook: 'The night she read of Newton\'s death', why: 'The poem is grief as a funeral inside the head; story 4 is the night she reads of her friend Newton\'s death and finds a grammar for grief.' },
  'dickinson:success': { n: 9, hook: 'Weeks in a dark room, learning to see', why: 'The poem says success is known best by those who lack it; in story 9 she learns what sight is in a darkened room while the war kills boys.' },
  'dickinson:exclusion': { n: 3, hook: 'The day she would not stand', why: 'The poem shuts the door on all but one; story 3 is the first time she stays apart from everyone in the room.' },
  'dickinson:letter': { n: 12, hook: 'Forty hand-sewn booklets in a drawer', why: 'The poem is a letter to a world that never wrote back; story 12 opens the drawer of booklets that reached the world only after her death.' },
  'dickinson:loadedgun': { n: 5, hook: 'Bread before dawn, thinking in images', why: 'The poem is one long metaphor; story 5 shows how she thought in images, kneading bread before the house wakes.' },
  'dickinson:brain': { n: 9, hook: 'Weeks in a dark room, learning to see', why: 'The poem says the mind holds the sky; in story 9, her eyes bandaged, she finds the mind sees everything.' },
  'dickinson:frigate': { n: 2, hook: 'Her herbarium, and what she was reading', why: 'The poem says a book carries you farther than a ship; story 2 is the girl with her pressed ferns and her reading.' },
  'dickinson:slant': { n: 6, hook: 'Telling the truth slant, with Sue', why: 'The poem finds meaning in a slant of winter light; story 6 is the evening she learns that truth arrives slant.' },
  'dickinson:snake': { n: 2, hook: 'Her herbarium, and what she was reading', why: 'The poem is nature watched up close; story 2 is the girl whose herbarium taught her nature\'s language.' },
  'dickinson:garden': { n: 1, hook: 'A girl who cannot look away from a bee', why: 'The poem watches a bird without moving; story 1 is a child who cannot look away from a bee.' },

  // Blake: 1 Fourfold Cosmos, 2 Mind-Forged Chains, 5 Living Nature, 6 Opposites, 7 Hidden Side, 8 Divine Humanity, 9 Symbols, 10 Visionary Creation, 11 Revolutionary Wisdom
  'blake:tyger': { n: 5, hook: 'Writing the Songs under an apple tree', why: 'The poem asks who could make so fearful a creature; story 5 is Blake in his Lambeth garden writing the Songs of Experience, deciding that everything that lives is holy.' },
  'blake:lamb': { n: 5, hook: 'Writing the Songs under an apple tree', why: 'The poem sees the maker in a lamb; story 5 is the garden where he writes the Songs and learns that life delights in life.' },
  'blake:london': { n: 2, hook: 'The apprentice who learned to see the chains', why: 'The poem names "mind-forged manacles"; story 2 is his apprenticeship, where he first learns to see the chains people forge in their own minds.' },
  'blake:poisontree': { n: 7, hook: 'A sleepless night with his hidden self', why: 'The poem shows a buried anger growing; story 7 is a night he faces the side of himself he had kept down.' },
  'blake:sickrose': { n: 9, hook: 'A walk where every thing is a symbol', why: 'The poem is his tightest symbol; story 9 is a walk on the Heath where he learns to read the world\'s living symbols.' },
  'blake:clodpebble': { n: 6, hook: 'Etching Heaven and Hell as a marriage', why: 'The poem sets two kinds of love side by side; story 6 is the night he etches The Marriage of Heaven and Hell, where contraries belong together.' },
  'blake:gardenlove': { n: 6, hook: 'Etching Heaven and Hell as a marriage', why: 'The poem finds priests binding joys and desires; story 6 is the night he asks why a Heaven of restraint feels like a prison.' },
  'blake:infantjoy': { n: 1, hook: 'A boy of nine and the vision in the oak', why: 'The poem is the first joy of a new life; story 1 is the nine-year-old Blake\'s first vision, presences burning in an oak tree.' },
  'blake:divine': { n: 8, hook: 'By the sea at Felpham, finding God in people', why: 'The poem calls Mercy, Pity, Peace and Love the human form divine; story 8 is where he finds all deities in the human breast.' },
  'blake:chimneyi': { n: 11, hook: 'After Peterloo: has it all failed?', why: 'The poem is about children used up by the city; story 11 is old Blake, after the Peterloo massacre trampled children, asked whether the fight for change has failed.' },
  'blake:chimneye': { n: 11, hook: 'After Peterloo: has it all failed?', why: 'The poem\'s sweep is left in the snow while his parents pray; story 11 is Blake asked, after Peterloo, whether hope for change has failed.' },
  'blake:introduction': { n: 10, hook: 'A debt letter, and the work at the copper', why: 'The poem is the piper making a book of songs; story 10 is the method of illuminated printing he keeps at through debt.' },

  // Pages that hold many texts: the story that fits the page as a whole
  'page:sonnets': { n: 12, hook: 'His last years, and what will outlive him', why: 'The sonnets fight time with verse; story 12 is his last years, asking what will outlast him.' },
  'page:dickinson': { n: 8, hook: 'Hundreds of poems, and a letter to a stranger', why: 'The page is her poems; story 8 is the night she first shows them to anyone.' },
  'page:blake': { n: 5, hook: 'Writing the Songs under an apple tree', why: 'Most poems on the page are from the Songs; story 5 is the garden where he writes them.' },
  'page:meditations': { n: 10, hook: 'A watchtower on the Danube, and his notes', why: 'The Meditations are notes he kept for himself; story 10 is a night on a Danube watchtower where he decides what to write in them.' },
};

/** The pick for a poem record or a page name; null where none is set. */
export const storyPick = (key) => storyPicks[key] ?? null;
