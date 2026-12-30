// «سجل توثيق ١٤٤٨هـ» (2026-12-30، طلب المستخدمة: «أعجبتني حركتهم في سجل توثيق الشواهد، أريد صفحة لابتسام»)
// صفحة بطاقات على شكل مجلدات ملوّنة: ١١ عنصرًا من عناصر تقييم الأداء الوظيفي + السيرة الذاتية.
// الضغط على البطاقة يفتح نافذة العنصر نفسها في «نموذج ج» (PR.open من site/pr.js: سلالم التقدير والشواهد والرفع والباركود).
// زر «باركود لكل بند» يُظهر باركود العنصر على كل بطاقة (t.pq.E<k> من tools/pf_qr.js)، و«طباعة» تطبع الصفحة بالباركود.
// يعتمد على: window.PR (pr.js)، D، esc، drawQr من index.html. لابتسام الشهري فقط (phOn في index.html).
(function () {
  'use strict';
  const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const QR_BASE = 'https://learnixto-coder.github.io/wakeela-platform/q/#';
  // ألوان البطاقات: [الخلفية، لسان المجلد، الأيقونة]
  const COL = { pink: ['#fde4e9', '#ec8fa2', '#d4566f'], green: ['#e0f2e6', '#7dbb94', '#3f8f5f'], purple: ['#ede5fb', '#a68ad9', '#7a57c9'],
    yellow: ['#fff3d1', '#ecc05a', '#b98510'], blue: ['#e1effc', '#79abe2', '#3b7cc8'], orange: ['#ffe7d8', '#f2a06c', '#d1652a'] };
  const ORDER = ['pink', 'green', 'purple', 'yellow', 'blue', 'orange', 'purple', 'green', 'pink', 'blue', 'orange', 'yellow'];
  const IC = [
    '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 12l2 2 4-4M9 17h6"/>',
    '<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="10" r="2.3"/><circle cx="18.5" cy="10" r="2.3"/><path d="M6.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5M1.8 18c0-2.3 1.6-4 3.8-4M22.2 18c0-2.3-1.6-4-3.8-4"/>',
    '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M12 17.5s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.9-3 3.7-3 3.7z"/>',
    '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    '<path d="M4 20h16"/><rect x="5" y="13" width="3" height="5"/><rect x="10.5" y="10" width="3" height="8"/><rect x="16" y="6" width="3" height="12"/><path d="m5 9 5-4 4 2 5-4"/>',
    '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17h2M11 17h2"/>',
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/><path d="m10.5 7.5 4 2.5-4 2.5z"/>',
    '<path d="M7 20h10M12 20v-7"/><path d="M12 13c0-3.5 2.5-6 6.5-6 0 3.6-2.6 6-6.5 6zM12 11c0-2.8-2-4.8-5.3-4.8 0 2.9 2.1 4.8 5.3 4.8z"/>',
    '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 21l4-1 4 1M7 9h6M7 12h9"/>',
    '<path d="M4 20V4M4 20h16"/><path d="M7 16l3-4 3 2 3-5"/><circle cx="16.5" cy="8.5" r="3.5"/><path d="m19 11 2.5 2.5"/>',
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><path d="M12 12 20 4M17 4h3v3"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.3"/><path d="M5.5 16.5c.6-1.8 2-2.8 3.5-2.8s2.9 1 3.5 2.8M14 10h4.5M14 13.5h3.5"/>'
  ];
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  let QR = false, TH = localStorage.getItem('ph-theme') === 'mint' ? 'mint' : 'sky', BUSY = false;

  document.head.insertAdjacentHTML('beforeend', `<style id="ph-css">
.ph{--bg1:#eaf4fc;--bg2:#f6fbff;--ink:#2c3e57;--acc:#4a8fd4;--sub:#6b7f99;--c1:#cfe4f7;--c2:#ffeab8;--c3:#d7eedd;
  position:relative;overflow:hidden;isolation:isolate;border-radius:30px;padding:30px 22px 26px;color:var(--ink);
  background:linear-gradient(170deg,var(--bg1),var(--bg2));font-family:"Thmanyah Sans","IBM Plex Sans Arabic",system-ui,sans-serif;line-height:1.6;
  transition:background .6s ease,color .6s ease}
.ph.mint{--bg1:#e4f3ea;--bg2:#f5fbf7;--ink:#24493a;--acc:#3c9a6c;--sub:#5f806f;--c1:#cdebd9;--c2:#fff0c4;--c3:#d9e9f7}
.ph *{box-sizing:border-box}
.ph button{font:inherit;color:inherit}
.ph .blob{position:absolute;z-index:-1;border-radius:50%;pointer-events:none;transition:background .6s}
.ph .b1{width:240px;height:240px;top:-90px;left:-70px;background:var(--c1);animation:phFloat 9s ease-in-out infinite}
.ph .b2{width:150px;height:150px;top:34%;right:-75px;background:var(--c2);animation:phFloat 11s ease-in-out infinite reverse}
.ph .b3{width:210px;height:210px;bottom:-110px;left:12%;background:var(--c3);animation:phFloat 13s ease-in-out infinite}
@keyframes phFloat{50%{transform:translate(10px,14px) scale(1.05)}}
.ph .wipe{position:absolute;inset:0;z-index:5;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85) 45%,rgba(255,255,255,.85) 55%,transparent);transform:translateX(110%)}
.ph .wipe.go{animation:phWipe .75s ease-in-out}
@keyframes phWipe{from{transform:translateX(110%)}to{transform:translateX(-110%)}}
.ph .hd{text-align:center;animation:phDown .6s cubic-bezier(.2,.8,.2,1) both}
.ph .kick{display:inline-flex;gap:6px;align-items:center;color:var(--acc);font-size:13px;font-weight:600}
.ph .kick i{font-style:normal;animation:phTw 2.4s ease-in-out infinite}.ph .kick i:last-child{animation-delay:1.2s}
@keyframes phTw{50%{opacity:.25;transform:scale(.7) rotate(40deg)}}
.ph h2{margin:4px 0 0;font-family:"Thmanyah Serif Display","Thmanyah Sans",serif;font-weight:700;font-size:clamp(30px,5vw,42px);line-height:1.2;color:var(--ink);transition:color .6s}
.ph .yr{display:block;margin-top:2px;font-family:"Thmanyah Serif Display",serif;font-size:22px;color:var(--acc);transition:color .6s}
.ph .who{display:inline-flex;align-items:center;gap:8px;margin:16px auto 0;padding:9px 22px;border-radius:999px;background:#fff;box-shadow:0 4px 14px rgba(40,70,110,.08);font-size:15px}
.ph .who svg{width:18px;height:18px;stroke:var(--acc);fill:none;stroke-width:2}
.ph .who b{font-weight:700}
.ph .tools{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:16px 0 4px}
.ph .tb{display:inline-flex;align-items:center;gap:7px;border:0;cursor:pointer;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.8);font-size:13.5px;font-weight:600;
  box-shadow:0 2px 8px rgba(40,70,110,.07);transition:transform .2s,background .2s}
.ph .tb:hover{transform:translateY(-2px);background:#fff}
.ph .tb[aria-pressed="true"]{background:var(--ink);color:#fff}
.ph .tb svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ph .tb .sw{width:15px;height:15px;border-radius:50%;background:linear-gradient(135deg,#79abe2 50%,#7dbb94 50%)}
.ph .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 16px;max-width:620px;margin:30px auto 0}
.ph .t{--d:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:150px;padding:26px 8px 10px;border:0;cursor:pointer;
  border-radius:6px 6px 18px 18px;background:var(--b);box-shadow:0 6px 16px rgba(40,60,90,.08);text-align:center;
  animation:phPop .55s cubic-bezier(.2,.9,.25,1.25) backwards;animation-delay:calc(var(--d) * 65ms + .15s);transition:transform .25s cubic-bezier(.2,.9,.3,1.3),box-shadow .25s}
.ph .t::before{content:"";position:absolute;top:-11px;inset-inline-end:10px;width:46%;height:16px;border-radius:9px 9px 0 0;background:var(--tb);transition:transform .25s}
.ph .t::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 0 var(--tb);opacity:0;pointer-events:none}
.ph .t:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 14px 26px rgba(40,60,90,.14)}
.ph .t:hover::before{transform:translateY(-4px)}
.ph .t:hover .ic svg{animation:phWig .6s ease}
.ph .t:focus-visible{outline:3px solid var(--tb);outline-offset:3px}
.ph.ready .t{animation:none}
.ph .t.tap,.ph.ready .t.tap{animation:phTap .42s ease}
.ph .t.tap::after{animation:phRing .5s ease-out}
@keyframes phPop{from{opacity:0;transform:translateY(26px) scale(.86)}to{opacity:1;transform:none}}
@keyframes phDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}
@keyframes phWig{25%{transform:rotate(-10deg) scale(1.1)}60%{transform:rotate(7deg)}}
@keyframes phTap{40%{transform:scale(.92)}75%{transform:scale(1.04)}100%{transform:none}}
@keyframes phRing{from{opacity:.9;box-shadow:0 0 0 0 var(--tb)}to{opacity:0;box-shadow:0 0 0 14px var(--tb)}}
.ph .n{position:absolute;top:7px;inset-inline-start:8px;width:22px;height:22px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--ic)}
.ph .ok{position:absolute;top:7px;inset-inline-end:8px;width:20px;height:20px;border-radius:50%;background:#fff;display:grid;place-items:center}
.ph .ok svg{width:13px;height:13px;stroke:#2f9b5e;stroke-width:3;fill:none}
.ph .ic{display:grid;place-items:center;width:46px;height:46px;margin-top:2px;transition:transform .35s,width .35s,height .35s}
.ph .ic svg{width:100%;height:100%;fill:none;stroke:var(--ic);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.ph .lb{width:100%;margin-top:auto;padding:7px 6px;border-radius:10px;background:#fff;font-size:13.5px;font-weight:700;line-height:1.35;min-height:46px;display:grid;place-items:center}
.ph .st{font-size:11.5px;color:var(--sub)}
.ph .qb{position:absolute;top:8px;inset-inline-end:8px;width:46px;height:46px;padding:2px;border-radius:6px;background:#fff;opacity:0;transform:scale(.3) rotate(-25deg);transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.4);transition-delay:calc(var(--d) * 45ms)}
.ph .qb svg{width:100%;height:100%;display:block}
.ph.qon .qb{opacity:1;transform:none}
.ph.qon .ok{opacity:0}
.ph.qon .t.hasq .ic{transform:translateX(-14px)}
.ph .fd{position:absolute;top:10px;inset-inline-end:8px;font-size:10px;font-weight:700;color:var(--ic);background:#fff;border-radius:6px;padding:1px 6px;opacity:0;transition:opacity .35s}
.ph.qon .fd{opacity:1}
.ph .banner{display:flex;justify-content:center;margin-top:22px;min-height:42px}
.ph .banner span{display:inline-flex;line-height:1.5;white-space:nowrap;align-items:center;gap:8px;padding:9px 20px;border-radius:999px;background:var(--ink);color:#fff;font-size:14px;font-weight:600;
  transform:translateY(12px);opacity:0;transition:opacity .4s,transform .5s cubic-bezier(.2,.9,.3,1.3);pointer-events:none}
.ph.qon .banner span{opacity:1;transform:none}
.ph .banner svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2}
.ph .ft{text-align:center;margin-top:18px;color:var(--sub);font-size:13px}

@media (max-width:560px){.ph{padding:24px 12px 20px;border-radius:22px}.ph .grid{gap:18px 9px}.ph .t{min-height:136px;padding:24px 5px 8px}.ph .lb{font-size:12px;min-height:42px}
  .ph .ic{width:38px;height:38px}.ph .qb{width:44px;height:44px;top:24px;inset-inline-end:calc(50% - 22px)}.ph.qon .t.hasq .ic{transform:scale(.3);opacity:0}}
@media (prefers-reduced-motion:reduce){.ph *,.ph{animation:none!important;transition:none!important}}
</style>`);

  const me = () => D.teachers[0];
  function tiles() {
    const t = me(), E = PR.model().E;
    const L = E.map(e => ({ k: e.k, no: AR(e.k + 1), name: e.t, field: e.field, full: e.full, files: e.files, q: !e.field && t.pq && t.pq['E' + e.k] && t.pq['E' + e.k][0] }));
    L.push({ k: 'cv', no: '★', name: 'السيرة الذاتية', cv: true });
    return L.map((x, i) => {
      const [b, tb, ic] = COL[ORDER[i]];
      const st = x.cv ? 'بياناتك المهنية' : x.field ? 'يُقاس ميدانيًا' : x.files ? `${AR(x.files)} ${x.files === 1 ? 'شاهد' : x.files === 2 ? 'شاهدان' : x.files <= 10 ? 'شواهد' : 'شاهدًا'}` : 'لا شواهد بعد';
      return `<button type="button" class="t${x.q ? ' hasq' : ''}" data-ph="${x.k}" style="--b:${b};--tb:${tb};--ic:${ic};--d:${i}" aria-label="${esc(x.name)}">
        <span class="n">${x.no}</span>${x.full ? `<span class="ok">${svg('<path d="m5 12 5 5L20 7"/>')}</span>` : ''}
        ${x.q ? `<span class="qb" data-qr="${esc(QR_BASE + x.q.q)}"></span>` : x.field ? '<span class="fd">ميداني</span>' : ''}
        <span class="ic">${svg(IC[i])}</span><span class="lb">${esc(x.name)}</span><span class="st">${st}</span></button>`;
    }).join('');
  }
  function render() {
    const t = me(); if (!t) return '<div class="empty card">لا توجد بيانات</div>';
    setTimeout(fill);
    return `<div class="ph ${TH}${QR ? ' qon' : ''}" id="phRoot"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i><i class="wipe"></i>
      <div class="hd"><span class="kick"><i>✦</i>سجل<i>✦</i></span>
        <h2>سجل توثيق شواهد الأداء الوظيفي</h2><span class="yr">${AR(1448)}هـ</span>
        <div><span class="who">${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')}الاسم: <b>أ. ${esc(t.short || t.name)}</b></span></div>
        <div class="tools">
          <button type="button" class="tb" data-ph-qr aria-pressed="${QR}">${svg('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>')}باركود لكل بند</button>
          <button type="button" class="tb" data-ph-th><span class="sw"></span>تغيير الألوان</button>
          <button type="button" class="tb" data-ph-print>${svg('<path d="M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z"/>')}طباعة</button>
        </div></div>
      <div class="grid">${tiles()}</div>
      <div class="banner"><span>${svg('<path d="M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z"/>')}ويُطبع باركود لكل بند</span></div>
      <div class="ft">✦ بالعلم نرتقي ✦</div></div>`;
  }
  // الباركود يُرسم مرة واحدة عند أول فتح (drawQr من index.html)
  function fill() { const r = document.getElementById('phRoot'); if (!r) return; r.querySelectorAll('.qb[data-qr]:empty').forEach(drawQr);
    if (!r.classList.contains('ready')) setTimeout(() => r.classList.add('ready'), 1300); }

  async function printIt() {
    const r = document.getElementById('phRoot'); if (!r) return;
    if (!QR) { QR = true; r.classList.add('qon'); r.querySelector('[data-ph-qr]').setAttribute('aria-pressed', 'true'); }
    await Promise.all([...r.querySelectorAll('.qb[data-qr]')].map(el => el.innerHTML ? 0 : drawQr(el)));
    const w = window.open('', '_blank'); if (!w) return;
    const css = document.getElementById('ph-css').outerHTML, fonts = [...document.querySelectorAll('style')].map(s => s.textContent).filter(s => /@font-face/.test(s)).map(s => `<style>${s.match(/@font-face\s*{[^}]*}/g).join('')}</style>`).join('');
    const c = r.cloneNode(true); c.querySelector('.tools').remove();
    w.document.write(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>سجل توثيق ١٤٤٨هـ</title><base href="${location.href.split('#')[0]}">${fonts}${css}
      <style>@page{size:A4;margin:10mm}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ph{border-radius:0;min-height:277mm}.ph *{animation:none!important;transition:none!important}.ph .qb{width:56px;height:56px}.ph .t{break-inside:avoid}</style></head>
      <body>${c.outerHTML}<script>document.fonts.ready.then(()=>setTimeout(()=>print(),300))<\/script></body></html>`);
    w.document.close();
  }
  function theme(r) {
    if (BUSY) return; BUSY = true;
    const wp = r.querySelector('.wipe'); wp.classList.remove('go'); void wp.offsetWidth; wp.classList.add('go');
    setTimeout(() => { TH = TH === 'sky' ? 'mint' : 'sky'; localStorage.setItem('ph-theme', TH); r.classList.toggle('mint', TH === 'mint'); r.classList.toggle('sky', TH === 'sky'); }, 330);
    setTimeout(() => { BUSY = false; wp.classList.remove('go'); }, 800);
  }

  document.addEventListener('click', e => {
    const r = e.target.closest('#phRoot'); if (!r) return;
    if (e.target.closest('[data-ph-qr]')) { QR = !QR; r.classList.toggle('qon', QR); e.target.closest('[data-ph-qr]').setAttribute('aria-pressed', QR); fill(); return; }
    if (e.target.closest('[data-ph-th]')) return theme(r);
    if (e.target.closest('[data-ph-print]')) return printIt();
    const t = e.target.closest('[data-ph]'); if (!t) return;
    t.classList.remove('tap'); void t.offsetWidth; t.classList.add('tap');   // حركة الضغطة ثم تُفتح نافذة البند
    const k = t.dataset.ph;
    setTimeout(() => { t.classList.remove('tap'); k === 'cv' ? PR.profile('cv') : PR.open(+k); }, 300);
  });
  window.PH = { render };
})();
