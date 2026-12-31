/* Language of the pages without their own translations: changelogs, blog hubs, articles, privacy, delete data.
   In <head>: <script src="/assets/lang.js" [data-nl="dutch.html"] [data-en="english.html"]></script>
   - Dutch browser (or NL chosen) on an English article with a Dutch version: goes there.
   - Page with a Dutch text list: <script>GS_LANG({"english html": "dutch html", ...})</script> at the end of <body>.
   A click on EN or NL is remembered in "gs-lang", the same key as the rest of the site. */
(function () {
  var me = document.currentScript, nl = me.dataset.nl, en = me.dataset.en, root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('gs-lang'); } catch (e) {}
  var want = saved === 'nl' || saved === 'en' ? saved : (/^nl\b/i.test(navigator.language || '') ? 'nl' : 'en');
  function remember(l) { try { localStorage.setItem('gs-lang', l); } catch (e) {} }

  if (nl && want === 'nl') { location.replace(nl + location.search + location.hash); return; }

  function buttons() { return document.querySelectorAll('.lang-btn[data-lang]'); }
  // EN | NL in the menu bar of pages that have no switch yet
  function addSwitch(now, click) {
    if (buttons().length) return;
    var s = document.createElement('style');
    s.textContent = '.gs-lang{display:inline-flex;gap:2px;margin-left:auto;margin-right:14px;padding:3px;border-radius:10px;border:1px solid rgba(127,127,127,.3)}' +
      '.gs-lang .lang-btn{background:none;border:0;color:inherit;opacity:.6;font:700 .78rem Inter,system-ui,sans-serif;padding:5px 10px;min-height:32px;border-radius:7px;cursor:pointer}' +
      '.gs-lang .lang-btn.active{background:rgba(127,127,127,.25);opacity:1}';
    document.head.appendChild(s);
    var d = document.createElement('div');
    d.className = 'gs-lang';
    ['en', 'nl'].forEach(function (l) {
      var b = document.createElement('button');
      b.className = 'lang-btn' + (l === now ? ' active' : '');
      b.dataset.lang = l;
      b.textContent = l.toUpperCase();
      d.appendChild(b);
    });
    var back = document.querySelector('.nav-back');
    if (back) back.parentNode.insertBefore(d, back);
    else { var h = document.querySelector('main') || document.querySelector('.card') || document.body; d.style.cssText = 'margin:0 14px 16px 0'; h.insertBefore(d, h.firstChild); }
  }
  function listen(go) {
    buttons().forEach(function (b) { b.addEventListener('click', function () { remember(b.dataset.lang); go(b.dataset.lang); }); });
  }

  if (nl || en) document.addEventListener('DOMContentLoaded', function () {
    var now = /^nl/i.test(root.lang) ? 'nl' : 'en';
    addSwitch(now);
    listen(function (l) { if (l !== now) location.href = l === 'nl' ? nl : en; });
  });

  window.GS_LANG = function (T) {
    var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); }, list = [], title = document.title;
    document.querySelectorAll('body *').forEach(function (e) {
      if (e.closest('.xp,script,style')) return;
      if (e.placeholder && T[e.placeholder]) list.push([e, e.placeholder, T[e.placeholder], 1]);
      var t = T[norm(e.innerHTML)];
      if (t) list.push([e, e.innerHTML, t]);
      else Array.prototype.forEach.call(e.childNodes, function (n) {   // text next to an icon or a link
        var k = n.nodeType === 3 && norm(n.nodeValue);
        if (k && e.childNodes.length > 1 && T[k]) list.push([n, n.nodeValue, n.nodeValue.replace(n.nodeValue.trim(), T[k]), 2]);
      });
    });
    // own language first in the article lists
    var cards = Array.prototype.slice.call(document.querySelectorAll('.article-card[data-lang],.hub-card'));
    function show(l) {
      root.lang = l;
      document.title = l === 'nl' && T[title] || title;
      list.forEach(function (x) { x[0][['innerHTML', 'placeholder', 'nodeValue'][x[3] || 0]] = x[l === 'nl' ? 2 : 1]; });
      cards.forEach(function (c) { c.style.order = (c.dataset.lang || c.lang || 'en') === l ? 0 : 1; });
      buttons().forEach(function (b) { b.classList.toggle('active', b.dataset.lang === l); });
    }
    addSwitch(want);
    show(want);
    listen(show);
  };
})();
