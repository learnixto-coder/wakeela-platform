// «ورشة العمل والدورات للطالبات» (2026-12-29، أ. كرزيه عسيري): برنامج الورشة + كشف الحضور + استبيان قياس الأثر.
// D.ws = {key} من tools/export.js (keys/ws.key). البيانات: Supabase ws_* (0017_workshops.sql). صفحة الطالبات: site/w/.
// يعتمد على دوال index.html: D، esc، toast، loadQr، qrcode.
(function () {
  'use strict';
  const SB = 'https://bynymxmjzaeoyikuuwen.supabase.co';
  const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5bnlteG1qemFlb3lpa3V1d2VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE4MzMyNzEsImV4cCI6MjEwNzQwOTI3MX0.lL2cNc0Q_rGOaSy8rtSLPSOU9dZ57Yw1C4MoMmd9jjo';
  const BY = 'أ. كرزيه عسيري', MUD = 'أ. أمينة آل مشيط', SCHOOL = 'المتوسطة الحادية والعشرون';
  const PUB = 'https://learnixto-coder.github.io/wakeela-platform/w/?k=';
  const ITEMS = ['محتوى البرنامج التدريبي', 'تنظيم وسهولة محتوى المادة العلمية', 'مدة ومكان البرنامج', 'تنوع الأساليب والأنشطة المستخدمة', 'إلمام المتحدثة بمواضيع البرنامج', 'القدرة على إدارة اللقاء بفعالية', 'تحفيز الحاضرات على المشاركة', 'تحقيق أهداف البرنامج'];
  const LV = [[3, 'ممتاز', '#5b49d6'], [2, 'جيد جدًا', '#a99ff0'], [1, 'جيد', '#e0a526']];
  /* ---------- محتوى ورشة «قيمنا تصنع الفرق» ---------- */
  const GOALS = ['أن تعرّف الطالبة القيم الخمس بكلماتها.', 'أن تربط كل قيمة بسلوك يومي في المدرسة والبيت.', 'أن تختار التصرف المناسب في مواقف واقعية وتبرر اختيارها.', 'أن تتعاون مع مجموعتها وتحترم الرأي المختلف.', 'أن تلتزم بسلوك واحد تطبقه خلال الأسبوع.'];
  const VALS = [
    { n: 'الصدق', d: 'أن يطابق قولي الحقيقة، حتى حين تكون الحقيقة صعبة.', x: 'كلمة صادقة واحدة تبني ثقة تدوم.', s: 'نسيتِ حل الواجب، واقترحت عليك زميلتك أن تقولي للمعلمة إن الدفتر ضاع.', q: ['ماذا ستقولين للمعلمة؟', 'ماذا يحدث للثقة بينكما في كل اختيار؟'] },
    { n: 'الاحترام', d: 'أن أقدّر الآخرين في كلامي وتصرفي، وإن اختلفوا عني.', x: 'حين نُنصت، تشعر كل طالبة أن لها مكانًا بيننا.', s: 'أخطأت طالبة أثناء الإجابة، فضحكت بعض الزميلات وصمتت الطالبة بقية الحصة.', q: ['ما التصرف الذي يعيد إليها ثقتها؟', 'كيف نمنع تكرار الموقف في فصلنا؟'] },
    { n: 'المسؤولية', d: 'أن أؤدي ما عليّ، وأتحمل نتيجة اختياراتي.', x: 'حين أقوم بدوري، يكتمل عمل الجميع.', s: 'خرجتن من المعمل وبقيت الأجهزة مفتوحة والأوراق على الأرض، ولم يطلب منكن أحد ترتيبه.', q: ['من المسؤول عن المكان؟', 'ما أول خطوة تقومين بها؟'] },
    { n: 'التعاون', d: 'أن نجمع جهودنا ونتقاسم الأدوار لنصل إلى هدف واحد.', x: 'ما يصعب على واحدة يسهل على فريق.', s: 'في مشروع المجموعة تعمل طالبتان فقط، والبقية ينتظرن النتيجة.', q: ['كيف توزعن الأدوار بعدل؟', 'ماذا تقولين لزميلة لم تشارك؟'] },
    { n: 'الانتماء', d: 'أن أعتز بديني ووطني ومدرستي، ويظهر ذلك في عملي.', x: 'من تنتمي إلى مكان تحافظ عليه وتضيف إليه.', s: 'رأيتِ كتابات على جدار المدرسة، وقالت زميلتك: ليس من شأننا.', q: ['بماذا تردين على زميلتك؟', 'ما فكرة تجعل المدرسة أجمل وتنفذها مجموعتكن؟'] }];
  const PLAN = [['الاستقبال', 'تسجيل الحضور بالباركود أو الكشف الورقي، وتوزيع الطالبات على خمس مجموعات', 5], ['سؤال الافتتاح', 'ما الكلمة التي تتمنين أن تصفكِ بها زميلاتك؟ تكتبها كل طالبة على ورقة لاصقة', 5], ['القيم الخمس', 'عرض قصير لكل قيمة: معناها، وكيف تصنع الفرق، مع مثال من الطالبات', 8], ['نشاط «ماذا لو؟»', 'بطاقة موقف لكل مجموعة: تناقش السؤالين وتتفق على تصرف واحد', 12], ['عرض المجموعات', 'تعرض كل مجموعة حلها أو تمثله في دقيقة ونصف تقريبًا', 8], ['تعهدي', 'تكتب كل طالبة سلوكًا واحدًا تطبقه هذا الأسبوع', 4], ['الختام', 'تلخيص الورشة وتعبئة الاستبيان', 3]];
  const TOOLS = ['العرض المرئي وجهاز عرض', 'بطاقات المواقف الخمس مطبوعة', 'أوراق لاصقة وأقلام', 'كشف الحضور والاستبيان'];
  const CHECK = ['كشف الحضور موقّع من الطالبات.', 'كل مجموعة عرضت حلًا لموقفها وبررته.', 'كل طالبة كتبت تعهدًا واحدًا قابلًا للتطبيق.', 'نتائج الاستبيان ومقترحات الطالبات.', 'سؤال متابعة بعد أسبوع: هل طبقتِ تعهدك؟'];

  const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const hd = iso => { if (!iso) return ''; const P = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date(iso + 'T12:00:00')), g = k => P.find(q => q.type === k).value;
    return AR(g('day')) + '\u200f/' + AR(g('month')) + '\u200f/' + AR(g('year')) + 'هـ'; };   // هجري، اليوم أقصى اليمين
  const rpc = async (fn, b) => { const r = await fetch(`${SB}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'content-type': 'application/json' }, body: JSON.stringify({ p_key: D.ws.key, ...b }) });
    if (!r.ok) throw new Error('http ' + r.status); const j = await r.json(); if (!j.ok) throw new Error(j.error || ''); return j; };
  let L = null, ERRM = '', cur = 'qiyam', form = null;   // form: null | 'new' | 'edit'
  const W = () => L && (L.find(x => x.code === cur) || L[0]);
  const url = (w, s) => PUB + w.code + (s ? '&s=1' : '');
  const sig = s => `<svg viewBox="0 0 300 110" width="96" height="35" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="توقيع"><path d="${esc(s)}"/></svg>`;
  const qrSvg = async t => { await loadQr(); const q = qrcode(0, 'M'); q.addData(t); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); };
  const dist = w => ITEMS.map((_, i) => LV.map(([v]) => w.srv.filter(s => s.ans[i] === v).length));
  const cnt = (n, one, two, few, many) => n === 0 ? 'لا يوجد' : n === 1 ? one : n === 2 ? two : `${AR(n)} ${n <= 10 ? few : many}`;

  document.head.insertAdjacentHTML('beforeend', `<style id="ws-css">
.wsp{--p:#6c5ce7;--ps:#efecff;--pd:#4b3cc4;--i:#2b2743;--m:#655f7d;--l:#e4e0f2;color:var(--i);max-width:900px;margin:0 auto;display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
.wsp h2,.wsp h3,.wsp p{margin:0}
.wsp .wsh{background:var(--p);color:#fff;border-radius:20px;padding:22px 20px}
.wsp .wsh h2{color:#fff;font-size:1.5rem;line-height:1.4}.wsp .wsh p{margin-top:4px}
.wsp .wsc{background:#fff;border:1px solid var(--l);border-radius:18px;padding:18px 16px}
.wsp .wsc h3{font-size:1.1rem;margin-bottom:4px}.wsp .wsm{color:var(--m);font-size:.92rem}
.wsp .wsb{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.wsb button,.wsf button{min-height:44px;padding:0 16px;border-radius:12px;border:0;background:var(--ps);color:var(--pd);font:inherit;font-weight:600;cursor:pointer}
.wsb button.on,.wsf button.on{background:var(--p);color:#fff}
.wsp :focus-visible{outline:3px solid #b3a8ff;outline-offset:2px}
.wsp .wsl{display:flex;flex-wrap:wrap;gap:8px}
.wsp .wsl button{min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--l);background:#fff;color:var(--i);font:inherit;font-weight:600;cursor:pointer}
.wsp .wsl button[aria-pressed=true]{border-color:var(--p);background:var(--ps);color:var(--pd)}
.wsp .wsqr{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;align-items:center}
.wsp .wsqr .q0{width:150px;height:150px;border:1px solid var(--l);border-radius:12px;overflow:hidden;background:#fff}.wsp .q0 svg{display:block;width:100%;height:100%}
.wsp .wst{overflow-x:auto;margin-top:14px}
.wsp table{width:100%;border-collapse:collapse;font-size:.95rem}
.wsp th{background:var(--ps);color:var(--pd);font-weight:600}.wsp th,.wsp td{padding:8px 10px;text-align:start;border-bottom:1px solid var(--l)}
.wsp td svg{display:block}
.wsp td button{min-height:40px;border:0;background:none;color:#b3261e;font:inherit;cursor:pointer}
.wsp .wsd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:4px 14px;align-items:center;margin-top:12px}
.wsp .wsd .tr{display:flex;gap:2px;height:22px}.wsp .wsd .tr i{display:grid;place-items:center;border-radius:4px;font-style:normal;font-size:.8rem;font-weight:600;min-width:20px}
.wsp .wsk{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;font-size:.88rem;color:var(--m)}.wsp .wsk i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-inline-end:5px}
.wsp .wsn{margin:14px 0 0;padding:0;list-style:none}.wsp .wsn li{padding:9px 0;border-top:1px solid var(--l);overflow-wrap:anywhere}
.wsf{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}.wsf label{font-weight:600;display:grid;gap:5px;align-content:start}.wsf .w2{grid-column:1/-1}
.wsf input,.wsf select{min-height:46px;width:100%;border:1px solid #b9b2d6;border-radius:12px;padding:0 12px;background:#fff;font:inherit;font-weight:400}
@media (max-width:620px){.wsp .wsqr{grid-template-columns:1fr;justify-items:center}.wsp .wsqr>div:last-child{width:100%}.wsf{grid-template-columns:1fr}.wsp .wsd{grid-template-columns:1fr}.wsp .wsd .tr{margin-bottom:8px}.wsp .wsb button{flex:1 1 auto}}
.wss{position:fixed;inset:0;z-index:90;background:#2a2061;color:#fff;display:grid;grid-template-rows:minmax(0,1fr) auto;font-family:Rubik,system-ui,sans-serif}
.wss .st{display:grid;align-content:safe center;overflow:auto;padding:4vh 8vw;gap:2.6vh;justify-items:start}
.wss .st>*{margin:0;max-width:26em}
.wss h1{font-size:clamp(38px,8vw,108px);line-height:1.25;color:#fff;text-wrap:balance}.wss h2{font-size:clamp(30px,5vw,68px);line-height:1.3;color:#ffd27a}
.wss p,.wss li{font-size:clamp(20px,2.7vw,36px);line-height:1.7}.wss ol,.wss ul{padding-inline-start:1.3em}.wss li{margin-bottom:.35em}
.wss ol{list-style-type:arabic-indic}html:has(.wss){overflow:hidden}
.wss .hi{color:#d5cdff}.wss .df{border-top:3px solid #ffd27a;padding-top:2.4vh}
.wss .qq{width:min(46vh,70vw);aspect-ratio:1;background:#fff;border-radius:18px;overflow:hidden}.wss .qq svg{display:block;width:100%;height:100%}
.wss .nv{display:flex;align-items:center;gap:10px;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 12px)}
.wss .nv button{min-height:46px;padding:0 20px;border:0;border-radius:12px;background:#4a3d96;color:#fff;font:inherit;font-weight:600;cursor:pointer}.wss .nv button:disabled{opacity:.4}
.wss .nv span{margin-inline:auto}.wss :focus-visible{outline:3px solid #ffd27a;outline-offset:2px}
</style>`);

  async function load() {
    const k = D.ws.key;
    try { const j = await rpc('ws_list', {}); if (!D.ws || D.ws.key !== k) return; L = j.items; ERRM = ''; } catch { ERRM = 'تعذر تحميل بيانات الورش. تأكدي من الإنترنت ثم اضغطي «تحديث».'; }
    paint();
  }
  const paint = () => { const el = document.getElementById('ws-root'); if (el) { el.innerHTML = body(); qr(); } };
  function qr() { const el = document.querySelector('#ws-root .q0'), w = W(); if (el && w) qrSvg(url(w)).then(s => { el.innerHTML = s; }, () => { el.textContent = 'تعذر رسم الباركود'; }); }
  function render() { setTimeout(() => { qr(); load(); }); return `<div class="wsp" id="ws-root">${body()}</div>`; }
  const B = (a, l, on) => `<button type="button" data-ws="${a}"${on ? ' class="on"' : ''}>${l}</button>`;
  function formHtml(w) {
    return `<form class="wsf" id="ws-form"><label class="w2">العنوان<input name="t" required minlength="3" maxlength="120" value="${esc(w ? w.title : '')}"></label>
      <label>النوع<select name="k">${['ورشة عمل', 'دورة تدريبية'].map(k => `<option${w && w.kind === k ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
      <label>تاريخ التنفيذ<input type="date" name="d" value="${w && w.date || ''}"><span class="wsm">${w && w.date ? 'الموافق ' + hd(w.date) : 'يظهر بالهجري في الصفحة والنماذج'}</span></label>
      <div class="w2 wsb" style="margin:0"><button class="on">حفظ</button>${B('cancel', 'إلغاء')}</div></form>`;
  }
  function body() {
    const w = W();
    if (!w) return `<div class="wsc"><p>${ERRM || 'جارٍ التحميل…'}</p>${ERRM ? `<div class="wsb">${B('load', 'تحديث')}</div>` : ''}</div>`;
    const ds = dist(w), n = w.srv.length, notes = w.srv.filter(s => s.note);
    return `<div class="wsl">${L.map(x => `<button type="button" data-wsgo="${x.code}" aria-pressed="${x === w}">${esc(x.title)}</button>`).join('')}<button type="button" data-ws="new">+ إضافة ورشة أو دورة</button></div>
    ${ERRM ? `<div class="wsc"><p>${ERRM}</p></div>` : ''}
    ${form === 'new' ? `<div class="wsc"><h3>ورشة أو دورة جديدة</h3>${formHtml()}</div>` : ''}
    <div class="wsh"><h2>${esc(w.title)}</h2><p>${esc(w.kind)} ${w.code === 'qiyam' ? 'لطالبات ثالث متوسط' : 'للطالبات'}، ${w.date ? hd(w.date) : 'لم يحدد التاريخ بعد'}</p></div>
    ${form === 'edit' ? `<div class="wsc"><h3>تعديل البيانات</h3>${formHtml(w)}</div>` : ''}
    ${w.code === 'qiyam' ? `<section class="wsc"><h3>برنامج الورشة</h3><p class="wsm">حصة واحدة (${AR(45)} دقيقة): خمس قيم، وخمس مجموعات، وبطاقة موقف لكل مجموعة.</p>
      <div class="wsb">${B('show', 'تشغيل العرض', 1)}${B('plan', 'طباعة خطة البرنامج')}${B('cards', 'طباعة بطاقات المواقف')}</div></section>` : ''}
    <section class="wsc wsqr"><div class="q0"></div><div><h3>باركود الطالبات</h3><p class="wsm">${w.open ? 'تمسحه الطالبة فتسجل حضورها وتوقيعها، ثم تعبئ الاستبيان.' : 'التسجيل مغلق الآن، ولن تستطيع الطالبات الإرسال.'}</p>
      <div class="wsb">${B('copy', 'نسخ الرابط', 1)}${B('qrp', 'طباعة الباركود')}${B('open', w.open ? 'إغلاق التسجيل' : 'فتح التسجيل')}${B('edit', 'تعديل التاريخ والعنوان')}</div></div></section>
    <section class="wsc"><h3>كشف الحضور</h3><p class="wsm">${w.att.length ? cnt(w.att.length, 'طالبة واحدة', 'طالبتان', 'طالبات', 'طالبة') : 'لم تسجل أي طالبة بعد'}</p>
      <div class="wsb">${B('load', 'تحديث')}${w.att.length ? B('attp', 'طباعة الكشف', 1) : ''}${B('attb', 'طباعة كشف فارغ')}</div>
      ${w.att.length ? `<div class="wst"><table><thead><tr><th>م</th><th>الاسم</th><th>الفصل</th><th>التوقيع</th><th></th></tr></thead><tbody>${w.att.map((a, i) => `<tr><td>${AR(i + 1)}</td><td>${esc(a.name)}</td><td>${esc(a.cls)}</td><td>${sig(a.sig)}</td><td><button type="button" data-wsdel="${a.id}" aria-label="حذف ${esc(a.name)}">حذف</button></td></tr>`).join('')}</tbody></table></div>` : ''}</section>
    <section class="wsc"><h3>استبيان قياس الأثر</h3><p class="wsm">${n ? cnt(n, 'إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة') : 'لم تصل أي إجابة بعد'}</p>
      <div class="wsb">${n ? B('srvp', 'طباعة النتائج', 1) : ''}${B('srvb', 'طباعة استبيان فارغ')}</div>
      ${n ? `<div class="wsk">${LV.map(([, l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>
      <div class="wsd">${ITEMS.map((t, i) => `<span>${t}</span><div class="tr">${LV.map(([, l, c], j) => ds[i][j] ? `<i title="${l}" style="flex:${ds[i][j]};background:${c};color:${j ? '#2b2743' : '#fff'}">${AR(ds[i][j])}</i>` : '').join('')}</div>`).join('')}</div>
      ${notes.length ? `<ul class="wsn"><li style="border:0"><b>مقترحات الطالبات</b></li>${notes.map(s => `<li>${esc(s.note)}${s.name ? ` <span class="wsm">(${esc(s.name)})</span>` : ''}</li>`).join('')}</ul>` : ''}` : ''}</section>`;
  }

  /* ---------- النماذج المطبوعة (A4) بترويسة النموذجين المعتمدين ---------- */
  function sheet(title, pages) {
    const win = window.open('', '_blank'); if (!win) { toast('اسمحي بفتح النوافذ المنبثقة ثم أعيدي المحاولة'); return; }
    const logo = new URL('moe-logo.png', location.href.split('#')[0]).href;
    win.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet"><style>
@page{size:A4;margin:0}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;background:#e9e9ee;color:#1f2430;font:11.5pt/1.65 "IBM Plex Sans Arabic",Tahoma,sans-serif}
.bar{position:sticky;top:0;background:#2b2743;padding:10px;text-align:center}.bar button{font:inherit;font-weight:700;min-height:44px;padding:0 24px;border:0;border-radius:10px;background:#fff;color:#2b2743;cursor:pointer}
.pg{width:210mm;min-height:297mm;margin:12px auto;background:#fff;padding:11mm 15mm;display:flex;flex-direction:column;break-after:page}.pg:last-child{break-after:auto}
.hd{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:10.5pt;line-height:1.6;margin-bottom:5mm}.hd img{height:17mm}
h1{font-size:16pt;text-align:center;margin:0 0 4mm;color:#1f2430}h1 span{color:#14808f}h2{font-size:12.5pt;color:#14808f;margin:4mm 0 1.5mm}p{margin:0 0 2mm}ul,ol{margin:0;padding-inline-start:6mm}ol{list-style-type:arabic-indic}
table{width:100%;border-collapse:collapse}th{background:#c5dfe3;font-weight:700}th,td{border:1px solid #2f3a44;padding:1.6mm 2.5mm;text-align:center}td.r{text-align:start}tr{break-inside:avoid}
.att td{height:7.8mm;padding:0 2.5mm}.att svg{display:block;margin:auto;height:7mm;width:19mm}.sv td{height:13mm}.sv td.r{font-weight:600}
.nm{font-weight:600}.nm b,.ln{color:#14808f}.dots{border-bottom:1.5px dotted #1f2430;height:10mm}
.ft{margin-top:auto;padding-top:5mm;font-weight:600;display:flex;justify-content:space-between}.ft b{color:#14808f}
.cd{border:1.5px dashed #6b7780;border-radius:3mm;padding:4mm 6mm;margin-bottom:3.5mm;break-inside:avoid}.cd h2{margin:0 0 1mm;font-size:14pt}.cd p{font-size:12pt}.cd li{font-weight:600}
.qr{width:120mm;height:120mm;margin:12mm auto}.qr svg{display:block;width:100%;height:100%}.big{font-size:19pt;text-align:center;font-weight:600}
@media print{.bar{display:none}body{background:#fff}.pg{margin:0;min-height:296mm}}
</style></head><body><div class="bar"><button onclick="print()">طباعة أو حفظ PDF</button></div>${pages.map(p => `<section class="pg"><div class="hd"><div>المملكة العربية السعودية<br>وزارة التعليم<br>${SCHOOL}</div><img src="${logo}" alt="وزارة التعليم"></div>${p}<div class="ft"><span><b>إعداد وتنفيذ:</b> ${BY}</span><span><b>مديرة المدرسة:</b> ${MUD}</span></div></section>`).join('')}</body></html>`);
    win.document.close();
  }
  const dl = w => `<p class="nm" style="text-align:center"><b>التاريخ:</b> ${w.date ? hd(w.date) : '......... / ......... / ١٤٤٨هـ'}</p>`;
  function attSheet(w, rows) {
    const PER = 24, P = []; const N = rows ? Math.ceil(rows.length / PER) : 1;
    for (let k = 0; k < N; k++) P.push(`<h1><span>كشف حضور ${esc(w.kind)}:</span> ${esc(w.title)}</h1>${dl(w)}<table class="att"><thead><tr><th style="width:12mm">م</th><th>الاسم</th><th style="width:26mm">الفصل</th><th style="width:42mm">التوقيع</th></tr></thead><tbody>${
      Array.from({ length: rows ? Math.min(PER, rows.length - k * PER) : PER }, (_, i) => { const a = rows && rows[k * PER + i]; return `<tr><td>${AR(k * PER + i + 1)}</td><td class="r">${a ? esc(a.name) : ''}</td><td>${a ? esc(a.cls) : ''}</td><td>${a ? sig(a.sig) : ''}</td></tr>`; }).join('')}</tbody></table>`);
    sheet('كشف حضور ' + w.title, P);
  }
  const srvBlank = w => sheet('استبيان ' + w.title, [`<h1><span>استبيان قياس أثر ${esc(w.kind)}:</span> ${esc(w.title)}</h1><p class="nm" style="margin:3mm 0 5mm"><b>الاسم:</b> ..................................................................</p>
    <table class="sv"><thead><tr><th>البيان</th>${LV.map(l => `<th style="width:27mm">${l[1]}</th>`).join('')}</tr></thead><tbody>${ITEMS.map(t => `<tr><td class="r">${t}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>
    <h2 style="margin-top:7mm">مقترحاتكِ تهمني</h2><div class="dots"></div><div class="dots"></div>`]);
  function srvRes(w) {
    const ds = dist(w), n = w.srv.length, pc = x => AR(Math.round(x / n * 100)) + '٪', notes = w.srv.filter(s => s.note), P = [], tot = [0, 1, 2].map(j => ds.reduce((a, r) => a + r[j], 0)), all = n * ITEMS.length;
    P.push(`<h1><span>نتائج استبيان قياس أثر ${esc(w.kind)}:</span> ${esc(w.title)}</h1>${dl(w)}<p class="nm" style="text-align:center"><b>عدد الإجابات:</b> ${AR(n)}&emsp;<b>عدد الحاضرات المسجلات:</b> ${AR(w.att.length)}</p>
      <table class="sv"><thead><tr><th>البيان</th>${LV.map(l => `<th style="width:29mm">${l[1]}</th>`).join('')}</tr></thead><tbody>${ITEMS.map((t, i) => `<tr><td class="r">${t}</td>${ds[i].map(x => `<td>${AR(x)} (${pc(x)})</td>`).join('')}</tr>`).join('')}
      <tr><th>مجموع البنود</th>${tot.map(x => `<th>${AR(Math.round(x / all * 100))}٪</th>`).join('')}</tr></tbody></table>`);
    // المقترحات: توزّع على صفحات بحسب الطول حتى لا تخرج عن A4
    let pg = [], room = 0; const flush = () => { if (pg.length) P.push(`<h1><span>مقترحات الطالبات:</span> ${esc(w.title)}</h1><ol start="${st}">${pg.join('')}</ol>`); st += pg.length; pg = []; room = 0; }; let st = 1;
    notes.forEach(s => { const h = Math.ceil(s.note.length / 80) + (s.note.match(/\n/g) || []).length; if (room + h > 28) flush(); pg.push(`<li>${esc(s.note)}</li>`); room += h; }); flush();
    sheet('نتائج استبيان ' + w.title, P);
  }
  const planDoc = w => sheet('خطة برنامج ' + w.title, [`<h1><span>خطة ورشة عمل:</span> ${esc(w.title)}</h1>
    <table><tbody><tr><th>الفئة المستهدفة</th><td>طالبات الصف الثالث المتوسط</td><th>المدة</th><td>${AR(45)} دقيقة (حصة واحدة)</td></tr><tr><th>التاريخ</th><td>${w.date ? hd(w.date) : ''}</td><th>المكان</th><td></td></tr></tbody></table>
    <h2>فكرة البرنامج</h2><p>ورشة تفاعلية تنقل الطالبة من معرفة القيمة إلى ممارستها. تتعرف الطالبات على خمس قيم، ثم تناقش كل مجموعة موقفًا من الحياة المدرسية وتختار التصرف الذي يصنع الفرق، وتخرج كل طالبة بتعهد تطبقه خلال أسبوع.</p>
    <h2>الأهداف</h2><ol>${GOALS.map(g => `<li>${g}</li>`).join('')}</ol>
    <h2>القيم الخمس</h2><table><thead><tr><th style="width:26mm">القيمة</th><th>معناها</th><th>كيف تصنع الفرق</th></tr></thead><tbody>${VALS.map(v => `<tr><td><b>${v.n}</b></td><td class="r">${v.d}</td><td class="r">${v.x}</td></tr>`).join('')}</tbody></table>`,
    `<h1><span>خطة ورشة عمل:</span> ${esc(w.title)}</h1><h2>سير البرنامج</h2><table><thead><tr><th style="width:36mm">الفقرة</th><th>ما يتم فيها</th><th style="width:24mm">الدقائق</th></tr></thead><tbody>${PLAN.map(p => `<tr><td><b>${p[0]}</b></td><td class="r">${p[1]}</td><td>${AR(p[2])}</td></tr>`).join('')}<tr><th colspan="2">المجموع</th><th>${AR(PLAN.reduce((a, p) => a + p[2], 0))}</th></tr></tbody></table>
    <h2>الأدوات</h2><ul>${TOOLS.map(t => `<li>${t}</li>`).join('')}</ul><h2>التقويم وقياس الأثر</h2><ul>${CHECK.map(t => `<li>${t}</li>`).join('')}</ul>`]);
  const cardsDoc = w => sheet('بطاقات المواقف', [`<h1><span>نشاط «ماذا لو؟»:</span> بطاقات المواقف</h1>${VALS.map((v, i) => `<div class="cd"><h2>المجموعة ${AR(i + 1)}: ${v.n}</h2><p>${v.s}</p><ol>${v.q.map(q => `<li>${q}</li>`).join('')}</ol></div>`).join('')}`]);

  /* ---------- العرض المرئي ---------- */
  function show(w) {
    const S = [`<p class="hi">ورشة عمل لطالبات ثالث متوسط</p><h1>${esc(w.title)}</h1><p>إعداد وتنفيذ: ${BY}</p><p class="hi">${SCHOOL}</p>`,
      `<h2>سجلي حضورك</h2><div class="qq" data-u="${esc(url(w))}"></div><p>امسحي الباركود، واكتبي اسمك وفصلك، ثم وقّعي.</p>`,
      '<p class="hi">سؤال الافتتاح</p><h1 style="font-size:clamp(34px,6vw,84px)">ما الكلمة التي تتمنين أن تصفكِ بها زميلاتك؟</h1><p>اكتبيها على الورقة اللاصقة.</p>',
      `<h2>قيمنا الخمس</h2><ul>${VALS.map(v => `<li>${v.n}</li>`).join('')}</ul>`,
      ...VALS.map(v => `<h1>${v.n}</h1><p>${v.d}</p><p class="df">${v.x}</p>`),
      '<h2>نشاط «ماذا لو؟»</h2><ol><li>اقرئي بطاقة الموقف مع مجموعتك.</li><li>ناقشن السؤالين، واستمعن إلى كل رأي.</li><li>اتفقن على تصرف واحد.</li><li>اخترن من تعرض الحل.</li></ol><p class="hi">الوقت: ١٢ دقيقة</p>',
      ...VALS.map((v, i) => `<p class="hi">المجموعة ${AR(i + 1)}: ${v.n}</p><h2 style="font-size:clamp(26px,3.8vw,52px);color:#fff">${v.s}</h2><ol>${v.q.map(q => `<li>${q}</li>`).join('')}</ol>`),
      '<h2>تعهدي هذا الأسبوع</h2><h1 style="font-size:clamp(34px,6vw,84px)">سأصنع الفرق حين…</h1><p>اختاري سلوكًا واحدًا تستطيعين تطبيقه من الغد.</p>',
      `<h2>رأيكِ يهمنا</h2><div class="qq" data-u="${esc(url(w, 1))}"></div><p>امسحي الباركود وعبئي الاستبيان. شكرًا لمشاركتك.</p>`];
    let i = 0; const back = document.activeElement, o = document.createElement('div'); o.className = 'wss'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'عرض الورشة');
    o.innerHTML = '<div class="st" aria-live="polite"></div><div class="nv"><button data-m="-1">السابق</button><button data-m="1">التالي</button><span></span><button data-m="0">إنهاء العرض</button></div>';
    const [pv, nx] = o.querySelectorAll('.nv button');
    const go = k => { i = Math.max(0, Math.min(S.length - 1, k)); o.firstChild.innerHTML = S[i]; o.firstChild.scrollTop = 0; o.querySelector('.nv span').textContent = `${AR(i + 1)} من ${AR(S.length)}`; pv.disabled = !i; nx.disabled = i === S.length - 1;
      const q = o.querySelector('.qq'); if (q) qrSvg(q.dataset.u).then(s => { q.innerHTML = s; }, () => { q.textContent = ''; toast('تعذر رسم الباركود'); }); };
    const end = () => { document.removeEventListener('keydown', key, true); window.removeEventListener('hashchange', end); o.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (back && back.isConnected) back.focus(); };
    const key = e => { if (e.key === 'Escape') end(); else if (['ArrowLeft', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.target.closest('.nv'))) go(i + 1); else if (['ArrowRight', 'PageUp'].includes(e.key)) go(i - 1); else return; e.preventDefault(); };
    o.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) +b.dataset.m ? go(i + +b.dataset.m) : end(); });
    document.addEventListener('keydown', key, true); window.addEventListener('hashchange', end);
    document.body.append(o); go(0); nx.focus(); o.requestFullscreen?.().catch(() => {});
  }

  const save = async (w, ch) => { const x = { ...w, ...ch }; const j = await rpc('ws_save', { p_code: w ? w.code : null, p_title: x.title, p_kind: x.kind, p_date: x.date || null, p_open: x.open !== false }); return j.code; };
  document.addEventListener('click', async e => {
    const el = e.target.closest('#ws-root [data-ws],#ws-root [data-wsgo],#ws-root [data-wsdel]'); if (!el) return;
    const w = W(), a = el.dataset.ws;
    if (el.dataset.wsgo) { cur = el.dataset.wsgo; form = null; return paint(); }
    if (el.dataset.wsdel) {
      const r = w.att.find(x => x.id === +el.dataset.wsdel); if (!r || !confirm(`حذف حضور ${r.name}؟`)) return;
      try { await rpc('ws_attend_del', { p_id: r.id }); toast('تم الحذف'); } catch { toast('تعذر الحذف، حاولي مرة أخرى'); } return load(); }
    if (a === 'new' || a === 'edit') { form = a; paint(); document.querySelector('#ws-form input').focus(); }
    else if (a === 'cancel') { form = null; paint(); }
    else if (a === 'load') { el.disabled = true; el.textContent = 'جارٍ التحديث…'; load(); }
    else if (a === 'show') show(w); else if (a === 'plan') planDoc(w); else if (a === 'cards') cardsDoc(w);
    else if (a === 'attp') attSheet(w, w.att); else if (a === 'attb') attSheet(w); else if (a === 'srvb') srvBlank(w); else if (a === 'srvp') srvRes(w);
    else if (a === 'qrp') { const s = document.querySelector('#ws-root .q0').innerHTML; if (!s.includes('<svg')) return toast('انتظري حتى يظهر الباركود'); sheet('باركود ' + w.title, [`<h1 style="font-size:26pt;margin-top:10mm">${esc(w.title)}</h1><div class="qr">${s}</div><p class="big">امسحي الباركود لتسجيل الحضور وتعبئة الاستبيان</p>`]); }
    else if (a === 'copy') { try { await navigator.clipboard.writeText(url(w)); toast('تم نسخ الرابط'); } catch { prompt('انسخي الرابط:', url(w)); } }
    else if (a === 'open') { el.disabled = true; try { await save(w, { open: !w.open }); toast(w.open ? 'أُغلق التسجيل' : 'فُتح التسجيل'); } catch { toast('تعذر الحفظ، حاولي مرة أخرى'); } load(); }
  });
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'ws-form') return; e.preventDefault();
    const f = new FormData(e.target), b = e.target.querySelector('.on'), v = { title: f.get('t').trim(), kind: f.get('k'), date: f.get('d') }; b.disabled = true;
    try { cur = await save(form === 'edit' ? W() : null, v); form = null; toast('تم الحفظ'); await load(); } catch { b.disabled = false; toast('تعذر الحفظ، حاولي مرة أخرى'); }
  });
  window.WS = { render };
})();
