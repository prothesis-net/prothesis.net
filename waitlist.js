/* waitlist.js — sends the ask chapter's form to the waitlist Worker and answers in place. Without JavaScript the form
   posts by itself and the Worker answers with its own page. Words marked DRAFT are for Albert to approve. */
(function () {
  var form = document.querySelector('form.join');
  if (!form || !window.fetch) return;
  var t0 = Date.now(), msg = document.querySelector('.join-msg'), button = form.querySelector('button');
  var SAY = {   // DRAFT
    email: 'That doesn’t look like an email address. Please check it.',
    phone: 'Please choose iPhone or Android.',
    country: 'Please choose your country.',
    name: 'Please type your first name, in letters only.',
    busy: 'Too many tries just now. Please wait a few minutes and try again.',
    other: 'Something went wrong. Please try again, or write to contact@prothesis.net.',
    thanks: 'Thank you. You’re on the list. We’ll write when a place opens in the beta of our first app.',
    thanksAbroad: 'Thank you. You’re on the list. The beta opens in the United States first; we’ll write when it opens where you are.',
    thanksAndroid: 'Thank you. You’re on the list. We’ll write when our first app comes to Android.',
  };
  // How this person reached the page, as one word for a running total: google, bing, search (another search engine),
  // site (another website), link (the address carried a from= or utm_source= tag) or unknown. The tag itself, the other
  // site's name, the address and any search words are never sent, and nothing is stored on this device. A browser that
  // asks not to be counted sends "unknown", as in watch.js.
  var came = (function () {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return 'unknown';
    try {
      var q = new URLSearchParams(location.search);
      if (q.get('from') || q.get('utm_source')) return 'link';
      if (!document.referrer) return 'unknown';
      var r = new URL(document.referrer);
      if (r.host === location.host) return 'unknown';                 // came from another page of this site: the first page is not known here
      var host = r.hostname.toLowerCase().replace(/^www\./, '');
      if (/^google\.[a-z.]{2,6}$|^com\.google\.android\.googlequicksearchbox$/.test(host)) return 'google';
      if (/^(cn\.)?bing\.com$/.test(host)) return 'bing';
      if (/^duckduckgo\.com$|(^|\.)search\.yahoo\.com$|^ecosia\.org$|^search\.brave\.com$|^yandex\.[a-z.]{2,6}$|^baidu\.com$|^startpage\.com$|^kagi\.com$/.test(host)) return 'search';
      return 'site';
    } catch (_) { return 'unknown'; }
  })();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = { email: form.email.value, first_name: form.first_name ? form.first_name.value : '', phone: form.phone.value, country: form.country.value, website: form.website.value, t: Date.now() - t0, source: came };
    msg.textContent = ''; msg.classList.remove('is-error'); button.disabled = true;
    fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (r) {
        if (r.ok) {
          var done = document.createElement('p');
          done.className = 'join-done'; done.setAttribute('role', 'status'); done.tabIndex = -1; done.textContent = data.phone === 'android' ? SAY.thanksAndroid : data.country !== 'US' ? SAY.thanksAbroad : SAY.thanks;
          form.replaceWith(done); msg.remove(); done.focus();
          return;
        }
        throw new Error(r.error || 'other');
      })
      .catch(function (err) {
        button.disabled = false; msg.classList.add('is-error');
        msg.textContent = SAY[err.message] || SAY.other;
        if (err.message === 'email') form.email.focus();
        if (err.message === 'phone') form.querySelector('input[name=phone]').focus();
        if (err.message === 'country') form.country.focus();
        if (err.message === 'name' && form.first_name) form.first_name.focus();
      });
  });
})();
