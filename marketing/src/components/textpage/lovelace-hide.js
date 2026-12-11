// "Hide our notes" on Ada Lovelace's quotes page (.al), Jane Austen's Pride and Prejudice page (.ja), Virginia
// Woolf's A Room of One's Own page (.vw), Mozart's quotes page (.wm), Harriet Tubman's quotes page (.ht), Arthur
// Schopenhauer's quotes page (.as), Albert Einstein's quotes page (.ae) and Leonardo da Vinci's two Vitruvian pages
// (.lv): the notes of ours around the figure's words go, the figure's words stay. Loaded by its address: an inline
// script would need its hash in the shared CSP header list.
(() => {
  const PAGES = [
    { root: '.al:not([data-al-ready])', ready: 'alReady', button: '[data-al-hide]' },
    { root: '.ja:not([data-ja-ready])', ready: 'jaReady', button: '[data-ja-hide]' },
    { root: '.vw:not([data-vw-ready])', ready: 'vwReady', button: '[data-vw-hide]' },
    { root: '.wm:not([data-wm-ready])', ready: 'wmReady', button: '[data-wm-hide]' },
    { root: '.ht:not([data-ht-ready])', ready: 'htReady', button: '[data-ht-hide]' },
    { root: '.as:not([data-as-ready])', ready: 'asReady', button: '[data-as-hide]' },
    { root: '.ae:not([data-ae-ready])', ready: 'aeReady', button: '[data-ae-hide]' },
    { root: '.lv:not([data-lv-ready])', ready: 'lvReady', button: '[data-lv-hide]' },
  ];
  const setUp = () => {
    PAGES.forEach(({ root, ready, button }) => {
      document.querySelectorAll(root).forEach((page) => {
        page.dataset[ready] = '1';
        const buttons = [...page.querySelectorAll(button)];
        const set = (bare) => {
          page.classList.toggle('is-bare', bare);
          buttons.forEach((b) => {
            b.setAttribute('aria-pressed', String(bare));
            b.textContent = bare ? b.dataset.show : b.dataset.hide;
          });
        };
        buttons.forEach((b) => b.addEventListener('click', () => set(!page.classList.contains('is-bare'))));
      });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setUp);
  else setUp();
})();
