/* Blog search in the page header (blog, series pages and articles).
   Index: assets/blog-index.json = [{t: title, u: url, s: section, c: category, i: thumbnail, w: keywords}] */
(function () {
  var forms = document.querySelectorAll('[data-blog-search]');
  if (!forms.length) return;

  var index = null, loading = null;
  function fold(t) { return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function load() {
    if (index) return Promise.resolve(index);
    if (!loading) {
      loading = fetch('assets/blog-index.json?v=3').then(function (r) { return r.json(); }).then(function (list) {
        list.forEach(function (a) { a.ft = fold(a.t); a.fx = fold([a.c, a.s, a.w].join(' ')); });
        index = list;
        return list;
      }).catch(function () { loading = null; return []; });
    }
    return loading;
  }
  function search(q) {
    var words = fold(q).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1; });
    if (!words.length) return [];
    var hits = [];
    index.forEach(function (a) {
      var score = 0;
      for (var k = 0; k < words.length; k++) {
        var w = words[k];
        if (a.ft.indexOf(w) !== -1) score += 3;
        else if (a.fx.indexOf(w) !== -1) score += 1;
        else return;
      }
      hits.push({ a: a, score: score });
    });
    hits.sort(function (x, y) { return y.score - x.score; });
    return hits.slice(0, 8).map(function (h) { return h.a; });
  }

  Array.prototype.forEach.call(forms, function (form) {
    var input = form.querySelector('input'), panel = form.querySelector('.mx-hsearch-panel'), hits = [], sel = -1;

    function close() { panel.hidden = true; sel = -1; }
    function render() {
      panel.innerHTML = '';
      if (!input.value.trim()) { close(); return; }
      hits = search(input.value);
      sel = -1;
      if (!hits.length) {
        var p = document.createElement('p');
        p.innerHTML = 'Nu am găsit un articol pentru această întrebare. <a href="#formular">Întreabă-ne direct</a> și îți răspunde echipa medicală.';
        panel.appendChild(p);
      }
      hits.forEach(function (a) {
        var link = document.createElement('a'), img = document.createElement('img'), box = document.createElement('span'),
            sm = document.createElement('small'), b = document.createElement('b');
        link.href = a.u; img.src = a.i; img.alt = ''; img.loading = 'lazy';
        sm.textContent = a.s; b.textContent = a.t;
        box.appendChild(sm); box.appendChild(b); link.appendChild(img); link.appendChild(box);
        panel.appendChild(link);
      });
      panel.hidden = false;
    }
    function mark() {
      var links = panel.querySelectorAll(':scope > a');
      Array.prototype.forEach.call(links, function (l, i) { l.classList.toggle('on', i === sel); });
      if (links[sel]) links[sel].scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('focus', load);
    input.addEventListener('input', function () { load().then(render); });
    input.addEventListener('keydown', function (e) {
      if (panel.hidden) return;
      if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, hits.length - 1); mark(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); mark(); e.preventDefault(); }
      else if (e.key === 'Escape') { close(); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      load().then(function () {
        render();
        var target = hits[sel >= 0 ? sel : 0];
        if (target && (sel >= 0 || hits.length === 1)) location.href = target.u;
        else input.focus();
      });
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) close(); });

    var q = new URLSearchParams(location.search).get('q');
    if (q && !input.value) { input.value = q; load().then(render); }
  });
})();
