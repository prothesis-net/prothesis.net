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
  // The header (Albert, 2026-12-30: "maybe it should just be a simple menu, the hamburger menu"; "Build it"): one slim header on
  // every page, the Prothesis logo on the left and a menu on the right. It is the only header, so nothing ever drops over
  // another one. Names of places only, never a sign-up. The home page also shows the Dove's Path wordmark beside the menu,
  // since nothing else on its first screen names the app.
  var here = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
  var home = here === '/', light = !!document.querySelector('.hb, body.guide');   // light: the pages whose top is the morning sky
  // The current page's name is bold, and tapping it goes back to the top (Albert, 2026-12-10). On a page under it (an
  // article, or Dove's Path's privacy and terms) it stays bold and leads to its page.
  function item(href, label) {
    var on = here === href || here === href.replace(/\/$/, '');
    var guide = here.indexOf('/dovespath/guidepost/') === 0;
    var under = !on && (href === '/dovespath/guidepost/' ? guide : href === '/dovespath/' && here.indexOf('/dovespath') === 0 && !guide);
    return '<a class="dp-menu-link' + (on || under ? ' is-here' : '') + '" href="' + (on ? '#" aria-current="page" data-top' : href + '"') + '>' + label + '</a>';
  }
  function wordmark(tone) { return '<img src="/assets/img/app/doves-path-wordmark' + tone + '.svg" alt="Dove\u2019s Path" width="1849" height="243">'; }
  var bar = document.createElement('header');
  bar.className = 'dp-bar' + (light ? ' is-light' : '') + (document.querySelector('.band .logo, .ch-open .logo') ? ' has-mark' : '');   // has-mark: the page opens on its own large logo
  bar.innerHTML = '<a class="dp-bar-logo" href="/"><img src="/assets/img/logo-primary-light-tm.png" alt="Prothesis" width="2483" height="335"></a>' +
    '<div class="dp-bar-end">' + (home ? '<a class="dp-bar-door" href="/dovespath/">' + wordmark('-linen') + '</a>' : '') +
    '<button class="dp-menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="dp-menu"><span></span><span></span><span></span></button></div>' +
    '<nav class="dp-menu" id="dp-menu" aria-label="Site">' + item('/', 'The Story') + item('/dovespath/', wordmark(light ? '' : '-linen')) +
    item('/dovespath/guidepost/', 'Guidepost') + item('/about', 'About') + '</nav>';
  var place = '';
  if (window.scrollY <= 0) { place = 'top'; bar.classList.add('is-top'); }   // set before it is on the page, so it opens clear, with no fade
  document.body.insertBefore(bar, document.body.firstChild);
  var menuBtn = bar.querySelector('.dp-menu-btn'), openY = 0;
  function isOpen() { return bar.classList.contains('is-open'); }
  function setMenu(open) {
    if (open === isOpen()) return;
    bar.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); openY = window.scrollY;
  }
  menuBtn.addEventListener('click', function () { setMenu(!isOpen()); });
  document.addEventListener('click', function (e) { if (isOpen() && !e.target.closest('.dp-menu, .dp-menu-btn')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { setMenu(false); menuBtn.focus(); } });
  bar.addEventListener('focusout', function (e) { if (isOpen() && e.relatedTarget && !bar.contains(e.relatedTarget)) setMenu(false); });
  // Where it sits. top: part of the page, clear, and scrolls away with it. hidden: above the screen while reading down.
  // shown: held at the top of the screen after turning back up, until the reader goes down again (no timer). It becomes
  // "top" only when the page is at its very top, where the two are in the same place, so nothing jumps.
  function setPlace(p) { if (p === place) return; bar.classList.toggle('is-leaving', place === 'shown' && p === 'hidden'); place = p; bar.classList.toggle('is-top', p === 'top'); bar.classList.toggle('is-shown', p === 'shown'); }
  function placeBar(y, up) {
    var h = bar.offsetHeight;
    if (isOpen()) { if (Math.abs(y - openY) < 12) return; setMenu(false); }
    if (y <= 0) setPlace('top');
    else if (place === 'top') { if (y > h) setPlace('hidden'); }
    else if (place === 'shown') { if (!up && y > h) setPlace('hidden'); }
    else if (up > 24) setPlace('shown');
    else if (y <= h) setPlace('top');
  }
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
  function off() { b.classList.remove('is-on'); if (cue) cue.classList.remove('is-on'); credits.forEach(function (cr) { cr.classList.remove('is-lifted'); }); }
  function look() {
    raf = 0;
    var y = window.scrollY, d = y - lastY; lastY = y;
    if (d < 0) { up -= d; if (up > 24) {
      // The button and the cue come up together, and leave after 7.5 s; the cue only while the sign-up and pricing
      // part is still below the screen, since past that point it is right there.
      if (cue) cue.classList.toggle('is-on', part.getBoundingClientRect().top > window.innerHeight);
      b.classList.toggle('is-on', y > 40);
      // Neither ever covers the painter's credit (Albert, 2026-12-10): one that would sit over it stays away.
      liftCredits();
      clearTimeout(timer); timer = setTimeout(off, 7500); } }
    else if (d > 0) { up = 0; off(); }
    placeBar(y, up);
  }
  placeBar(window.scrollY, 0); if (!place) setPlace('hidden');
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(look); }, { passive: true });
  // A finger on the button or the cue keeps it from fading mid-tap; so does the pointer resting on it.
  [b, cue].forEach(function (el) { if (!el) return;
    el.addEventListener('touchstart', function () { clearTimeout(timer); timer = setTimeout(off, 7500); }, { passive: true });
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(off, 7500); });
  });
  var here_ = bar.querySelector('[data-top]');
  if (here_) here_.addEventListener('click', function (e) { e.preventDefault(); setMenu(false); goTop(); });
  b.addEventListener('click', function (e) { e.preventDefault(); goTop(); });
  function goTop() {
    if (typeof window.settleToTop === 'function' && window.settleToTop()) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }
})();
