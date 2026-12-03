/* totop.js — "Back to the top" on every page, phones only (Albert, 2026-12-03: Chrome has no tap-the-top).
   Adds the glass button (bottom-right corner, an arrow up to a line; its look is in style.css), shows it once the
   first screen is passed, and on tap goes to the top: by the page's own glide where scroll-settle.js runs, otherwise a
   smooth scroll (a jump under Reduce Motion). */
(function () {
  if (document.querySelector('.dp-totop')) return;
  var b = document.createElement('a');
  b.className = 'dp-totop'; b.href = '#'; b.setAttribute('aria-label', 'Back to the top');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14"/><path d="M12 20V9"/><path d="M7 13.5 12 8.5l5 5"/></svg>';
  document.body.appendChild(b);
  var raf = 0;
  function show() { raf = 0; b.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.9); }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(show); }, { passive: true });
  show();
  b.addEventListener('click', function (e) {
    e.preventDefault();
    if (typeof window.settleToTop === 'function' && window.settleToTop()) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  });
})();
