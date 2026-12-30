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
  // The site bar (Albert, 2026-12-10): Prothesis, Dove's Path, Guidepost (2026-12-29: "this needs guidepost too"; it leads to the Guidepost index), About. It comes and goes with the button, on every
  // screen size; the page the reader is on is bold and not a link. Names of places only, never a sign-up.
  var here = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  // The current page's name is bold, and tapping it goes back to the top of the page (Albert, 2026-12-10). On a page
  // under it (Dove's Path's privacy and terms) it stays bold and leads to its page.
  function item(href, label) {
    var page = here.replace(/index\.html$/, '').replace(/\.html$/, '');
    var on = page === href || page === href.replace(/\/$/, '');
    if (!on && href === '/dovespath/guidepost/' && here.indexOf('/dovespath/guidepost/') === 0) return '<a class="dp-bar-link is-here" href="' + href + '">' + label + '</a>';   // on an article, Guidepost is bold and leads to the index
    var under = !on && href === '/dovespath/' && here.indexOf('/dovespath') === 0 && here.indexOf('/dovespath/guidepost') !== 0;   // a Guidepost page is its own place in the bar (Albert, 2026-12-29)
    if (on) return '<a class="dp-bar-link is-here" href="#" aria-current="page" data-top>' + label + '</a>';
    return '<a class="dp-bar-link' + (under ? ' is-here' : '') + '" href="' + href + '">' + label + '</a>';
  }
  var bar = document.createElement('nav');
  bar.className = 'dp-bar'; bar.setAttribute('aria-label', 'Site');
  bar.innerHTML = '<a class="dp-bar-logo" href="/"><img src="/assets/img/logo-primary-light-tm.png" alt="Prothesis" width="2483" height="335"></a>' +
    '<span class="dp-bar-links">' + item('/dovespath/', 'Dove\u2019s Path') + item('/dovespath/guidepost/', 'Guidepost') + item('/about', 'About') + '</span>';
  document.body.appendChild(bar);
  // The Beta cue (Albert, 2026-12-10): on a page with the sign-up, it comes up with the bar and the button while the
  // sign-up is still below the screen, and says where it is. A tap goes there. It never shows on the way down.
  var form = document.querySelector('form.join'), part = form && (form.closest('section.beta') || form), cue = null;
  if (form) {
    cue = document.createElement('a');
    cue.className = 'dp-cue'; cue.href = '#';
    cue.innerHTML = '<span aria-hidden="true">\u00bb</span>Join the ' + (here.indexOf('/dovespath') === 0 ? 'Beta' : 'beta') + '<span aria-hidden="true">\u00bb</span>';
    document.body.appendChild(cue);
    cue.addEventListener('click', function (e) {
      e.preventDefault(); off();
      var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      form.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    });
  }
  var credits = document.querySelectorAll('.art-credit, .dp-credit');
  // Yudi's name is never covered: a credit the cue or the button would sit on lifts above them while they show,
  // so all three keep the same 7.5 s (Albert, 2026-12-10; they used to hide instead, and the cue left early).
  function liftCredits() {
    var els = [cue, b].filter(function (el) { return el && el.classList.contains('is-on'); });
    credits.forEach(function (cr) {
      cr.classList.remove('is-lifted');
      var c = cr.getBoundingClientRect();
      var hit = c.width && els.some(function (el) { var r = el.getBoundingClientRect();
        return c.left < r.right + 12 && c.right > r.left - 12 && c.top < r.bottom + 12 && c.bottom > r.top - 12; });
      if (hit) cr.classList.add('is-lifted');
    });
  }
  var raf = 0, lastY = window.scrollY, up = 0, timer = 0;
  var root = document.documentElement, home = here === '/';
  function off() { root.classList.remove('dp-bar-top'); b.classList.remove('is-on'); bar.classList.remove('is-on'); if (cue) cue.classList.remove('is-on'); credits.forEach(function (cr) { cr.classList.remove('is-lifted'); }); }
  function look() {
    raf = 0;
    var y = window.scrollY, d = y - lastY; lastY = y;
    if (d < 0) { up -= d; if (up > 24) {
      // All three come up together (Albert, 2026-12-10, the simpler rule); the cue only while the sign-up and pricing
      // part is still below the screen, since past that point it is right there.
      if (cue) cue.classList.toggle('is-on', part.getBoundingClientRect().top > window.innerHeight);
      // From the second screen on, turning back up shows them, and the bar and the cue keep their full 7.5 s when the
      // page settles at the top (Albert, 2026-12-10); only the button leaves there, having nowhere to go. On the home
      // page the bar is not held over the top. While it is held there, the page's own big logo fades, since the bar
      // covers it and carries it (class dp-bar-top; the tagline stays).
      var nearTop = y < window.innerHeight * 0.6;
      b.classList.toggle('is-on', y > 40); bar.classList.toggle('is-on', y > 40 || !home);
      root.classList.toggle('dp-bar-top', !home && nearTop);
      // Neither ever covers the painter's credit (Albert, 2026-12-10): one that would sit over it stays away.
      liftCredits();
      clearTimeout(timer); timer = setTimeout(off, 7500); } }
    else if (d > 0) { up = 0; off(); }
  }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(look); }, { passive: true });
  // A finger on the button, the bar or the cue keeps it from fading mid-tap; so does the pointer resting on it.
  [b, bar, cue].forEach(function (el) { if (!el) return;
    el.addEventListener('touchstart', function () { clearTimeout(timer); timer = setTimeout(off, 7500); }, { passive: true });
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(off, 7500); });
  });
  var here_ = bar.querySelector('[data-top]');
  if (here_) here_.addEventListener('click', function (e) { e.preventDefault(); goTop(); });
  b.addEventListener('click', function (e) { e.preventDefault(); goTop(); });
  function goTop() {
    if (typeof window.settleToTop === 'function' && window.settleToTop()) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }
})();
