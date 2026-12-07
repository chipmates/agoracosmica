// The story door on the Leonardo pages is shared markup: its buttons and links
// get the page's counting label here (data-leo-stories on the wrapper), so
// agc-public.js counts them like the site's other doors. Idempotent, so a
// soft page change may run it again.
(function () {
  'use strict';
  function mark() {
    var boxes = document.querySelectorAll('[data-leo-stories]');
    for (var i = 0; i < boxes.length; i++) {
      var label = boxes[i].getAttribute('data-leo-stories') || '';
      var doors = boxes[i].querySelectorAll('[data-story-play], [data-story-read], a[href]');
      for (var k = 0; k < doors.length; k++) {
        doors[k].setAttribute('data-agc-cta', 'start-exploring');
        doors[k].setAttribute('data-agc-door', label);
      }
    }
  }
  mark();
  if (!window.__leoDoors) {
    window.__leoDoors = true;
    document.addEventListener('astro:page-load', mark);
  }
})();
