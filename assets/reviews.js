// Patient reviews block shown near the bottom of the main pages.
// One list for the whole site: edit REVIEWS here and every page updates.
// Pages opt in with an empty <section data-reviews></section>.
(function () {
  var REVIEWS = [
      {
          "q": "„Recomand cu toată încrederea atât spitalul, cât și personalul, hotelul, traducătorii. Sunt operată de 3 luni și am slăbit 28 kg. Mulțumesc!”",
          "n": "Roxy Bonyta",
          "p": "Gastric Sleeve"
      },
      {
          "q": "„Totul a fost exact ca în contract! Deși am fost spitalizată mai multe zile, nu am plătit nimic suplimentar. Spitalul foarte curat, personalul receptiv, doctorul turc excepțional, suport în România post-operație!”",
          "n": "Larisa Anastasescu",
          "p": "Chirurgie"
      },
      {
          "q": "„Totul a fost exact ca în contractul semnat! Hotelul curat și frumos. Spitalul curat, asistenții și doctorii de nota 10. După 3 luni de la operație sunt foarte bine. Mulțumesc, Tratamente Turcia!”",
          "n": "Petruța Dumitrescu",
          "p": "Chirurgie"
      },
      {
          "q": "„Sunt mulțumită și de condițiile din spital, și de tratament, și de rezultate. Totul a fost așa cum am discutat înainte de a merge în Turcia — preț, condiții de cazare și tratament. Sunteți de apreciat!”",
          "n": "Claudia Nicoleta",
          "p": "Tratament"
      },
      {
          "q": "„De mic copil am avut probleme cu dantura. Am descoperit Tratamente Turcia și am fost impresionat de profesionalismul echipei, de prețurile accesibile și de garanțiile oferite. Intervenția a decurs perfect, iar rezultatul a depășit cu mult așteptările mele. Acum am o dantură perfectă, sănătoasă și estetică — zâmbesc cu încredere.”",
          "n": "Savas Demir",
          "p": "Stomatologie"
      },
      {
          "q": "„De ani de zile mă luptam cu probleme dentare grave. Experiența mea cu Tratamente Turcia a fost extraordinară — de la prima consultație am simțit profesionalismul și dedicarea echipei. Acum am o dantură complet nouă, sănătoasă și frumoasă.”",
          "n": "Nora",
          "p": "Stomatologie"
      }
  ];

  var mounts = document.querySelectorAll('[data-reviews]');
  if (!mounts.length) return;

  var css = document.createElement('style');
  css.textContent = [
    '.rv-sec{padding:64px 0;background:var(--cream,#FBF7F1)}',
    '.rv-wrap{max-width:1200px;margin:0 auto;padding:0 20px}',
    '.rv-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:26px}',
    '.rv-eyebrow{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--brand,#D42B2B)}',
    '.rv-title{font-family:var(--font-display,Newsreader,serif);font-weight:600;font-size:clamp(28px,3.6vw,40px);line-height:1.08;margin:8px 0 0}',
    '.rv-all{font-weight:800;color:var(--brand,#D42B2B);text-decoration:none;white-space:nowrap}',
    '.rv-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(280px,360px);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;-webkit-overflow-scrolling:touch}',
    '.rv-card{scroll-snap-align:start;background:#fff;border:1px solid rgba(33,30,26,.08);border-radius:20px;padding:22px;display:flex;flex-direction:column;gap:14px}',
    '.rv-stars{color:#F5A623;letter-spacing:2px;font-size:16px}',
    '.rv-q{margin:0;font-size:15px;line-height:1.6;color:var(--ink,#211E1A);flex:1}',
    '.rv-who{display:flex;align-items:center;gap:10px;font-size:14px}',
    '.rv-av{width:38px;height:38px;border-radius:50%;background:var(--brand-deep,#1D3557);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex:none}',
    '.rv-who small{display:block;color:var(--muted,#6B655C);font-size:12.5px}',
    '@media (max-width:640px){.rv-sec{padding:48px 0}.rv-row{grid-auto-columns:85%}}'
  ].join('');
  document.head.appendChild(css);

  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function initials(n) { return n.split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }

  var cards = REVIEWS.map(function (r) {
    return '<article class="rv-card"><div class="rv-stars" aria-label="5 stele">★★★★★</div>' +
      '<p class="rv-q">' + esc(r.q) + '</p>' +
      '<div class="rv-who"><span class="rv-av" aria-hidden="true">' + esc(initials(r.n)) + '</span>' +
      '<span><strong>' + esc(r.n) + '</strong><small>' + esc(r.p) + '</small></span></div></article>';
  }).join('');

  mounts.forEach(function (el) {
    el.classList.add('rv-sec');
    el.setAttribute('aria-label', 'Recenzii pacienți');
    el.innerHTML = '<div class="rv-wrap"><div class="rv-head"><div><div class="rv-eyebrow">Recenzii pe Google</div>' +
      '<h2 class="rv-title">Ce spun pacienții noștri</h2></div>' +
      '<a class="rv-all" href="testimoniale">Vezi toate testimonialele →</a></div>' +
      '<div class="rv-row">' + cards + '</div></div>';
  });
})();
