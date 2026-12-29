/* watch.js — tells Prothesis which parts of a page are read, without knowing who is reading (see /privacy).
   No cookie, and nothing is stored on this device: every value below lives in memory and is gone when the page closes.
   Sent once as the page is left: the page, how many seconds each section was on screen, the section the visit ended
   on, a link followed, and that the sign-up form was started. Never anything typed. Where the visitor came from, and
   that the form was sent, are counted by day only and are not kept with the visit. */
(function () {
  if (!navigator.sendBeacon || !document.querySelector) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;   // a browser that asks not to be counted is not counted
  var me = document.currentScript;
  var TO = (me && me.getAttribute('data-to')) || 'https://prothesis-waitlist.prothesis.workers.dev/watch';
  var pv = Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 6);
  var TICK = 500;

  // The parts of the page, top to bottom: the header band, each <section> (or the page's <main> where there are none), the footer.
  var parts = [], seen = {};
  function add(el, name) {
    name = (name || 'part').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'part';
    while (seen[name]) name = name.slice(0, 22) + '-' + (parts.length + 1);
    seen[name] = 1; parts.push({ el: el, name: name, ms: 0 });
  }
  function nameOf(el) {
    var own = el.getAttribute('data-watch'); if (own) return own;
    var c = (el.className || '').split(/\s+/), pick = '';
    for (var i = 0; i < c.length; i++) if (/^(ch|dp)-/.test(c[i])) pick = c[i];
    return pick || c[0] || el.id;
  }
  var els = document.querySelectorAll('header.band, section, body > footer');
  if (!document.querySelector('section')) els = document.querySelectorAll('header.band, main, body > footer');
  for (var i = 0; i < els.length; i++) {
    var tag = els[i].tagName.toLowerCase();
    add(els[i], tag === 'header' ? 'top' : tag === 'footer' ? 'footer' : tag === 'main' ? 'page' : nameOf(els[i]));
  }
  if (!parts.length) return;

  // Twice a second, while the page is showing: which part sits across the middle of the screen?
  var last = parts[0].name;
  function tick() {
    if (document.visibilityState !== 'visible') return;
    var mid = window.innerHeight / 2, at = parts[0];
    for (var i = 0; i < parts.length; i++) if (parts[i].el.getBoundingClientRect().top <= mid) at = parts[i];   // the last part whose top has passed the middle of the screen
    at.ms += TICK; last = at.name;
    var f = form.el;
    if (f || form.start) {
      if (document.querySelector('.join-done')) form.sent = 1;
      if (document.querySelector('.join-msg.is-error')) form.error = 1;
    }
  }
  setInterval(tick, TICK);

  // The sign-up form: that it was started, the last field touched, whether it was sent. Never a value.
  var form = { el: document.querySelector('form.join'), start: 0, field: '', error: 0, submit: 0, sent: 0 };
  if (form.el) {
    form.el.addEventListener('focusin', function (e) {
      var n = e.target && e.target.name;
      if (n === 'email' || n === 'phone' || n === 'country') { form.start = 1; form.field = n; }
    });
    form.el.addEventListener('change', function (e) {
      var n = e.target && e.target.name;
      if (n === 'email' || n === 'phone' || n === 'country') { form.start = 1; form.field = n; }
    });
    form.el.addEventListener('submit', function () { form.start = 1; form.submit = 1; }, true);
  }

  // A link followed out of the page: this site's path, or only the name of another site.
  var link = '';
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    try {
      var u = new URL(a.href, location.href);
      if (u.protocol === 'mailto:') link = 'mailto';
      else link = u.host === location.host ? (u.pathname === location.pathname ? '' : u.pathname) : u.hostname;
    } catch (_) {}
    if (link) send();   // report at the tap as well: Safari on iPhone can drop the report sent as the page is left. The later report, if it arrives, replaces this one.
  }, true);

  // Where the visitor came from: this site (so the Worker knows it is the same visit) or another site's name. No address, no search words.
  var from = '';
  try { if (document.referrer) { var r = new URL(document.referrer); from = r.host === location.host ? '' : r.hostname; } } catch (_) {}

  var told = { submit: 0, sent: 0 };
  function send() {
    var s = [], total = 0;
    for (var i = 0; i < parts.length; i++) { var n = Math.round(parts[i].ms / 1000); s.push([parts[i].name, n]); total += n; }
    if (total < 1) return;
    var body = { v: 2, pv: pv, p: location.pathname, s: s, l: last, w: window.innerWidth < 768 ? 'phone' : 'computer', r: from };
    if (link) body.k = link.slice(0, 60);
    // That the form's button was pressed, and that it was sent, are each said once, for the day's count only: they are
    // not kept with this visit.
    var sub = 0, snt = 0;
    if (form.start) {
      body.f = { start: 1, field: form.field, error: form.error };
      if (form.submit && !told.submit) { body.f.submit = 1; sub = 1; }
      if ((form.sent || document.querySelector('.join-done')) && !told.sent) { body.f.sent = 1; snt = 1; }
    }
    if (navigator.sendBeacon(TO, new Blob([JSON.stringify(body)], { type: 'text/plain' }))) { if (sub) told.submit = 1; if (snt) told.sent = 1; }
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send(); });
  window.addEventListener('pagehide', send);
})();
