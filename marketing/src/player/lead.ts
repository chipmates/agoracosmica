// The story leads (StoryLead.astro): each gold button plays its own figure's picked story, in place. A lead reads
// the queue it carries, never the page's, so a page with several poets plays each lead's own figure. While that
// figure's story is in the player the button is the player's pause and resume, as the plate is on a figure page.
// Sound only: the page around a lead is the text.

import { getState, listenNow, playStory, sameQueue, subscribe, togglePlay } from './controller';
import { LIST_SEP, playerStrings } from './strings';
import type { StoryQueue } from './types';

const memo = new WeakMap<Element, StoryQueue | null>();

function leadQueue(scope: Element): StoryQueue | null {
  if (memo.has(scope)) return memo.get(scope) ?? null;
  let queue: StoryQueue | null = null;
  try {
    const q = JSON.parse(scope.querySelector('script[data-story-lead-queue]')?.textContent ?? '') as StoryQueue;
    if ((q.lang === 'en' || q.lang === 'de') && Array.isArray(q.entries)) queue = q;
  } catch {
    queue = null;
  }
  memo.set(scope, queue);
  return queue;
}

/** Whether this lead's own story (figure and number) is in the player, the dock up. */
function inPlayer(queue: StoryQueue, n: number): boolean {
  const state = getState();
  return sameQueue(state.queue, queue) && state.current === n && !state.dismissed;
}

function setText(el: Element | null | undefined, text: string): void {
  if (el && el.textContent !== text) el.textContent = text;
}

function sync(): void {
  const state = getState();
  document.querySelectorAll<HTMLElement>('[data-story-lead-scope]').forEach(scope => {
    const queue = leadQueue(scope);
    const btn = scope.querySelector<HTMLElement>('[data-story-lead]');
    if (!queue || !btn) return;
    const s = playerStrings(queue.lang);
    const doEl = btn.querySelector<HTMLElement>('[data-lead-do]');
    const whatEl = scope.querySelector<HTMLElement>('[data-lead-what]');
    if (doEl && doEl.dataset.idle === undefined) doEl.dataset.idle = doEl.textContent ?? '';
    if (whatEl && whatEl.dataset.idle === undefined) whatEl.dataset.idle = whatEl.textContent ?? '';
    const on = inPlayer(queue, Number(btn.dataset.storyN));
    const card = on ? state.endCard : null;
    const mode = !on || card ? 'idle' : state.status === 'playing' ? 'playing' : state.status === 'loading' ? 'loading' : 'paused';
    btn.dataset.state = mode;
    btn.setAttribute('aria-pressed', String(mode === 'playing' || mode === 'loading'));
    if (card) {
      const next = queue.entries.find(e => e.n === card.next);
      setText(doEl, s.continueWith(card.next));
      setText(whatEl, next?.title ?? '');
    } else if (on && state.current !== null) {
      const entry = queue.entries.find(e => e.n === state.current);
      setText(doEl, mode === 'paused' ? s.resume : s.pause);
      setText(whatEl, [state.current === 0 ? s.introTitle : `${s.storyN(state.current)}, ${entry?.title ?? ''}`, entry?.minutes ? s.minutes(entry.minutes) : ''].filter(Boolean).join(LIST_SEP));
    } else {
      setText(doEl, doEl?.dataset.idle ?? '');
      setText(whatEl, whatEl?.dataset.idle ?? '');
    }
  });
}

function onClick(e: MouseEvent): void {
  const btn = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-story-lead]') : null;
  if (!btn) return;
  const scope = btn.closest('[data-story-lead-scope]');
  const queue = scope ? leadQueue(scope) : null;
  const n = Number(btn.dataset.storyN);
  if (!queue || !queue.entries.some(entry => entry.n === n)) return;
  e.preventDefault();
  if (inPlayer(queue, n)) {
    if (getState().endCard) listenNow();
    else togglePlay();
    return;
  }
  playStory(queue, n);
}

let installed = false;

export function installLeads(): void {
  if (installed) return;
  installed = true;
  document.addEventListener('click', onClick);
  subscribe(sync);
  document.addEventListener('astro:page-load', sync);
  sync();
}
