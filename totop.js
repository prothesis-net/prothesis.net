/* totop.js — "Back to the top" on every page, phones only (Albert, 2026-12-03: Chrome has no tap-the-top).
   Adds the glass button (bottom-right corner, an arrow up to a line; its look is in style.css), shows it while the
   reader scrolls back up past the first screen, and on tap goes to the top: by the page's own glide where scroll-settle.js runs, otherwise a
   smooth scroll (a jump under Reduce Motion). */
(function () {
  if (document.querySelector('.dp-totop')) return;
  var b = document.createElement('a');
  b.className = 'dp-totop'; b.href = '#'; b.setAttribute('aria-label', 'Back to the top');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14"/><path d="M12 20V9"/><path d="M7 13.5 12 8.5l5 5"/></svg>';
  document.body.appendChild(b);
  // It shows only while the reader is scrolling back up past the first screen, and goes away on scrolling down or after
  // a still moment, so it never sits over the words being read (Albert, 2026-12-03: it was covering text).
  var raf = 0, lastY = window.scrollY, up = 0, timer = 0;
  function off() { b.classList.remove('is-on'); }
  function look() {
    raf = 0;
    var y = window.scrollY, d = y - lastY; lastY = y;
    if (y <= window.innerHeight * 0.9) { up = 0; off(); return; }
    if (d < 0) { up -= d; if (up > 24) { b.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(off, 2500); } }
    else if (d > 0) { up = 0; off(); }
  }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(look); }, { passive: true });
  // A finger on the button keeps it from fading mid-tap.
  b.addEventListener('touchstart', function () { clearTimeout(timer); }, { passive: true });
  b.addEventListener('click', function (e) {
    e.preventDefault();
    if (typeof window.settleToTop === 'function' && window.settleToTop()) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  });
})();
