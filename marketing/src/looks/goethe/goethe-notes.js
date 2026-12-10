// The Erlkönig page's two controls: "hide our notes" leaves his verse alone, "as printed in 1789" puts that print's
// readings into the verse. Loaded by its address: an inline script would need its hash in the shared CSP header list.
(() => {
  const setUp = () => {
    document.querySelectorAll('[data-gp]:not([data-gp-ready])').forEach((page) => {
      page.dataset.gpReady = '1';
      page.querySelectorAll('[data-gp-toggle]').forEach((b) => b.addEventListener('click', () => {
        const bare = page.classList.toggle('gp--bare');
        b.setAttribute('aria-pressed', String(bare));
        b.textContent = bare ? b.dataset.show : b.dataset.hide;
      }));
      page.querySelectorAll('[data-gp-1789]').forEach((b) => b.addEventListener('click', () => {
        const then = page.classList.toggle('gp--1789');
        b.textContent = then ? b.dataset.off : b.dataset.on;
      }));
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setUp);
  else setUp();
})();
