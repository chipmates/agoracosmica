// Plato's margin, set after layout: two page marks that fall on the same line stack, and a mark on a new speaker's
// first line moves beside the speaker's stroke. Only line boxes tell where a line breaks, so it runs on load, on
// resize and when the face arrives. Loaded by address (PlatoScript.astro), so no inline script needs a CSP hash.
(function () {
  function lay() {
    document.querySelectorAll('.pz-cp').forEach(function (cp) {
      var prev = -1e9;
      cp.querySelectorAll('.po-m').forEach(function (m) {
        m.classList.remove('po-m--down');
        if (Math.abs(m.getBoundingClientRect().top - prev) < 6) m.classList.add('po-m--down');
        prev = m.getBoundingClientRect().top;
      });
    });
    document.querySelectorAll('.po-turn').forEach(function (p) {
      var first = p.querySelector('.pz-text p');
      if (!first) return;
      var top = first.getBoundingClientRect().top;
      p.querySelectorAll('.po-m').forEach(function (m) {
        m.classList.toggle('po-m--beside', Math.abs(m.getBoundingClientRect().top - top) < 8);
      });
    });
  }
  function setUp() {
    if (!document.querySelector('.po-m')) return;
    lay();
    if (document.fonts) document.fonts.ready.then(lay);
  }
  window.addEventListener('load', setUp);
  window.addEventListener('resize', setUp);
  document.addEventListener('astro:page-load', setUp);
  setUp();
})();
