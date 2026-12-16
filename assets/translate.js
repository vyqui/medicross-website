/* Medicross — language switcher (RO / EN / TR / ES).
 *
 * The site is written in Romanian; the other languages are machine-translated
 * in the visitor's browser by Google Translate. Google's script is only loaded
 * once a visitor picks another language, so Romanian visitors load nothing extra.
 * The choice is remembered (googtrans cookie) across pages, and a link can
 * preselect a language with ?lang=en|tr|es|ro (useful for ads abroad).
 */
(function () {
  'use strict';

  var LANGS = [
    { code: 'ro', label: 'Română', flag: '<svg viewBox="0 0 3 2"><path fill="#002B7F" d="M0 0h1v2H0z"/><path fill="#FCD116" d="M1 0h1v2H1z"/><path fill="#CE1126" d="M2 0h1v2H2z"/></svg>' },
    { code: 'en', label: 'English', flag: '<svg viewBox="0 0 60 30"><clipPath id="mxuk"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><path fill="#012169" d="M0 0v30h60V0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30m0-30L0 30"/><path stroke="#C8102E" stroke-width="4" d="M0 0l60 30m0-30L0 30" clip-path="url(#mxuk)"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>' },
    { code: 'tr', label: 'Türkçe', flag: '<svg viewBox="0 0 30 20"><path fill="#E30A17" d="M0 0h30v20H0z"/><circle cx="11.25" cy="10" r="5" fill="#fff"/><circle cx="12.5" cy="10" r="4" fill="#E30A17"/><path fill="#fff" d="M14.8 10l4.5-1.46-2.78 3.83V7.63l2.78 3.83z"/></svg>' },
    { code: 'es', label: 'Español', flag: '<svg viewBox="0 0 3 2"><path fill="#AA151B" d="M0 0h3v2H0z"/><path fill="#F1BF00" d="M0 .5h3v1H0z"/></svg>' }
  ];
  var CODES = LANGS.map(function (l) { return l.code; });

  /* ---------- current language (googtrans cookie: "/ro/en") ---------- */
  function readLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/ro\/([a-z-]+)/);
    return m && CODES.indexOf(m[1]) > 0 ? m[1] : 'ro';
  }
  function hostDomains() {
    var h = location.hostname, parts = h.split('.'), out = [''];
    if (parts.length > 1 && !/^\d+$/.test(parts[parts.length - 1])) out.push(h, '.' + parts.slice(-2).join('.'));
    return out;
  }
  function writeLang(code) {
    hostDomains().forEach(function (d) {
      var dom = d ? '; domain=' + d : '';
      if (code === 'ro') document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + dom;
      else document.cookie = 'googtrans=/ro/' + code + '; path=/; max-age=31536000' + dom;
    });
  }
  function setLang(code) {
    if (code === readLang()) return;
    writeLang(code);
    var url = new URL(location.href);
    url.searchParams.delete('lang');
    location.replace(url.toString());
  }

  var param = new URLSearchParams(location.search).get('lang');
  if (param && CODES.indexOf(param) !== -1 && param !== readLang()) { setLang(param); return; }
  var current = readLang();

  /* ---------- styles ---------- */
  var css = [
    '.mx-lang{position:relative;flex:none;font-family:inherit}',
    '.mx-lang-btn{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 12px;border:1px solid rgba(33,30,26,.16);border-radius:999px;background:#fff;color:#211E1A;font:inherit;font-size:13.5px;font-weight:800;letter-spacing:.04em;cursor:pointer}',
    '.mx-lang-btn:hover{border-color:#D42B2B}',
    '.mx-lang svg.f{width:20px;height:14px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.08);flex:none}',
    '.mx-lang-btn .chev{width:10px;height:10px;opacity:.6}',
    '.mx-lang-menu{position:absolute;right:0;top:calc(100% + 8px);min-width:170px;margin:0;padding:6px;list-style:none;background:#fff;border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.18);z-index:1000}',
    '.mx-lang-menu[hidden]{display:none}',
    '.mx-lang-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border:0;border-radius:9px;background:none;color:#211E1A;font:inherit;font-size:14.5px;font-weight:600;text-align:left;cursor:pointer}',
    '.mx-lang-menu button:hover,.mx-lang-menu button[aria-current="true"]{background:#F6F1EA}',
    '.mx-lang-menu button[aria-current="true"]{font-weight:800}',
    '.mx-lang-note{margin:6px 8px 4px;font-size:11.5px;line-height:1.45;color:#7a7268}',
    '.mx-lang-float{position:fixed;top:12px;right:12px;z-index:1000}',
    /* phones: flag only, and the header logo gives up the room the switcher takes (see header.css) */
    '@media (max-width:620px){.mx-lang-btn{width:38px;height:38px;padding:0;justify-content:center}.mx-lang-btn span,.mx-lang-btn .chev{display:none}.mx-lang svg.f{width:22px;height:15px}',
    '.mh-right .mx-lang{margin-right:-2px}.mh-logo img{height:clamp(16px,(100vw - 286px) / 3.714,38px)!important}}',
    '@media (max-width:400px){.mh-logo img{height:clamp(14px,(100vw - 270px) / 3.714,38px)!important}}',
    /* hide Google's own toolbar, tooltips and highlight */
    'iframe.skiptranslate,.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-yAWNEb-L7lbkb{display:none!important}',
    'body{top:0!important}',
    '.goog-text-highlight,font[style*="background-color"]{background:none!important;box-shadow:none!important}',
    '#google_translate_element{display:none}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- switcher ---------- */
  function flag(l) { return l.flag.replace('<svg ', '<svg class="f" aria-hidden="true" '); }
  var cur = LANGS[CODES.indexOf(current)];
  var wrap = document.createElement('div');
  wrap.className = 'mx-lang notranslate';
  wrap.setAttribute('translate', 'no');
  wrap.innerHTML =
    '<button type="button" class="mx-lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Limba site-ului / Language">' +
      flag(cur) + '<span>' + cur.code.toUpperCase() + '</span>' +
      '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>' +
    '</button>' +
    '<ul class="mx-lang-menu" hidden>' +
      LANGS.map(function (l) {
        return '<li><button type="button" data-lang="' + l.code + '"' + (l.code === current ? ' aria-current="true"' : '') + '>' + flag(l) + l.label + '</button></li>';
      }).join('') +
      (current !== 'ro' ? '<li class="mx-lang-note">Automatic translation. The original Romanian text prevails.</li>' : '') +
    '</ul>';

  var btn = wrap.querySelector('.mx-lang-btn'), menu = wrap.querySelector('.mx-lang-menu');
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    btn.setAttribute('aria-expanded', String(!menu.hidden));
  });
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });
  document.addEventListener('click', function () { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu.hidden = true; });

  var slot = document.querySelector('.mh-right');
  if (slot) slot.insertBefore(wrap, slot.firstChild);
  else {
    var bar = document.querySelector('.rn-topbar, .lp-topbar, .op-topbar, header');
    if (bar && getComputedStyle(bar).position === 'static') bar.style.position = 'relative';
    if (bar && (getComputedStyle(bar).zIndex === 'auto')) bar.style.zIndex = '60';
    if (bar) { wrap.style.cssText = 'position:absolute;right:14px;top:50%;transform:translateY(-50%)'; bar.appendChild(wrap); }
    else { wrap.classList.add('mx-lang-float'); document.body.appendChild(wrap); }
  }

  /* ---------- Google Translate (only when a foreign language is active) ---------- */
  if (current === 'ro') return;
  var holder = document.createElement('div');
  holder.id = 'google_translate_element';
  document.body.appendChild(holder);
  window.mxGoogleTranslateInit = function () {
    /* global google */
    new google.translate.TranslateElement({ pageLanguage: 'ro', includedLanguages: 'en,tr,es', autoDisplay: false }, 'google_translate_element');
  };
  var s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=mxGoogleTranslateInit';
  s.async = true;
  document.body.appendChild(s);
})();
