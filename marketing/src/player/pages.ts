// The switch: figure pages listed here play their stories in place and carry
// the dock. Every other figure page builds from the old template unchanged.
// A figure's companion pages (its own deeper pages) carry the router and the
// dock too, so a listener can open them without the story stopping.

import { leonardoPages, poemsByPoet } from '../data/poems/index.mjs';
import { figureSlugToId } from '@client/data/public/slugMap';

const LIVE: readonly string[] = ['marcus-aurelius', 'joseph-campbell', 'emily-dickinson', 'meister-eckhart', 'william-shakespeare', 'johann-wolfgang-von-goethe', 'dogen-zenji', 'frida-kahlo', 'harriet-tubman', 'ada-lovelace', 'simone-de-beauvoir', 'arthur-schopenhauer', 'laozi', 'mahatma-gandhi', 'martin-luther-king-jr', 'nelson-mandela', 'wolfgang-amadeus-mozart', 'galileo-galilei', 'leonardo-da-vinci', 'friedrich-nietzsche', 'jane-austen', 'albert-einstein', 'hildegard-von-bingen', 'plato', 'william-blake', 'virginia-woolf', 'siddhartha-gautama', 'carl-gustav-jung', 'rumi', 'maya-angelou'];

// The fit check (scripts/check-player-fit.mjs) builds every figure on the player into its own folder, so a figure's
// page is checked before it is listed above; a plain build never sets the flag.
export const STORY_PLAYER_SLUGS: readonly string[] = process.env.PLAYER_FIT_ALL === '1' ? Object.keys(figureSlugToId) : LIVE;

/** Pages outside the figure template that keep the dock alive, by path. */
export const STORY_PLAYER_COMPANIONS: Readonly<Record<string, readonly string[]>> = {
  'marcus-aurelius': ['/figures/marcus-aurelius/meditations/', '/figures/marcus-aurelius/quotes/', '/stoicism/', '/de/stoizismus/'],
  'joseph-campbell': ['/the-heros-journey/', '/de/heldenreise/'],
  'emily-dickinson': ['/figures/emily-dickinson/poems/', ...poemsByPoet('dickinson').map((poem: { path: string }) => poem.path)],
  'william-shakespeare': [
    '/figures/william-shakespeare/quotes/',
    '/figures/william-shakespeare/to-be-or-not-to-be/',
    '/figures/william-shakespeare/all-the-worlds-a-stage/',
    '/figures/william-shakespeare/macbeth-quotes/',
    '/figures/william-shakespeare/romeo-and-juliet-quotes/',
    '/figures/william-shakespeare/hamlet-quotes/',
    '/figures/william-shakespeare/et-tu-brute/',
    '/figures/william-shakespeare/friends-romans-countrymen/',
    '/figures/william-shakespeare/julius-caesar-quotes/',
    '/figures/william-shakespeare/the-quality-of-mercy/',
    '/figures/william-shakespeare/othello-quotes/',
    '/figures/william-shakespeare/all-that-glitters-is-not-gold/',
    '/figures/william-shakespeare/to-thine-own-self-be-true/',
    '/figures/william-shakespeare/once-more-unto-the-breach/',
    '/figures/william-shakespeare/now-is-the-winter-of-our-discontent/',
    '/figures/william-shakespeare/st-crispins-day-speech/',
    '/figures/william-shakespeare/double-double-toil-and-trouble/',
    '/figures/william-shakespeare/something-is-rotten-in-the-state-of-denmark/',
    '/figures/william-shakespeare/brevity-is-the-soul-of-wit/',
    '/figures/william-shakespeare/out-damned-spot/',
    '/figures/william-shakespeare/tomorrow-and-tomorrow-and-tomorrow/',
    '/figures/william-shakespeare/the-lady-doth-protest-too-much/',
    '/figures/william-shakespeare/hell-is-empty/',
    '/figures/william-shakespeare/beware-the-ides-of-march/',
    '/figures/william-shakespeare/a-rose-by-any-other-name/',
    '/figures/william-shakespeare/fair-is-foul-and-foul-is-fair/',
    '/figures/william-shakespeare/parting-is-such-sweet-sorrow/',
    '/figures/william-shakespeare/get-thee-to-a-nunnery/',
    '/figures/william-shakespeare/cry-havoc-and-let-slip-the-dogs-of-war/',
    '/figures/william-shakespeare/alas-poor-yorick/',
    '/figures/william-shakespeare/uneasy-lies-the-head-that-wears-a-crown/',
    '/figures/william-shakespeare/is-this-a-dagger/',
    '/figures/william-shakespeare/sonnets/',
    ...poemsByPoet('shakespeare').map((poem: { path: string }) => poem.path),
  ],
  'plato': ['/figures/plato/allegory-of-the-cave/', '/figures/plato/apology-of-socrates/', '/de/figures/plato/hoehlengleichnis/', '/de/figures/plato/ideenlehre/', '/figures/plato/socrates-quotes/', '/figures/plato/quotes/', '/figures/plato/symposium/', '/figures/plato/republic/', '/figures/plato/death-of-socrates/', '/figures/plato/ring-of-gyges/'],
  'johann-wolfgang-von-goethe': [
    '/de/figures/johann-wolfgang-von-goethe/erlkoenig/',
    '/de/figures/johann-wolfgang-von-goethe/zauberlehrling/',
    '/de/figures/johann-wolfgang-von-goethe/osterspaziergang/',
    '/de/figures/johann-wolfgang-von-goethe/prometheus/',
    '/figures/johann-wolfgang-von-goethe/quotes/',
  ],
  'friedrich-nietzsche': ['/figures/friedrich-nietzsche/amor-fati/', '/figures/friedrich-nietzsche/quotes/', '/figures/friedrich-nietzsche/god-is-dead/', '/figures/friedrich-nietzsche/thus-spoke-zarathustra/', '/figures/friedrich-nietzsche/beyond-good-and-evil/', '/figures/friedrich-nietzsche/eternal-recurrence/'],
  'virginia-woolf': ['/figures/virginia-woolf/a-room-of-ones-own/', '/figures/virginia-woolf/quotes/', '/figures/virginia-woolf/mrs-dalloway/'],
  'harriet-tubman': ['/figures/harriet-tubman/quotes/'],
  'laozi': ['/figures/laozi/tao-te-ching/', '/figures/laozi/quotes/'],
  'albert-einstein': ['/figures/albert-einstein/quotes/'],
  'mahatma-gandhi': ['/figures/mahatma-gandhi/quotes/', '/figures/mahatma-gandhi/be-the-change/'],
  'william-blake': ['/figures/william-blake/poems/', '/figures/william-blake/poems/auguries-of-innocence/', ...poemsByPoet('blake').map((poem: { path: string }) => poem.path)],
  'rumi': ['/figures/rumi/poems/', '/figures/rumi/quotes/'],
  'siddhartha-gautama': ['/figures/siddhartha-gautama/quotes/', '/figures/siddhartha-gautama/dhammapada/', '/figures/siddhartha-gautama/four-noble-truths/'],
  'jane-austen': ['/figures/jane-austen/pride-and-prejudice-quotes/', '/figures/jane-austen/quotes/'],
  'arthur-schopenhauer': ['/figures/arthur-schopenhauer/quotes/'],
  'galileo-galilei': ['/figures/galileo-galilei/eppur-si-muove/', '/figures/galileo-galilei/quotes/'],
  'wolfgang-amadeus-mozart': ['/figures/wolfgang-amadeus-mozart/quotes/'],
  'ada-lovelace': ['/figures/ada-lovelace/quotes/'],
  'leonardo-da-vinci': [...leonardoPages.map((page: { path: string }) => `${page.path}/`), '/de/figures/leonardo-da-vinci/vitruvianischer-mensch/'],
};

export function hasStoryPlayer(slug: string): boolean {
  return STORY_PLAYER_SLUGS.includes(slug);
}

export function isStoryCompanionPath(path: string): boolean {
  const withSlash = path.endsWith('/') ? path : `${path}/`;
  return STORY_PLAYER_SLUGS.some(slug => (STORY_PLAYER_COMPANIONS[slug] ?? []).includes(withSlash));
}
