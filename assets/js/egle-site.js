// A few additions to the Just the Docs theme for the Egle website.
// The pages are the same Markdown files GitHub shows in the repo, so some
// things GitHub does by itself are done here instead:
//   1. "> [!TIP]" and the other GitHub alerts become coloured boxes.
//   2. The sidebar lists the sections of the page you are reading and marks
//      the one on screen.
//   3. Screenshots open full size when you click them.
//   4. A link to a heading that starts with an emoji still finds the heading
//      (GitHub keeps an invisible character in those anchors).
(function () {
  'use strict';

  var ALERTS = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };
  var IMAGE = /\.(png|jpe?g|gif|webp)$/i;
  var find = function (list, test) { return Array.prototype.filter.call(list, test)[0]; };

  function content() {
    return document.querySelector('#main-content main') || document.querySelector('#main-content');
  }

  // 1. Alerts. The Markdown "> [!TIP]" arrives as a blockquote whose first
  // paragraph starts with the marker.
  function alerts(root) {
    root.querySelectorAll('blockquote').forEach(function (bq) {
      var p = bq.firstElementChild;
      if (!p || p.tagName !== 'P') return;
      var m = p.innerHTML.match(/^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(<br\s*\/?>)?\s*/i);
      if (!m) return;
      var kind = m[1].toUpperCase();
      p.innerHTML = p.innerHTML.slice(m[0].length);
      if (!p.textContent.trim() && !p.querySelector('img')) p.parentNode.removeChild(p);
      var title = document.createElement('p');
      title.className = 'egle-alert-title';
      title.textContent = ALERTS[kind];
      bq.insertBefore(title, bq.firstChild);
      bq.classList.add('egle-alert', 'egle-alert-' + kind.toLowerCase());
    });
  }

  // 2. The sections of this page, under its link in the sidebar.
  function samePage(href) {
    var a = document.createElement('a');
    a.href = href;
    var clean = function (p) { return p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, ''); };
    return clean(a.pathname) === clean(location.pathname);
  }

  function sections(root) {
    var heads = root.querySelectorAll('h2[id]');
    if (heads.length < 3) return;
    var link = find(document.querySelectorAll('#site-nav a.nav-list-link'), function (a) { return samePage(a.href); });
    if (!link) return;

    var list = document.createElement('ul');
    list.className = 'egle-toc';
    list.setAttribute('aria-label', 'On this page');
    var items = Array.prototype.map.call(heads, function (h) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      a.addEventListener('click', closeMobileMenu);
      li.appendChild(a);
      list.appendChild(li);
      return { h: h, a: a };
    });
    link.parentNode.insertBefore(list, link.nextSibling);

    var current = null;
    function spy() {
      var pick = items[0];
      for (var i = 0; i < items.length; i++) {
        if (items[i].h.getBoundingClientRect().top <= 96) pick = items[i];
        else break;
      }
      if (pick === current) return;
      if (current) { current.a.classList.remove('is-current'); current.a.removeAttribute('aria-current'); }
      pick.a.classList.add('is-current');
      pick.a.setAttribute('aria-current', 'location');
      current = pick;
      keepVisible(pick.a);
    }
    var waiting = false;
    window.addEventListener('scroll', function () {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () { waiting = false; spy(); });
    }, { passive: true });
    spy();
  }

  // The sidebar scrolls on its own: keep the current section in view there,
  // without moving the page.
  function keepVisible(a) {
    var nav = document.getElementById('site-nav');
    if (!nav || nav.scrollHeight <= nav.clientHeight) return;
    var r = a.getBoundingClientRect();
    var n = nav.getBoundingClientRect();
    if (r.top < n.top + 40 || r.bottom > n.bottom - 40) nav.scrollTop += r.top - n.top - n.height / 2;
  }

  function closeMobileMenu() {
    var bar = document.querySelector('.side-bar.nav-open');
    var button = document.getElementById('menu-button');
    if (bar && button) button.click();
  }

  // 3. Click a screenshot to see it full size. Small player screenshots are
  // scaled up in whole steps, so the pixels stay sharp.
  function zoom(root) {
    var box = null;
    function close() {
      if (!box) return;
      box.parentNode.removeChild(box);
      box = null;
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    function target(img) {
      if (/shields\.io/.test(img.src)) return null;
      var link = img.closest('a');
      if (!link) return img.src;
      return IMAGE.test(link.pathname) ? link.href : null;
    }
    root.querySelectorAll('img').forEach(function (img) {
      if (target(img)) img.classList.add('egle-zoomable');
    });
    root.addEventListener('click', function (e) {
      var img = e.target.closest && e.target.closest('img');
      if (!img || !root.contains(img)) return;
      var src = target(img);
      if (!src) return;
      e.preventDefault();
      box = document.createElement('div');
      box.className = 'egle-zoom';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-label', img.alt || 'Image');
      var big = document.createElement('img');
      big.alt = img.alt;
      big.onload = function () {
        var w = big.naturalWidth, h = big.naturalHeight;
        var fit = Math.min(window.innerWidth * 0.95 / w, window.innerHeight * 0.9 / h);
        if (w < 700 && fit >= 2) {
          big.style.width = (w * Math.floor(fit)) + 'px';
          big.classList.add('egle-pixels');
        }
      };
      big.src = src;
      box.appendChild(big);
      box.addEventListener('click', close);
      document.body.appendChild(box);
      document.addEventListener('keydown', onKey);
    });
  }

  // 4. Anchors: compare letters and digits only, so "#-download" finds the
  // heading "⬇️ Download" whatever the invisible characters around it.
  function letters(s) {
    try { s = decodeURIComponent(s); } catch (e) { /* keep it as it is */ }
    return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  }

  function findAnchor() {
    var hash = location.hash.slice(1);
    if (!hash) return;
    var raw = hash;
    try { raw = decodeURIComponent(hash); } catch (e) { /* keep it as it is */ }
    if (document.getElementById(raw)) return;
    var root = content();
    var want = letters(raw);
    if (!root || !want) return;
    var h = find(root.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]'), function (el) {
      return letters(el.id) === want;
    });
    if (h) h.scrollIntoView();
  }

  function init() {
    var root = content();
    if (!root) return;
    alerts(root);
    sections(root);
    zoom(root);
    findAnchor();
    window.addEventListener('hashchange', findAnchor);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
