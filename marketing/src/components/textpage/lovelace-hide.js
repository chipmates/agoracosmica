// "Hide our notes" on Ada Lovelace's quotes page: the notes of ours around her rows go, her rows stay. Loaded by
// its address: an inline script would need its hash in the shared CSP header list.
(() => {
  const setUp = () => {
    document.querySelectorAll('.al:not([data-al-ready])').forEach((page) => {
      page.dataset.alReady = '1';
      const buttons = [...page.querySelectorAll('[data-al-hide]')];
      const set = (bare) => {
        page.classList.toggle('is-bare', bare);
        buttons.forEach((b) => {
          b.setAttribute('aria-pressed', String(bare));
          b.textContent = bare ? b.dataset.show : b.dataset.hide;
        });
      };
      buttons.forEach((b) => b.addEventListener('click', () => set(!page.classList.contains('is-bare'))));
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setUp);
  else setUp();
})();
