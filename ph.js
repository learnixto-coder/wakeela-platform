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
  let QR = false, TH = localStorage.getItem('ph-theme') === 'mint' ? 'mint' : 'sky', BUSY = false, FROM = false;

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
/* صفحة البند */
.ph.fvw{padding:18px 18px 24px;animation:phIn .45s cubic-bezier(.2,.8,.2,1)}
@keyframes phIn{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
.ph .fv-bar{display:flex;align-items:center;gap:12px;margin-top:10px;padding:12px 14px;border-radius:18px;background:var(--b);box-shadow:0 6px 16px rgba(40,60,90,.08);position:relative}
.ph .fv-bar::before{content:"";position:absolute;top:-9px;inset-inline-start:18px;width:120px;height:14px;border-radius:8px 8px 0 0;background:var(--tb)}
.ph .back{width:42px;height:42px;border-radius:50%;border:0;background:#fff;display:grid;place-items:center;cursor:pointer;flex:none;transition:transform .2s}
.ph .back:hover{transform:translateX(3px)}
.ph .back svg{width:22px;height:22px;fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ph .fv-ic{width:44px;height:44px;flex:none;background:#fff;border-radius:12px;display:grid;place-items:center}
.ph .fv-ic svg,.ph .fv-empty svg{width:30px;height:30px;fill:none;stroke:var(--ic);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ph .fv-t{flex:1;min-width:0}.ph .fv-t small{display:block;font-size:12px;color:var(--sub)}
.ph .fv-t h2{margin:0;font-size:clamp(18px,3vw,24px);line-height:1.3}
.ph .fv-n{flex:none;background:#fff;color:var(--ic);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700}
.ph .fv-h{margin:20px 4px 8px;font-size:15px;color:var(--sub);font-weight:600}
.ph .fg{margin:0 0 18px}
.ph .fg h3{display:flex;align-items:center;gap:8px;margin:0 4px 10px;font-size:15.5px;font-weight:700}
.ph .fg h3 em{font-style:normal;font-size:12px;background:var(--b);color:var(--ic);border-radius:999px;padding:1px 9px}
.ph .fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
.ph .fc{--d:0;margin:0;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 4px 14px rgba(40,60,90,.08);animation:phPop .45s cubic-bezier(.2,.9,.25,1.2) backwards;animation-delay:calc(var(--d) * 45ms + .1s);transition:transform .2s,box-shadow .2s}
.ph .fc:hover{transform:translateY(-4px);box-shadow:0 12px 24px rgba(40,60,90,.14)}
.ph .fc .th-i{width:100%;height:auto;aspect-ratio:4/5;border:0;border-radius:0;background:var(--b);font-size:14px;font-weight:700;color:var(--ic)}
.ph .fc figcaption{display:flex;align-items:center;gap:6px;padding:8px 10px;font-size:12.5px;line-height:1.4;min-height:44px}
.ph .fc figcaption span{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ph .ty{flex:none;font-style:normal;font-size:9.5px;font-weight:700;color:#fff;border-radius:4px;padding:1px 5px;background:#7b8aa3}
.ph .ty.pdf{background:#e2574c}.ph .ty.doc{background:#2b6fc9}.ph .ty.ppt{background:#d2672b}.ph .ty.xls{background:#22874f}.ph .ty.img{background:#9a6bd1}.ph .ty.vid{background:#333}
.ph .none{margin:0 4px;color:var(--sub);font-size:13px}
.ph .fv-empty{display:flex;flex-direction:column;align-items:center;gap:6px;padding:40px 10px;background:rgba(255,255,255,.7);border-radius:18px;text-align:center}
.ph .fv-empty svg{width:54px;height:54px}.ph .fv-empty span{color:var(--sub);font-size:13.5px}
.ph .fv-act{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:18px}
.ph a.tb{text-decoration:none;color:inherit}
@media (max-width:560px){.ph .fgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.ph .fv-ic{display:none}.ph.fvw{padding:14px 10px 20px}}
.ph .fc .th-i.sharp img{object-position:top}
.ph-v{position:fixed;inset:0;z-index:60;background:rgba(20,28,40,.72);display:flex;flex-direction:column;align-items:center;overflow:auto;padding:14px;animation:phFade .25s ease;font-family:"Thmanyah Sans",system-ui,sans-serif}
@keyframes phFade{from{opacity:0}}
.ph-v header{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:8px;width:min(920px,100%);padding:10px 14px;border-radius:14px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.18)}
.ph-v header b{flex:1;min-width:0;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ph-v header a,.ph-v header button{flex:none;font:inherit;font-size:13.5px;font-weight:600;padding:7px 14px;border-radius:999px;border:0;cursor:pointer;text-decoration:none}
.ph-v header a{background:#2c3e57;color:#fff}.ph-v header button{background:#eef2f7;color:#2c3e57}
.ph-v .pp{width:min(920px,100%);display:flex;flex-direction:column;gap:12px;padding:12px 0 30px}
.ph-v .pp img{width:100%;min-height:200px;background:#fff;border-radius:6px;box-shadow:0 6px 20px rgba(0,0,0,.25);animation:phPop .4s ease backwards}
.ph-v .pp p{margin:0;text-align:center;color:#fff;font-size:13.5px}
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
  // صفحة البند (2026-12-30، طلبها: «مثل الفيديو تفتح على صفحة مباشرة يتم الاطلاع على الشواهد مباشرة»): #ph/e<k>
  // كل الشواهد بصور كبيرة مرتبة حسب المؤشر؛ الضغط على الصورة يفتحها كاملة (thumbsFill → thumbZoom في index.html)
  const typeOf = x => (x.x || (x.n.match(/\.([a-z0-9]+)$/i) || [, ''])[1] || '').toUpperCase();
  function card(t, c, x) {
    const ty = typeOf(x), cl = /PDF/.test(ty) ? 'pdf' : /DOCX?/.test(ty) ? 'doc' : /PPTX?/.test(ty) ? 'ppt' : /XLSX?/.test(ty) ? 'xls' : /MP4|MOV/.test(ty) ? 'vid' : 'img';
    const nm = x.n.split(' / ').pop().replace(/\.[^.]+$/, '');
    return `<figure class="fc"><span class="th-i" role="button" tabindex="0" data-n="${esc(x.n)}" data-url="${esc(c.info.url ? wFileUrl(c.info.url, x.n.split(' / ').join('/')) : '')}" data-key="${esc(t.name + '|' + c.f.key + '|' + x.n)}" data-x="${esc(x.x || '')}"></span>
      <figcaption><i class="ty ${cl}">${esc(ty || 'ملف')}</i><span>${esc(nm)}</span></figcaption></figure>`;
  }
  // الصور الواضحة (2026-12-30، «عند التكبير لا تظهر واضحة»): صفحات الملفات بالحجم الكامل من صفحة الباركود site/q
  // (tools/qr_files.py: q/f/<n>.json قائمة مشفّرة بلا رمز، q/p/<n>.bin صفحات WebP لكل ملف بمفتاحه) — نفس طريقة q/index.html
  const u8 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), enc = s => new TextEncoder().encode(s);
  const aes = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const dec = async (key, b) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12));
  const sha = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
  const QF = {}, PG = {};
  const base = n => n.split(/ \/ |\//).pop().trim();
  async function qList(tok) {
    const n = (await sha(enc('n' + tok))).slice(0, 24), r = await fetch('q/f/' + n + '.json', { cache: 'no-cache' }); if (!r.ok) return [];
    const box = await r.json(); if (!box.o) return [];   // بلا رمز فقط
    const k = await crypto.subtle.importKey('raw', enc('|' + tok), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: u8(box.s), iterations: box.i }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await dec(key, u8(box.d)))).g.flatMap(g => g[1]);
  }
  const qFiles = k => QF[k] ||= (async () => { const pq = me().pq || {}, toks = Object.entries(pq).filter(([id]) => id === 'E' + k || id.startsWith(k + '.')).flatMap(([, L]) => L.map(q => q.q));
    const m = {}; for (const L of await Promise.all([...new Set(toks)].map(t => qList(t).catch(() => [])))) L.forEach(f => { if (f.p) m[base(f.n)] ||= f; }); return m; })();
  const page = (f, i) => PG[f.k + i] ||= (async () => { const raw = u8(f.k), nm = (await sha(new Uint8Array([...raw, ...enc(String(i))]))).slice(0, 24);
    const p = await fetch('q/p/' + nm + '.bin'); if (!p.ok) throw p.status;
    return URL.createObjectURL(new Blob([await dec(await aes(raw), new Uint8Array(await p.arrayBuffer()))], { type: 'image/webp' })); })().catch(e => { delete PG[f.k + i]; throw e; });
  async function sharpen(k) {   // صورة البطاقة = الصفحة الأولى بالحجم الكامل
    const m = await qFiles(k), r = document.getElementById('phRoot'); if (!r || !r.classList.contains('fvw')) return;
    const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const s = en.target, f = s._qf;
      page(f, 1).then(u => { s.replaceChildren(Object.assign(document.createElement('img'), { src: u, alt: '' })); s.classList.add('sharp'); }, () => {}); }), { rootMargin: '300px' });
    r.querySelectorAll('.fc .th-i').forEach(s => { const f = m[base(s.dataset.n)]; if (f) { s._qf = f; io.observe(s); } });
  }
  function viewer(s) {
    const f = s._qf, v = Object.assign(document.createElement('div'), { className: 'ph-v', role: 'dialog' });
    v.innerHTML = `<header><b>${esc(base(s.dataset.n))}</b>${s.dataset.url ? `<a href="${esc(s.dataset.url)}" target="_blank" rel="noopener">فتح في OneDrive</a>` : ''}<button type="button" data-v-x>إغلاق</button></header>
      <div class="pp">${Array.from({ length: f.p }, (_, i) => `<img alt="صفحة ${AR(i + 1)}" data-i="${i + 1}">`).join('')}${f.t ? `<p>تظهر أول ${AR(f.p)} صفحات من ${AR(f.t)}، والملف كاملًا من زر OneDrive.</p>` : ''}</div>`;
    const close = () => { v.remove(); document.removeEventListener('keydown', kd); document.body.style.overflow = ''; }, kd = e => { if (e.key === 'Escape') close(); };
    v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-v-x]')) close(); }); document.addEventListener('keydown', kd);
    document.body.append(v); document.body.style.overflow = 'hidden';
    v.querySelectorAll('img[data-i]').forEach(im => page(f, +im.dataset.i).then(u => im.src = u, () => im.replaceWith(Object.assign(document.createElement('p'), { textContent: 'تعذّر تحميل هذه الصفحة.' }))));
  }
  // يسبق معاينة المنصة الصغيرة (thumbZoom) إذا كان للملف صفحات واضحة
  document.addEventListener('click', e => { const s = e.target.closest('#phRoot.fvw .fc .th-i'); if (!s || !s._qf) return; e.preventDefault(); e.stopPropagation(); viewer(s); }, true);
  function filePage(k) {
    const t = me(), e = PR.model().E[k]; if (!e) return '';
    const i = k, [b, tb, ic] = COL[ORDER[i]], ord = e.ord || e.ind.map((_, j) => j);
    const sorted = cells => cells.flatMap(c => c.info.files.map(x => ({ c, x }))).sort((p, q) => (q.x.d || '').localeCompare(p.x.d || ''));
    const used = new Set(ord.flatMap(j => e.ind[j].all));
    const groups = ord.map((j, n) => ({ h: `${AR(n + 1)}. ${e.ind[j].name}`, L: sorted(e.ind[j].all) }));
    const rest = sorted(e.shown.filter(c => !used.has(c))); if (rest.length) groups.push({ h: 'شواهد أخرى في مجلد العنصر', L: rest });
    let d = 0;
    const body = e.field ? `<div class="fv-empty">${svg(IC[i])}<b>يُقاس هذا العنصر ميدانيًا</b><span>لا يحتاج إلى إرفاق شواهد.</span></div>`
      : !e.files ? `<div class="fv-empty">${svg(IC[i])}<b>لا توجد شواهد بعد</b><span>ارفعي أول شاهد من زر «إرفاق شاهد» بالأسفل.</span></div>`
      : groups.map(g => `<section class="fg"><h3>${esc(g.h)}<em>${AR(g.L.length)}</em></h3>${g.L.length ? `<div class="fgrid">${g.L.map(({ c, x }) => card(t, c, x).replace('<figure class="fc"', `<figure class="fc" style="--d:${Math.min(d++, 14)}"`)).join('')}</div>` : '<p class="none">لا يوجد شاهد لهذا المؤشر</p>'}</section>`).join('');
    const f0 = e.all[0];
    return `<div class="ph ${TH} fvw" id="phRoot" style="--b:${b};--tb:${tb};--ic:${ic}"><i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>
      <div class="fv-bar"><button type="button" class="back" data-ph-back aria-label="رجوع">${svg('<path d="M9 6l6 6-6 6"/>')}</button>
        <span class="fv-ic">${svg(IC[i])}</span><div class="fv-t"><small>${AR(String(k + 1).padStart(2, '0'))}، سجل توثيق ${AR(1448)}هـ</small><h2>${esc(e.t)}</h2></div>
        <span class="fv-n">${e.field ? 'ميداني' : AR(e.files) + ' شاهد'}</span></div>
      <h4 class="fv-h">الملفات</h4>${body}
      <div class="fv-act"><button type="button" class="tb" data-ph-manage="${k}">${svg('<path d="M12 5v14M5 12h14"/>')}${e.field ? 'التقدير: نفّذ / لم ينفّذ' : 'إرفاق شاهد والتقدير'}</button>
        ${e.field ? '' : `<a class="tb" href="${esc(f0 ? f0.info.url : e.pfUrl || t.url)}" target="_blank" rel="noopener">${svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>')}فتح المجلد في OneDrive</a>`}</div>
      <div class="ft">✦ بالعلم نرتقي ✦</div></div>`;
  }
  function render() {
    const t = me(); if (!t) return '<div class="empty card">لا توجد بيانات</div>';
    setTimeout(fill);
    const m = location.hash.match(/^#ph\/e(\d+)$/); if (m && +m[1] < PR.model().E.length) return filePage(+m[1]);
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
  function fill() { const r = document.getElementById('phRoot'); if (!r) return; if (r.classList.contains('fvw')) { thumbsFill(r); const m = location.hash.match(/^#ph\/e(\d+)$/); if (m) sharpen(+m[1]); return; } r.querySelectorAll('.qb[data-qr]:empty').forEach(drawQr);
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
    if (e.target.closest('[data-ph-back]')) { if (FROM) { FROM = false; history.back(); } else location.hash = '#ph'; return; }
    const mg = e.target.closest('[data-ph-manage]'); if (mg) return PR.open(+mg.dataset.phManage);
    const t = e.target.closest('[data-ph]'); if (!t) return;
    t.classList.remove('tap'); void t.offsetWidth; t.classList.add('tap');   // حركة الضغطة ثم تُفتح نافذة البند
    const k = t.dataset.ph;
    setTimeout(() => { t.classList.remove('tap'); if (k === 'cv') return PR.profile('cv'); FROM = true; location.hash = '#ph/e' + k; window.scrollTo({ top: 0 }); }, 300);
  });
  window.PH = { render };
})();
