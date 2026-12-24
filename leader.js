/* بوابة رائدة النشاط — الأنشطة الصفية 1448هـ (المعلمات وبرامجهن من سجل خطة النشاط، والشواهد من أرشيف رائدة النشاط).
   تُحمَّل من index.html عند الدخول برمز رائدة النشاط؛ البيانات في data/l.json (مشفرة بالرمز) يبنيها tools/leader.js.
   LEADER.render(D, view, arg) يعيد HTML الصفحة؛ الأزرار data-go يربطها bind() في index.html. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const RLM = '‏';
  const hd = h => { if (!h) return '—'; const [y, m, d] = h.split('/').map(Number); return ar(d) + RLM + '/' + ar(m) + RLM + '/' + ar(y) + 'هـ'; };
  const WK = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر'];
  const per = n => { const U = ['', 'واحدة', 'اثنتان', 'ثلاث', 'أربع', 'خمس', 'ست', 'سبع', 'ثماني', 'تسع', 'عشر'];
    return n === 1 ? 'حصة واحدة' : n === 2 ? 'حصتين' : n <= 10 ? U[n] + ' حصص' : n === 11 ? 'إحدى عشرة حصة' : n === 12 ? 'اثنتا عشرة حصة' : ar(n) + ' حصة'; };
  const DOM = { 'المواطنة والحياة': '#d9a400', 'الثقافة والفنون': '#e07b1a', 'الرياضة والصحة': '#d93f45', 'العلوم والتقنية': '#0b5d7a', 'النشاط الكشفي': '#0f97a8' };
  const day = g => { const [y, m, d] = String(g).split(/[\/-]/).map(Number); return Date.UTC(y, m - 1, d); };
  const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const ST = { wait: ['لم يبدأ', 'na'], run: ['جارٍ الآن', 'part'], done: ['انتهى', 'ok'], nodate: ['بلا تاريخ في السجل', 'none'] };
  const stateOf = p => !p.from || !p.to ? 'nodate' : today < day(p.from.g) ? 'wait' : today > day(p.to.g) ? 'done' : 'run';
  const evChip = p => p.ev.length ? `<span class="chip s-ok">${ar(p.ev.length)} شاهد</span>` : (p.s === 'done' || p.s === 'run') ? '<span class="chip s-none">لا شواهد</span>' : '<span class="chip s-na">—</span>';

  const CSS = `.cd-chip{display:inline-block;background:#ece9ff;color:#3f33a8;border-radius:99px;padding:2px 9px;font-size:12px;margin:1px 0;white-space:nowrap}.cd-auto{display:inline-block;background:#fff1d6;color:#8a5a00;border-radius:6px;padding:1px 6px;font-size:11px;font-weight:700}
.cd-doms{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.cd-doms .cd-chip{font-size:13px;padding:4px 12px}.cd-f{margin:0 0 10px}.cd-f select{margin-inline-start:6px;padding:6px 8px;border-radius:8px}
.cd-t td small{display:block;color:var(--muted);font-size:12px}.cd-n{text-align:center;white-space:nowrap}.cd-st{display:inline-block;border-radius:99px;padding:2px 10px;font-size:12px;font-weight:700;white-space:nowrap}
.cd-ok{background:#dff5ea;color:#11683f}.cd-run{background:#e6efff;color:#2850a8}.cd-wait{background:#eee;color:#555}.cd-bad{background:#fde4e1;color:#9b2a1e}
@media (prefers-color-scheme:dark){.cd-chip{background:#2f2a55;color:#cfc8ff}.cd-auto{background:#4a3a14;color:#ffd98a}.cd-ok{background:#123b28;color:#8fe0b6}.cd-run{background:#1b2c52;color:#a9c3ff}.cd-wait{background:#333;color:#ccc}.cd-bad{background:#4a1f1a;color:#ffb3a8}}
.ld-h{border-inline-start:5px solid var(--brand);padding:16px 18px;margin-bottom:14px}.ld-h h2{margin:0;font-size:19px}.ld-h p{margin:4px 0 0;color:var(--muted);font-size:13.5px}
.ld-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:16px}.ld-k .card{padding:12px 14px}.ld-k b{display:block;font-size:24px}.ld-k span{color:var(--muted);font-size:12.5px}
.ld-sec{margin:20px 0 10px;font-size:16px}.ld-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}
.ld-tw{overflow-x:auto}.ld-t{width:100%;min-width:760px;border-collapse:separate;border-spacing:0;font-size:13.5px}
.ld-t th{background:var(--soft);color:var(--muted);font-weight:600;font-size:12.5px;text-align:start;padding:8px 10px;border-bottom:1px solid var(--line)}
.ld-t td{padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:middle}.ld-t tr:last-child td{border-bottom:0}
.ld-p{font-weight:700;border-inline-start:5px solid var(--c)}.ld-d{display:block;color:var(--muted);font-size:12px;font-weight:500}
.ld-w b{display:block;font-weight:600}.ld-w span{color:var(--muted);font-size:12px}
.ld-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.ld-tb{display:flex;flex-direction:column;gap:6px;padding:14px 16px;text-align:start;cursor:pointer;font:inherit;color:var(--ink)}.ld-tb:hover{border-color:var(--brand)}
.ld-tb b{font-size:15.5px}.ld-tb small{color:var(--muted)}.ld-dots{display:flex;gap:6px;flex-wrap:wrap}
.ld-dg{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}.ld-db{display:flex;flex-direction:column;gap:4px;padding:14px 16px;text-align:start;cursor:pointer;font:inherit;color:var(--ink);border-top:5px solid var(--c)}.ld-db:hover{border-color:var(--c)}.ld-db b{font-size:16px}.ld-db small{color:var(--muted);font-size:12.5px}
.ld-dn{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.ld-dn button{border:2px solid var(--c);background:var(--card);color:var(--ink);border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.ld-dn button.on{background:var(--c);color:#fff}
.ld-cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}.ld-cc{padding:14px 16px;display:flex;flex-direction:column;gap:10px}.ld-cc h4{margin:0;font-size:16px;display:flex;justify-content:space-between;gap:8px;align-items:center}.ld-pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.ld-pair button{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--soft);cursor:pointer;font:inherit;color:var(--ink);text-align:start}.ld-pair button:hover{border-color:var(--brand)}.ld-pair small{color:var(--muted);font-size:12px}.ld-mate{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px;font-size:13.5px}
.ld-m-note{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:10px 14px;font-size:13px;color:var(--muted);margin-bottom:14px}
.ld-hero{display:flex;gap:18px;align-items:center;padding:16px 18px;margin-bottom:12px}.ld-hero .big{font-size:44px;font-weight:800;line-height:1}.ld-hero p{margin:6px 0 0;color:var(--muted);font-size:13px}
.ld-ring{--v:0;width:96px;height:96px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;background:conic-gradient(var(--brand) calc(var(--v)*1%),var(--soft) 0)}.ld-ring>div{width:74px;height:74px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-weight:800;font-size:20px}
.ld-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px}.ld-2>.card{padding:14px 16px;min-width:0}.ld-2 h4{margin:0 0 10px;font-size:15px}
.ld-bars{display:grid;gap:8px}.ld-bar{display:grid;grid-template-columns:minmax(90px,150px) 1fr 44px;gap:10px;align-items:center;font-size:13px}.ld-bar .tr{height:12px;background:var(--soft);border-radius:999px;overflow:hidden}.ld-bar .fl{height:100%;display:block;background:var(--brand);border-radius:999px}.ld-bar .v{font-weight:700;text-align:end}.ld-bar .nm{display:flex;gap:6px;align-items:center;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ld-sw{width:10px;height:10px;border-radius:3px;flex:0 0 auto}
.ld-cols{display:flex;align-items:flex-end;gap:4px;height:140px;padding-top:8px;border-bottom:1px solid var(--line)}.ld-col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;height:100%;min-width:0}.ld-col i{display:block;width:100%;max-width:26px;background:var(--brand);border-radius:4px 4px 0 0}.ld-col.now i{background:var(--part)}.ld-col b{font-size:11px}.ld-xl{display:flex;gap:4px}.ld-xl span{flex:1;text-align:center;font-size:10.5px;color:var(--muted)}
.ld-lv{display:inline-block;padding:1px 9px;border-radius:999px;font-size:12px;font-weight:700}.ld-lv.a,.ld-lv.b{background:var(--ok-bg);color:var(--ok)}.ld-lv.c{background:var(--part-bg);color:var(--part)}.ld-lv.d{background:var(--none-bg);color:var(--none)}.ld-lv.n{background:var(--na-bg);color:var(--na)}
.ld-nav{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px}.ld-nav .bc{display:flex;flex-wrap:wrap;gap:4px;align-items:center;color:var(--muted);font-size:13.5px}.ld-nav .bc button{all:unset;cursor:pointer;color:var(--brand-2);font-weight:600}.ld-nav .bc button:hover{text-decoration:underline}.ld-nav .bc b{color:var(--ink)}
.ld-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin-bottom:16px}.ld-hb{display:flex;flex-direction:column;gap:4px;padding:18px;min-height:96px;border:1px solid var(--line);border-top:5px solid var(--c);border-radius:16px;background:var(--card);box-shadow:var(--shadow);cursor:pointer;text-align:start;font:inherit;color:var(--ink)}.ld-hb:hover{border-color:var(--c)}.ld-hb:focus-visible{outline:3px solid var(--c);outline-offset:2px}.ld-hb b{font-size:17px}.ld-hb small{color:var(--muted);font-size:13px}
.ld-fo{display:grid;gap:10px}.ld-fo details{padding:12px 16px}.ld-fo summary{cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center;font-weight:700}.ld-fo ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}.ld-fo li{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:6px 10px;border:1px solid var(--line);border-radius:10px;font-size:13.5px}
@media (max-width:560px){.ld-hub{grid-template-columns:repeat(2,minmax(0,1fr))}.ld-hb{padding:14px 12px;min-height:84px}.ld-hb b{font-size:15px}}
.ld-st{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.ld-st>div{padding:10px 14px;min-width:130px}.ld-st small{display:block;color:var(--muted);font-size:12px}.ld-st b{font-size:15px}
.ld-ev{padding:14px 16px;display:grid;gap:12px;margin-bottom:14px}.ld-ev h4{margin:0;font-size:15.5px}.ld-ev .row2{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ld-ev input[type=number]{width:96px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--soft);font:inherit;font-size:18px;font-weight:700;text-align:center}
.ld-ev input[type=range]{flex:1;min-width:160px;accent-color:var(--brand)}.ld-ev textarea{width:100%;min-height:80px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--soft);font:inherit;resize:vertical}
.ld-seen{border:2px solid var(--ok);background:var(--card);color:var(--ok);border-radius:12px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer}.ld-seen.on{background:var(--ok);color:#fff}
.ld-msg{font-size:13px;color:var(--muted)}.ld-msg.err{color:var(--none)}
.oc-add{padding:16px;display:grid;gap:10px}.oc-add h3{margin:0;font-size:16px}.oc-add label,.oc-pl{display:grid;gap:4px;font-size:13.5px;color:var(--muted)}.oc-add input,.oc-pl input{font:inherit;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:9px 11px}
.oc-qr{display:flex;gap:16px;align-items:flex-start;padding:16px;flex-wrap:wrap}.oc-qr .qr{width:150px;flex:0 0 150px;background:#fff;border-radius:10px;padding:4px}.oc-qi{flex:1 1 260px;display:grid;gap:10px;min-width:0}.oc-u{font-size:13px;background:var(--soft);border-radius:8px;padding:6px 10px;overflow-wrap:anywhere}.oc-bt{display:flex;flex-wrap:wrap;gap:6px}
.oc-f{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px}.oc-f select{font:inherit;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:7px 10px}
.oc-ms{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px}.oc-m{padding:14px 16px;border-top:4px solid var(--line)}.oc-m.star{border-top-color:#b7791f}.oc-mh{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}.oc-mh span{color:var(--muted);font-size:12.5px}.oc-m p{margin:8px 0 10px;line-height:1.85;overflow-wrap:anywhere}.oc-mb{display:flex;gap:6px}
.oc-card{padding:0;margin-top:12px}.oc-card summary{cursor:pointer;padding:16px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;list-style-position:inside}.oc-card summary b{font-size:16px}.oc-card summary span{color:var(--muted);font-size:13px}.oc-card[open] summary{border-bottom:1px solid var(--line)}
.oc-card>p,.oc-card>.oc-g,.oc-card>.oc-bt{margin:12px 16px}.oc-card>.oc-bt{margin-bottom:16px;align-items:center}
.oc-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.oc-g>label{display:grid;gap:4px;font-size:13.5px;color:var(--muted);align-content:start}.oc-g .oc-w{grid-column:1/-1}
.oc-g input:not([type=checkbox]),.oc-g select{font:inherit;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-width:0}
.oc-g fieldset{border:1px solid var(--line);border-radius:12px;padding:8px 12px 12px;margin:0}.oc-g legend{font-size:13.5px;color:var(--muted);padding:0 6px;display:flex;gap:8px;align-items:center}
.oc-cks{display:flex;flex-wrap:wrap;gap:6px 14px}.oc-ck{display:inline-flex;gap:6px;align-items:center;font-size:14px;color:var(--ink);cursor:pointer}.oc-ck input{width:17px;height:17px;accent-color:var(--brand)}
.oc-sug{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.oc-lock{padding:16px;display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:12px}.oc-lock span{color:var(--muted);font-size:13px}.oc-ot{display:flex;gap:8px;align-items:center;font-size:13.5px;color:var(--muted);margin-top:8px}.oc-ot input{flex:1}
.oc-g textarea{font:inherit;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:8px 10px;resize:vertical}
.oc-st{font-size:13px;font-weight:600;border-radius:999px;padding:2px 10px}.oc-st.wait{background:var(--part-bg);color:var(--part)}.oc-st.ok{background:var(--ok-bg);color:var(--ok)}.oc-st.err{background:var(--none-bg);color:var(--none)}
.ld-fold{padding:12px 16px;margin-bottom:10px}.ld-fold summary{cursor:pointer;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;font-weight:700}
.ld-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:10px}.ld-it{display:flex;flex-direction:column;gap:4px;border:1px solid var(--line);border-radius:10px;overflow:hidden;text-decoration:none;color:var(--ink);background:var(--card)}
.ld-it .th{aspect-ratio:4/3;max-width:100%;background:var(--soft);display:grid;place-items:center;color:var(--muted);font-size:12px;overflow:hidden}.ld-it .th img{width:100%;height:100%;object-fit:cover}.ld-it span{padding:4px 8px 6px;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ld-tools{padding:14px 16px;display:grid;gap:10px;margin-bottom:14px}.ld-tools h4{margin:0;font-size:15px}.ld-tools .row2{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ld-tools select,.ld-tools input[type=text],.ld-flt select,.ld-flt input{padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--soft);font:inherit;min-width:0}
.ld-flt{display:grid;grid-template-columns:2fr repeat(4,minmax(0,1fr));gap:8px;margin-bottom:12px}@media (max-width:760px){.ld-flt{grid-template-columns:1fr 1fr}.ld-flt input{grid-column:1/-1}}
.ld-pg{font-weight:700;cursor:pointer;background:none;border:0;padding:0;font:inherit;color:var(--ink);text-align:start}.ld-pg:hover{color:var(--brand-2);text-decoration:underline}
.ld-f{display:grid;gap:6px;margin-top:8px}.ld-f a{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;text-decoration:none;color:var(--ink);background:var(--card)}
.ld-f a span{color:var(--muted);font-size:12px;white-space:nowrap}
.ld-row{display:flex;gap:6px;align-items:stretch}.ld-row>a{flex:1;min-width:0}
.ld-del{border:1px solid var(--line);background:var(--card);color:var(--none);border-radius:10px;padding:4px 10px;font:inherit;font-size:12.5px;cursor:pointer}.ld-del:hover{border-color:var(--none)}.ld-del:disabled{opacity:.5;cursor:wait}
.ld-cell{display:flex;flex-direction:column;gap:4px}.ld-cell .ld-del{padding:3px 6px}
.ld-dup{outline:2px solid var(--none);outline-offset:-1px}
.ld-al{padding:14px 16px;display:grid;gap:10px;margin-bottom:12px;border-inline-start:4px solid #b4443c}.ld-alh{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}.ld-alh label{display:flex;gap:8px;align-items:center;cursor:pointer;font-size:15.5px}.ld-alh input{width:18px;height:18px;accent-color:var(--brand)}
.ld-alt{width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--soft);font:inherit;font-size:14px;line-height:1.7;resize:vertical}.ld-al .ld-links{margin:0}.ld-empty{color:var(--muted);font-size:13px;padding:6px 0}
.ld-kb{display:grid;grid-template-columns:repeat(4,minmax(200px,1fr));gap:10px;overflow-x:auto;padding-bottom:6px}.ld-kc{background:var(--soft);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:8px;border-top:4px solid var(--c);min-width:0}
.ld-kc h5{margin:0;font-size:14px;display:flex;justify-content:space-between;color:var(--c)}.ld-kc h5 span{background:var(--card);border-radius:99px;padding:0 9px;font-size:12.5px}
.ld-ki{display:flex;flex-direction:column;gap:2px;text-align:start;background:var(--card);border:1px solid var(--line);border-inline-start:4px solid var(--d);border-radius:10px;padding:8px 10px;font:inherit;color:var(--ink);cursor:pointer}.ld-ki:hover{border-color:var(--brand)}.ld-ki b{font-size:13.5px}.ld-ki small{color:var(--muted);font-size:12px}
.ld-ring.sm{width:58px;height:58px}.ld-ring.sm>div{width:44px;height:44px;font-size:12.5px}
.ld-k4{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}.ld-k .nr-ks,.ld-k small{display:block;color:var(--muted);font-size:11.5px;margin-top:2px}
.ld-vb{display:flex;align-items:flex-end;gap:14px;height:180px;padding-top:22px;border-bottom:1px solid var(--line)}.ld-vc{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;min-width:0}.ld-vc i{display:block;width:100%;max-width:64px;border-radius:8px 8px 0 0;min-height:2px}.ld-vc b{font-size:13px}.ld-vx{gap:14px}.ld-vx span{font-size:12px}
.ld-tpl{display:flex;flex-wrap:wrap;gap:6px}.ld-tpl button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:7px 16px;font:inherit;font-weight:600;cursor:pointer}.ld-tpl button.on{background:var(--brand);border-color:var(--brand);color:var(--brand-ink)}
.ld-rv{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px;margin-bottom:12px}
.ld-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.ld-cal>div{min-height:84px;border:1px solid var(--line);border-radius:10px;background:var(--card);padding:6px;display:flex;flex-direction:column;gap:3px;min-width:0}.ld-cal .hd{min-height:0;border:0;background:none;text-align:center;color:var(--muted);font-size:12.5px;font-weight:700}
.ld-cal .off{background:none;border-style:dashed;opacity:.5}.ld-cal .td{border:2px solid var(--brand)}.ld-cal .dn{font-weight:800;font-size:13px}.ld-cal .dn small{font-weight:400;color:var(--muted);font-size:10.5px;margin-inline-start:4px}
.ld-cal .ev{all:unset;cursor:pointer;display:block;font-size:11.5px;line-height:1.35;border-radius:6px;padding:2px 5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:var(--ok-bg);color:var(--ok)}.ld-cal .ev.k{background:var(--part-bg);color:var(--part)}
@media (max-width:640px){.ld-cal{gap:3px}.ld-cal>div{min-height:58px;padding:3px}.ld-cal .ev{font-size:10px;padding:1px 3px}.ld-cal .dn small{display:none}}
.ld-wk{display:grid;grid-template-columns:120px repeat(5,minmax(120px,1fr));gap:6px;min-width:760px}.ld-wk>div{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:8px;display:flex;flex-direction:column;gap:5px;min-width:0}
.ld-wk .hd{background:var(--soft);font-weight:700;text-align:center;justify-content:center}.ld-wk .rh{background:var(--soft);font-weight:700;justify-content:center}
.ld-wk .it{border-radius:8px;padding:5px 7px;font-size:12px;line-height:1.45}.ld-wk .it b{display:block;font-size:12.5px}
.ld-book{display:grid;grid-template-columns:minmax(0,260px) 1fr;gap:16px;align-items:start}@media (max-width:640px){.ld-book{grid-template-columns:1fr}}
.ld-cover{aspect-ratio:210/297;max-width:100%;border-radius:12px;background:linear-gradient(170deg,var(--soft),var(--card));border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;text-align:center;padding:18px}.ld-cover b{font-size:20px;color:var(--brand-2)}.ld-cover span{color:var(--muted);font-size:13px}
.ld-toc{list-style:none;margin:0;padding:0;display:grid;gap:6px}.ld-toc li{display:flex;gap:8px;align-items:baseline}.ld-toc li i{flex:1;border-bottom:1px dotted var(--line)}`;
  function style() { if (document.getElementById('ld-css')) return; const s = document.createElement('style'); s.id = 'ld-css'; s.textContent = CSS; document.head.appendChild(s); }

  function prep(D) {
    if (D._prep) return; D._prep = 1;
    D.teachers.forEach((t, i) => { t.i = i; t.p.forEach(p => { p.s = stateOf(p); p.t = t; }); });
    D.all = D.teachers.flatMap(t => t.p);
    D.cls = [...new Set(D.teachers.map(t => t.cls))].map(c => ({ c, T: D.teachers.filter(t => t.cls === c) }));
    const GR = ['أول متوسط', 'ثاني متوسط', 'ثالث متوسط'];
    D.cls.forEach((c, k) => { c.k = k; c.g = GR.find(g => c.c.startsWith(g)) || c.c; c.no = +(c.c.match(/(\d+)\s*$/) || [0, 0])[1]; });
    D.grades = GR.map(g => ({ g, C: D.cls.filter(c => c.g === g).sort((a, b) => a.no - b.no) })).filter(x => x.C.length);
    D.weeks = D.weeks || []; D.folders = D.folders || []; D.reports = D.reports || []; D.evals = D.evals || {};
    // سجل البرنامج = الفصل + اسم البرنامج؛ تشترك فيه معلمات الفصل المسند إليهن (بلا نسخ)
    const RM = {};
    D.all.forEach(p => { const pc = p.cls || p.t.cls, key = pc + ' | ' + p.n;   // p.cls: برنامج خاص بالمعلمة في فصل آخر
      const r = RM[key] = RM[key] || { key, cls: pc, n: p.n, dom: p.dom, need: p.need, from: p.from, to: p.to, s: p.s, P: [] };
      r.P.push(p); p.rec = r; });
    D.recs = Object.values(RM).sort((a, b) => a.cls.localeCompare(b.cls, 'ar') || a.n.localeCompare(b.n, 'ar'));
    D.recs.forEach((r, i) => { r.i = i; r.T = r.P.map(p => p.t); });
    // أعمال المعلمتين في البرنامج المشترك موحدة (طلب المستخدمة 2026-11-01): شواهد إحداهما وتقريرها يُحسبان للأخرى
    D.recs.forEach(r => { if (r.P.length < 2) return; const u = k => { const seen = new Set(); return r.P.flatMap(p => p[k] || []).filter(f => !seen.has(f.id) && seen.add(f.id)); };
      const ev = u('ev'), rp = u('rep'); r.P.forEach(p => { p.ev = ev; p.rep = rp; }); });
    loadEvals(D);
    D.teachers.forEach(t => { t.mates = D.teachers.filter(x => x.cls === t.cls && x !== t); });
    D.doms = Object.keys(DOM).filter(d => D.all.some(p => p.dom === d)).concat([...new Set(D.all.map(p => p.dom))].filter(d => !DOM[d]));
  }
  const when = x => x ? `<b>${esc(x.d)} ${hd(x.h)}</b><span>الأسبوع ${WK[x.w] || ar(x.w)}</span>` : '—';
  const btn = (u, l, ghost) => u ? `<a class="btn sm${ghost ? ' ghost' : ''}" href="${esc(u)}" target="_blank" rel="noopener">${l}</a>` : '';
  const progRow = (p, withTeacher) => `<tr>
    ${withTeacher ? `<td><button class="btn sm ghost" data-go="lt/${p.t.i}">${esc(p.t.name)}</button><span class="ld-d">${esc(p.t.cls)}</span></td>` : ''}
    <td class="ld-p" style="--c:${DOM[p.dom] || 'var(--line)'}">${p.rec ? `<button class="ld-pg" data-go="lb/${p.rec.i}">${esc(p.n)}</button>` : esc(p.n)}<span class="ld-d">${esc(p.dom)}</span></td>
    <td>${per(p.need)}</td><td class="ld-w">${when(p.from)}</td><td class="ld-w">${when(p.to)}</td>
    <td><span class="chip s-${ST[p.s][1]}">${ST[p.s][0]}</span></td><td>${evChip(p)}</td>
    <td>${btn(p.evUrl, 'الشواهد')} ${btn(p.repUrl, 'قياس الأثر والتقرير', 1)}</td></tr>`;
  const table = (rows, withTeacher) => `<div class="card ld-tw"><table class="ld-t"><thead><tr>${withTeacher ? '<th>المعلمة</th>' : ''}<th>البرنامج</th><th>عدد الحصص</th><th>البداية</th><th>النهاية</th><th>الحالة</th><th>الشواهد</th><th>المجلدات</th></tr></thead><tbody>${rows.map(p => progRow(p, withTeacher)).join('')}</tbody></table></div>`;

  const NUM = ['', 'واحد', 'اثنين', 'ثلاثة', 'أربعة', 'خمسة'];
  const clsName = c => `فصل ${c.g} ${NUM[c.no] || ar(c.no)}`;
  // شريط التنقل: «→ رجوع» إلى الصفحة الأعلى + مسار الصفحات
  const nav = (...L) => `<div class="ld-nav"><button class="btn sm" data-go="${L.length > 1 ? L[L.length - 2][0] : 'start'}">→ رجوع</button><span class="bc">${[['start', 'الرئيسية']].concat(L).map(([h, t], i, A) => i === A.length - 1 ? `<b>${esc(t)}</b>` : `<button data-go="${h}">${esc(t)}</button>`).join(' ‹ ')}</span></div>`;
  const hubBtn = (go, t, sub, c) => `<button class="ld-hb" style="--c:${c}" data-go="${go}"><b>${t}</b><small>${sub}</small></button>`;
  // «المسابقات» (2026-10-26): زر لكل مسابقة مفعّلة ← رمز QR ورابط مجلدها. المرفوعة يدويًا («الفصل الأول ١٤٤٨/ملف المسابقات») ثابتة هنا،
  // ومسابقات الأرشيف («7. ملف المسابقات») التي فيها ملفات تُضاف وحدها
  const COMP_UP = [['مسابقة الأمن السيبراني', '1Ftn9m29akwOfDmYafje8pXGf3Ejv2J4X'], ['مسابقة درع عسير', '1arN7dmt1EECiToIBGm-qcEBB-3wZTG71'], ['مسابقة القرآن الكريم', '1jhVfE0MvG37ADsdGhMJBVAJ8fQkpEtAV'],
    ['مسابقة المعرفة الإحصائية', '13C4jqjYznIGzcVp-3VILIIlkdiEP1njn'], ['تقارير المسابقات', '16M3kAcprjNu17nP4Is56OsBDKzhrGLhu']].map(([n, id]) => ({ n, url: 'https://drive.google.com/drive/folders/' + id }));
  const comps = D => COMP_UP.concat((((D.folders || []).find(f => /ملف المسابقات/.test(f.n)) || {}).subs || []).filter(s => s.count > 0).map(s => ({ n: s.n, url: s.url, count: s.count })));
  const compsPage = D => { const L = comps(D); return nav(['lk', 'المسابقات']) + `<div class="card ld-h"><h2>المسابقات المفعّلة (${ar(L.length)})</h2><p>لكل مسابقة رمز QR ورابط لمجلد ملفاتها: التقارير والشهادات ومشاركات الطالبات</p></div>
    <div class="ld-hub">${L.map((c, i) => hubBtn('lk/' + i, esc(c.n), c.count ? (c.count === 1 ? 'ملف واحد في الأرشيف' : `${ar(c.count)} ملفات في الأرشيف`) : 'مجلد الملفات المرفوعة', '#2f6fb0')).join('')}</div>`; };
  const comp = (D, i) => { const c = comps(D)[i]; if (!c) return nav(['lk', 'المسابقات']) + '<p class="ld-empty">المسابقة غير موجودة.</p>';
    return nav(['lk', 'المسابقات'], ['lk/' + i, c.n]) + `<div class="card ld-h"><h2>${esc(c.n)}</h2></div>
    <div class="card oc-qr"><div class="qr" data-qr="${esc(c.url)}"></div><div class="oc-qi"><p>امسحي الرمز أو افتحي المجلد لعرض ملفات المسابقة.</p><div class="oc-u">${esc(c.url)}</div>
    <div class="oc-bt"><a class="btn sm" href="${esc(c.url)}" target="_blank" rel="noopener">فتح المجلد</a></div></div></div>`; };
  // «الأنشطة الصفية»: أربعة أزرار فقط (طلب رائدة النشاط)
  function classHub(D) {
    return nav(['lg', 'الأنشطة الصفية']) + `<div class="card ld-h"><h2>الأنشطة الصفية</h2><p>${ar(D.all.length)} نشاطًا · ${ar(D.teachers.length)} معلمة · الفصل الدراسي الأول ١٤٤٨هـ</p></div>
    <div class="ld-hub">
      ${hubBtn('lts', 'المعلمات', `${ar(D.teachers.length)} معلمة مع زميلاتهن في الفصل`, '#2f6fb0')}
      ${hubBtn('ld', 'المجالات', `${ar(D.doms.length)} مجالات`, '#b7791f')}
      ${hubBtn('lf', 'المجلدات', `أقسام الأرشيف · ${ar(D.folders.length)} أقسام`, '#6b7280')}
      ${hubBtn('lm', 'لوحة المؤشرات', 'قوة الشواهد وتحقق التنفيذ', '#8a6f52')}
    </div>` + kanban(D);
  }
  // «لوحة الحالات» (نموذج ج، 2026-11-12): أربعة أعمدة حسب حالة سجل البرنامج، وكل برنامج بطاقة تفتح صفحته
  function kanban(D) {
    const C = [['wait', 'لم يبدأ', 'var(--na)', r => r.s === 'wait' || r.s === 'nodate'], ['run', 'جارٍ الآن', 'var(--part)', r => r.s === 'run'],
      ['bad', 'انتهى بلا شواهد', 'var(--none)', r => r.s === 'done' && !recFiles(r).length], ['ok', 'انتهى وله شواهد', 'var(--ok)', r => r.s === 'done' && recFiles(r).length > 0]];
    return `<h3 class="ld-sec">لوحة الحالات (${ar(D.recs.length)} برنامجًا)</h3><div class="ld-kb">${C.map(([k, t, c, f]) => { const R = D.recs.filter(f);
      return `<div class="ld-kc" style="--c:${c}"><h5>${t} <span>${ar(R.length)}</span></h5>${R.map(r => `<button class="ld-ki" data-go="lb/${r.i}" style="--d:${DOM[r.dom] || 'var(--line)'}"><b>${esc(r.n)}</b><small>${esc(r.cls)} · ${r.T.map(t => esc(t.name)).join(' و ')}</small>
        <small>${k === 'wait' ? (r.from ? 'يبدأ ' + hd(r.from.h) : 'بلا تاريخ') : k === 'run' ? (r.to ? 'ينتهي ' + hd(r.to.h) : '') + ' · ' + (recFiles(r).length ? ar(recFiles(r).length) + ' ملف' : 'لا ملفات') : k === 'bad' ? 'انتهى ' + hd(r.to.h) : ar(recFiles(r).length) + ' ملف'}</small></button>`).join('') || '<p class="ld-empty">لا يوجد</p>'}</div>`; }).join('')}</div>`;
  }
  function grades(D) {
    return nav(['lg', 'الأنشطة الصفية']) + `<div class="card ld-h"><h2>الأنشطة الصفية</h2><p>اختاري الصف الدراسي</p></div><div class="ld-hub">${D.grades.map((g, i) => {
      const L = g.C.flatMap(c => c.T.flatMap(t => t.p));
      return hubBtn('lg/' + i, 'الصف ' + esc(g.g), `${ar(g.C.length)} فصول · ${ar(L.length)} نشاطًا · ${ar(L.filter(p => p.s === 'run').length)} جارٍ`, 'var(--brand)'); }).join('')}</div>`;
  }
  function grade(D, i) {
    const g = D.grades[i]; if (!g) return grades(D);
    return nav(['lg', 'الأنشطة الصفية'], ['lg/' + i, 'الصف ' + g.g]) + `<div class="card ld-h"><h2>الصف ${esc(g.g)}</h2><p>اختاري الفصل</p></div><div class="ld-hub">${g.C.map(c => {
      const L = c.T.flatMap(t => t.p);
      return hubBtn('lc/' + c.k, esc(clsName(c)), `${c.T.map(t => esc(t.name)).join(' و ')} · ${ar(new Set(L.map(p => p.n)).size)} أنشطة · ${ar(c.T[0].students)} طالبة`, 'var(--brand)'); }).join('')}</div>`;
  }
  // المكرر = نفس الاسم (بلا « (2)» ونحوها) ونفس الحجم في القائمة نفسها؛ تبقى الأقدم أصلًا وتُعلَّم الباقية «مكرر»
  const dupIds = F => { const seen = {}, d = new Set();
    F.slice().sort((a, b) => String(a.t).localeCompare(String(b.t))).forEach(f => { const k = f.n.replace(/\s*\(\d+\)(?=\.[^.]*$)/, '') + '|' + f.s; if (seen[k]) d.add(f.id); else seen[k] = 1; });
    return d; };
  const dupChip = '<span class="chip s-none">مكرر</span>';
  const delBtn = f => `<button class="ld-del" data-del="${esc(f.id)}" data-n="${esc(f.n)}" title="نقل إلى سلة المحذوفات في Drive">حذف</button>`;
  const fileLink = (f, dup) => `<div class="ld-row"><a href="https://drive.google.com/file/d/${esc(f.id)}/view" target="_blank" rel="noopener"${dup ? ' class="ld-dup"' : ''}><b>${esc(f.n)}</b><span>${dup ? dupChip + ' ' : ''}${new Date(f.t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long' })}</span></a>${delBtn(f)}</div>`;
  const fileList = F => { const d = dupIds(F); return `<div class="ld-f">${F.map(f => fileLink(f, d.has(f.id))).join('')}</div>`; };
  function nonClass(D) {
    const n = D.weeks.reduce((a, w) => a + w.files.length + w.subs.reduce((b, s) => b + s.files.length, 0), 0);
    return nav(['ln', 'الأنشطة اللاصفية']) + `<div class="card ld-h"><h2>الأنشطة اللاصفية</h2><p>الفترات اللاصفية (الإذاعة والاصطفاف الصباحي والصلاة) حسب الأسبوع · ${ar(n)} تقريرًا · من «1. التقارير / التقارير اللاصفية (الفترات)»</p></div>
    <div class="ld-fo">${D.weeks.map(w => { const c = w.files.length + w.subs.reduce((b, s) => b + s.files.length, 0);
      return `<details class="card"${c ? ' open' : ''}><summary><span>${esc(w.n)}</span><span class="chip ${c ? 's-ok' : 's-na'}">${ar(c)} تقرير</span></summary>
        ${w.files.length ? fileList(w.files) : ''}
        ${w.subs.map(s => `<p class="ld-empty" style="margin:10px 0 4px">${esc(s.n)}</p>${s.files.length ? fileList(s.files) : '<p class="ld-empty">لا تقارير.</p>'}`).join('')}
        <div class="ld-links" style="margin-top:8px">${btn(w.url, 'فتح مجلد الأسبوع', 1)}</div></details>`; }).join('') || '<p class="ld-empty">لا توجد أسابيع.</p>'}</div>`;
  }
  function teachersPage(D) {
    return nav(['lg', 'الأنشطة الصفية'], ['lts', 'المعلمات']) + `<div class="card ld-h"><h2>المعلمات</h2><p>كل معلمة مع زميلتها في الفصل؛ اضغطي اسم المعلمة لعرض أنشطتها</p></div>` + classCards(D);
  }
  function domainsPage(D) {
    return nav(['lg', 'الأنشطة الصفية'], ['ld', 'المجالات']) + `<div class="card ld-h"><h2>المجالات</h2><p>المجالات المعتمدة في سجل خطة النشاط</p></div>` + domCards(D);
  }
  function foldersPage(D) {
    return nav(['lg', 'الأنشطة الصفية'], ['lf', 'المجلدات']) + `<div class="card ld-h"><h2>المجلدات</h2><p>أقسام أرشيف «الفصل الدراسي الأول 1448هـ» كما هي في Drive، وعدد الملفات في كل قسم</p></div>
    <div class="ld-links">${btn(D.archive, 'فتح الأرشيف كاملًا')} ${btn(D.db, 'قاعدة الأنشطة الصفية', 1)}</div>
    <div class="ld-fo">${D.folders.map(f => `<details class="card"><summary><span>${esc(f.n)}</span><span class="chip s-na">${ar(f.count)} ملف</span></summary>
      <ul>${f.subs.map(x => `<li><span>${esc(x.n)}</span><span style="display:flex;gap:8px;align-items:center"><span class="muted">${ar(x.count)} ملف</span>${btn(x.url, 'فتح', 1)}</span></li>`).join('') || '<li>لا مجلدات فرعية</li>'}</ul>
      <div class="ld-links" style="margin-top:8px">${btn(f.url, 'فتح القسم')}</div></details>`).join('')}</div>`;
  }
  // «تحميل الكل» للطباعة: ملف PDF واحد لكل نوع (tools/act_reports.py)؛ مشفر بمفتاح في ملف الرائدة (D.ar.key) ويُفك في المتصفح
  const arAll = D => { const A = D.ar; if (!A || !(A.cls || A.non)) return '';
    const b = (k, l) => A[k] ? `<button class="btn" data-arl="${k}">${l} — ${ar(A[k].count)} تقارير · ${ar(A[k].pages)} صفحة</button>` : '';
    const ord = (k, t, how) => A[k] && A[k].items ? `<details class="ld-fold" style="margin:0"><summary>ترتيب ${t} في الملف (${how})</summary><ol style="margin:8px 0 0;padding-inline-start:22px;font-size:13px;line-height:1.9">${A[k].items.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>` : '';
    return `<div class="card ld-tools"><h4>تحميل الكل للطباعة (ملف PDF واحد)</h4><div class="row2">${b('cls', 'الأنشطة الصفية')} ${b('non', 'الأنشطة اللاصفية')}<span class="ld-msg" id="arlMsg"></span></div>
      ${ord('cls', 'الأنشطة الصفية', 'الصف ← الفصل ← المجال ← البرنامج')}${ord('non', 'الأنشطة اللاصفية', 'الأسبوع ← الفصل')}</div>`; };
  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-arl]'); if (!b) return;
    const A = D_().ar, it = A[b.dataset.arl], msg = document.getElementById('arlMsg'), old = b.textContent;
    b.disabled = true; b.textContent = 'جارٍ التجهيز…';
    try {
      const key = await crypto.subtle.importKey('raw', Uint8Array.from(A.key.match(/../g).map(h => parseInt(h, 16))), 'AES-GCM', false, ['decrypt']);
      const r = await fetch(it.bin + '?t=' + Date.now(), { cache: 'no-cache' }); if (!r.ok) throw new Error('net');
      const u = new Uint8Array(await r.arrayBuffer()), pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12) }, key, u.subarray(12));
      const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' })), a = document.createElement('a');
      a.href = url; a.download = (b.dataset.arl === 'cls' ? 'تقارير الأنشطة الصفية' : 'تقارير الأنشطة اللاصفية') + ' - 1448هـ.pdf'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 120000); if (msg) msg.textContent = 'تم التحميل';
    } catch { if (msg) { msg.textContent = 'تعذّر التحميل، حاولي مرة أخرى'; msg.className = 'ld-msg err'; } }
    finally { b.disabled = false; b.textContent = old; }
  });
  function reportsPage(D) {
    const R = D.reports.slice().sort((a, b) => a.p.localeCompare(b.p, 'ar') || a.n.localeCompare(b.n, 'ar'));
    const groups = [...new Set(R.map(r => r.p))];
    const z = D.zip;
    return nav(['lr', 'ملف إنجاز النشاط الطلابي']) + arAll(D) + `<div class="card ld-h"><h2>ملف إنجاز النشاط الطلابي (${ar(R.length)})</h2><p>كل تقارير PDF في الأرشيف: التقارير الصفية واللاصفية، والجاهزة للختم، وتقارير البرامج</p></div>
    <div class="ld-links">${z ? `<a class="btn" href="https://drive.google.com/uc?export=download&id=${esc(z.id)}" target="_blank" rel="noopener">تحميل كل التقارير دفعة واحدة (ZIP)</a> <a class="btn ghost" href="https://drive.google.com/file/d/${esc(z.id)}/view" target="_blank" rel="noopener">عرض الملف المضغوط</a>
      <span class="ld-empty">آخر تجميع: ${new Date(z.t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long' })}</span>` : '<span class="ld-empty">يُجهَّز ملف التحميل الكامل مع التحديث القادم.</span>'}</div>
    ${groups.map(g => `<h3 class="ld-sec">${esc(g)}</h3>${fileList(R.filter(r => r.p === g))}`).join('') || '<p class="ld-empty">لا توجد تقارير بعد.</p>'}`;
  }
  /* ── التقييم: يُقرأ ويُحفظ في «قاعدة الأنشطة الصفية» (ورقة «التقييم») عبر نظام Apps Script؛ لا يُحفظ في المتصفح ── */
  const code = () => { try { return sessionCode; } catch { return ''; } };
  async function api(body) {   // POST نص JSON (بلا طلب تمهيدي)؛ إعادة المحاولة لأن خادم Google يفشل أحيانًا
    let last = 'تعذر الاتصال';
    for (let i = 0; i < 3; i++) {
      try { const r = await fetch(window.__LD.api, { method: 'POST', signal: AbortSignal.timeout ? AbortSignal.timeout(45000) : undefined, headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ code: code() }, body)) });
        const t = await r.text(); if (t[0] !== '{') throw new Error('رد غير متوقع'); const j = JSON.parse(t); if (!j.ok) throw new Error(j.error); return j; }
      catch (e) { last = e.message; if (/غير مصرح|غير معروف|ليس من مجلدات|فارغ/.test(last)) break; await new Promise(o => setTimeout(o, 800)); }
    }
    throw new Error(last);
  }
  function loadEvals(D) {   // أحدث التقييمات عند فتح البوابة (الملف المشفر قد يكون أقدم منها)
    if (!D.api || D._evLoading) return; D._evLoading = 1; window.__LD = D;
    fetch(D.api + '?' + new URLSearchParams({ op: 'ct', a: 'evals', code: code() })).then(r => r.json()).then(j => {
      if (j.ok) { D.evals = j.evals || {}; if (location.hash === '#lb') { if (document.getElementById('lbOut')) filterPrograms(); } else if (typeof route === 'function' && !(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) { const y = window.scrollY; route(); window.scrollTo(0, y); } }
    }).catch(() => {});
  }
  const evOf = r => D_().evals[r.key] || {};
  const D_ = () => window.__LD;
  const recFiles = r => r.P.flatMap(p => p.ev.concat(p.rep, ...(p.more || []).map(m => m.files)));
  const seenChip = e => e.seen ? '<span class="chip s-ok">تم الاطلاع</span>' : '<span class="chip s-na">لم يُطَّلع</span>';
  const gradeChip = e => e.grade === null || e.grade === undefined ? '<span class="chip s-na">بلا درجة</span>' : `<span class="ld-lv ${LV(e.grade)[1]}">${ar(e.grade)} / ١٠٠</span>`;
  const upChip = n => n ? `<span class="chip s-ok">${ar(n)} ملف</span>` : '<span class="chip s-none">لا شواهد</span>';
  const recRow = r => { const e = evOf(r), n = recFiles(r).length; return `<tr>
    <td class="ld-p" style="--c:${DOM[r.dom] || 'var(--line)'}"><button class="ld-pg" data-go="lb/${r.i}">${esc(r.n)}</button><span class="ld-d">${esc(r.dom)}</span></td>
    <td>${esc(r.cls)}<span class="ld-d">${r.T.map(t => esc(t.name)).join(' و ')}</span></td>
    <td class="ld-w">${when(r.from)}</td><td class="ld-w">${when(r.to)}</td>
    <td><span class="chip s-${ST[r.s][1]}">${ST[r.s][0]}</span></td><td>${upChip(n)}</td>
    <td><button class="btn sm" data-go="lb/${r.i}">فتح</button></td></tr>`; };
  const recTable = R => R.length ? `<div class="card ld-tw"><table class="ld-t"><thead><tr><th>البرنامج</th><th>الفصل والمعلمات</th><th>البداية</th><th>النهاية</th><th>التنفيذ</th><th>الشواهد</th><th></th></tr></thead><tbody>${R.map(recRow).join('')}</tbody></table></div>` : '<p class="ld-empty">لا برامج.</p>';
  const thumb = f => /^image\//.test(f.m) ? `<img loading="lazy" src="https://drive.google.com/thumbnail?id=${esc(f.id)}&sz=w400" alt="" onerror="this.replaceWith(document.createTextNode('صورة'))">` : esc((f.n.split('.').pop() || 'ملف').toUpperCase());
  const grid = F => { const d = dupIds(F); return F.length ? `<div class="ld-grid">${F.map(f => `<div class="ld-cell"><a class="ld-it${d.has(f.id) ? ' ld-dup' : ''}" href="https://drive.google.com/file/d/${esc(f.id)}/view" target="_blank" rel="noopener" title="${esc(f.n)}"><span class="th">${thumb(f)}</span><span>${d.has(f.id) ? dupChip + ' ' : ''}${esc(f.n)}</span></a>${delBtn(f)}</div>`).join('')}</div>` : '<p class="ld-empty">لا ملفات في هذا المجلد.</p>'; };

  // صفحة سجل البرنامج: المعلمات المشاركات، الحالات الأربع منفصلة، المجلدات والشواهد، الرفع وإنشاء المجلدات، والتقييم
  function record(D, i) {
    const r = D.recs[i]; if (!r) return programs(D);
    const e = evOf(r), n = recFiles(r).length;
    const folders = r.P.flatMap(p => [
      { id: p.ids && p.ids.ev, n: 'الشواهد', who: p.t.name, url: p.evUrl, files: p.ev },
      { id: p.ids && p.ids.rep, n: 'قياس الأثر والتقرير', who: p.t.name, url: p.repUrl, files: p.rep }]
      .concat((p.more || []).map(m => ({ id: m.id, n: m.n, who: p.t.name, url: m.url, files: m.files, mine: 1 }))));
    return nav(['lg', 'الأنشطة الصفية'], ['lb/' + i, r.n + ' — ' + r.cls])
    + `<div class="card ld-h" style="border-inline-start-color:${DOM[r.dom] || 'var(--brand)'}"><h2>${esc(r.n)}</h2><p>${esc(r.dom)} · ${esc(r.cls)} · ${per(r.need)} · من ${r.from ? esc(r.from.d) + ' ' + hd(r.from.h) : '—'} إلى ${r.to ? esc(r.to.d) + ' ' + hd(r.to.h) : '—'}</p></div>
    <div class="ld-st">
      <div class="card"><small>حالة التنفيذ (حسب التاريخ)</small><b><span class="chip s-${ST[r.s][1]}">${ST[r.s][0]}</span></b></div>
      <div class="card"><small>رفع الشواهد</small><b>${upChip(n)}</b></div></div>
    <div class="ld-links">${r.T.map(t => `<button class="btn sm ghost" data-go="lt/${t.i}">${esc(t.name)}</button>`).join(' ')} <button class="btn sm ghost" data-go="lc/${D.cls.findIndex(c => c.c === r.cls)}">برامج الفصل</button> <button class="btn sm ghost" data-go="ld/${D.doms.indexOf(r.dom)}">مجال ${esc(r.dom)}</button></div>
    <div class="card ld-ev" data-rec="${i}"><h4>ملاحظات رائد النشاط</h4>
      <label for="ldN">ملاحظات على الشواهد أو البرنامج</label><textarea id="ldN" placeholder="تكتب ما يلاحظ على التنفيذ أو الشواهد">${esc(e.notes || '')}</textarea>
      <div class="row2"><button class="btn" data-act="save">حفظ الملاحظات</button><span class="ld-msg" id="ldMsg">${e.at ? 'آخر تحديث: ' + esc(e.at) : 'لا ملاحظات بعد'}</span></div>
      <p class="ld-d" style="margin:8px 0 0">تظهر الملاحظات ${r.T.length > 1 ? 'للمعلمتين' : 'للمعلمة'} في صفحة البرنامج بالمنصة خلال ربع ساعة تقريبًا من الحفظ.</p></div>
    ${D.survey && D.survey.ids && D.survey.ids[r.key] && typeof ctSrvCard === 'function' ? ctSrvCard(D.survey.ids[r.key], r.n, r.cls, ((D.teachers || []).find(t => t.cls === r.cls) || {}).students, '', 1) : ''}
    <div class="card ld-tools" data-rec="${i}"><h4>إضافة شواهد أو مجلد</h4>
      <div class="row2"><select id="ldF" aria-label="المجلد">${folders.filter(f => f.id).map(f => `<option value="${esc(f.id)}">${esc(f.who)} / ${esc(f.n)}</option>`).join('')}</select>
        <label class="btn sm ghost" style="cursor:pointer">اختيار ملفات<input type="file" id="ldU" multiple hidden></label><span class="ld-msg" id="ldUM">الصور تُصغَّر قبل الرفع</span></div>
      <div class="row2"><input type="text" id="ldD" placeholder="اسم مجلد جديد (مثل: الصور، الاستبانات، النتائج والمؤشرات)" style="flex:1;min-width:200px">
        <select id="ldDP" aria-label="داخل مجلد المعلمة">${r.P.filter(p => p.ids && p.ids.p).map(p => `<option value="${esc(p.ids.p)}">داخل مجلد ${esc(p.t.name)}</option>`).join('')}</select>
        <button class="btn sm" data-act="mkdir">إنشاء المجلد</button></div></div>
    <h3 class="ld-sec">المجلدات والشواهد (${ar(n)} ملف)</h3>
    ${(dn => `<div class="card ld-rv" data-rec="${i}"><button class="ld-seen${e.seen ? ' on' : ''}" data-act="seen">${e.seen ? '✓ الشواهد معتمدة' : 'اعتماد الشواهد'}</button>
      ${dn ? `<button class="btn sm" style="background:var(--none);border-color:var(--none);color:#fff" data-act="deldup">حذف المكرر (${ar(dn)})</button>` : '<span class="chip s-ok">لا مكرر</span>'}
      <button class="btn sm ghost" data-act="note">ملاحظة للمعلمة</button><span class="ld-msg">${e.seen && e.seenAt ? 'اعتُمدت ' + hijri(e.seenAt.replace(' ', 'T') + ':00+03:00') : 'لم تُعتمد بعد'}</span></div>`)(folders.reduce((a, f) => a + dupIds(f.files).size, 0))}
    ${folders.map(f => `<details class="card ld-fold"${f.files.length ? ' open' : ''}><summary><span>${esc(f.n)} <span class="ld-d" style="display:inline">· ${esc(f.who)}</span></span><span class="ld-dots">${upChip(f.files.length)}${dupIds(f.files).size ? `<span class="chip s-none">${ar(dupIds(f.files).size)} مكرر</span>` : ''}${btn(f.url, 'فتح في Drive', 1)}</span></summary>${grid(f.files)}</details>`).join('')}`;
  }

  // قائمة البرامج: بحث وتصفية بالمجال والمعلمة والشهر والحالة
  const MONTHS = ['', 'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  const monthOf = r => r.from ? +r.from.h.split('/')[1] : 0;
  function programs(D) {
    const ms = [...new Set(D.recs.map(monthOf).filter(Boolean))].sort((a, b) => a - b);
    return nav(['lb', 'البرامج']) + `<div class="card ld-h"><h2>البرامج (${ar(D.recs.length)})</h2><p>كل برنامج مرة واحدة لكل فصل، مع معلماته وشواهده وتقييمه</p></div>
    <div class="ld-flt"><input type="search" id="lbQ" placeholder="بحث باسم البرنامج أو المعلمة أو الفصل">
      <select id="lbD"><option value="">كل المجالات</option>${D.doms.map(d => `<option>${esc(d)}</option>`).join('')}</select>
      <select id="lbT"><option value="">كل المعلمات</option>${D.teachers.map(t => `<option>${esc(t.name)}</option>`).join('')}</select>
      <select id="lbM"><option value="">كل الأشهر (البداية)</option>${ms.map(m => `<option value="${m}">${MONTHS[m]}</option>`).join('')}</select>
      <select id="lbS"><option value="">كل الحالات</option><option value="run">جارٍ الآن</option><option value="done">انتهى</option><option value="wait">لم يبدأ</option><option value="noev">بلا شواهد</option></select></div>
    <div id="lbOut">${recTable(D.recs)}</div>`;
  }
  function filterPrograms() {
    const D = D_(), v = id => (document.getElementById(id) || {}).value || '';
    const q = v('lbQ').trim(), d = v('lbD'), t = v('lbT'), m = +v('lbM') || 0, st = v('lbS');
    const R = D.recs.filter(r => (!q || (r.n + ' ' + r.cls + ' ' + r.T.map(x => x.name).join(' ')).includes(q)) && (!d || r.dom === d) && (!t || r.T.some(x => x.name === t)) && (!m || monthOf(r) === m)
      && (!st || (st === 'noev' ? !recFiles(r).length : st === 'unseen' ? !evOf(r).seen : st === 'ungraded' ? (evOf(r).grade ?? null) === null : r.s === st)));
    document.getElementById('lbOut').innerHTML = `<p class="ld-empty">${ar(R.length)} برنامجًا</p>` + recTable(R);
    document.querySelectorAll('#lbOut [data-go]').forEach(x => x.addEventListener('click', () => { location.hash = x.dataset.go; }));
  }

  // أحداث الصفحات (تفويض على المستند؛ index.html يربط data-go فقط)
  function purge(o, id, seen = new Set()) {   // يزيل الملف المحذوف من كل القوائم (التقارير، الأسابيع، مجلدات البرامج)
    if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) if (o[i] && o[i].id === id && o[i].m) o.splice(i, 1); }
    Object.values(o).forEach(v => purge(v, id, seen));
  }
  function events() {
    if (window.__LDev) return; window.__LDev = 1;
    document.addEventListener('input', ev => {
      const id = ev.target.id;
      if (/^lb[QDTMS]$/.test(id)) filterPrograms();
      if (ev.target.classList.contains('ld-alc')) { const n = document.getElementById('laN'); if (n) n.textContent = ar(document.querySelectorAll('.ld-alc:checked').length); }
      if (id === 'ldGR') document.getElementById('ldG').value = ev.target.value;
      if (id === 'ldG') document.getElementById('ldGR').value = ev.target.value || 0;
    });
    document.addEventListener('change', async ev => {
      if (ev.target.id !== 'ldU' || !ev.target.files.length) return;
      const box = ev.target.closest('[data-rec]'), r = D_().recs[+box.dataset.rec], folder = document.getElementById('ldF').value, msg = document.getElementById('ldUM');
      const files = [...ev.target.files]; let ok = 0;
      for (const [k, f0] of files.entries()) {
        msg.textContent = `جارٍ رفع ${ar(k + 1)} من ${ar(files.length)}…`; msg.className = 'ld-msg';
        try {
          const f = typeof shrinkImage === 'function' ? await shrinkImage(f0) : f0;
          if (f.size > 25 * 1048576) throw new Error('الملف أكبر من 25 م.ب');
          const b64 = await new Promise((o, x) => { const fr = new FileReader(); fr.onload = () => o(String(fr.result).split(',')[1]); fr.onerror = x; fr.readAsDataURL(f); });
          const j = await api({ a: 'upload', uid: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + k, key: r.key, folder, name: f.name, mime: f.type || 'application/octet-stream', b64 });
          r.P.forEach(p => { if (p.ids && p.ids.ev === folder) p.ev.push(j.file); else if (p.ids && p.ids.rep === folder) p.rep.push(j.file); else (p.more || []).forEach(m => { if (m.id === folder) m.files.push(j.file); }); });
          ok++;
        } catch (e) { msg.textContent = `تعذر رفع «${f0.name}»: ${e.message}`; msg.className = 'ld-msg err'; }
      }
      if (ok) { route(); const m = document.getElementById('ldUM'); if (m) m.textContent = `رُفع ${ar(ok)} من ${ar(files.length)}`; }
    });
    document.addEventListener('click', async ev => {   // حذف ملف: إلى سلة المحذوفات في Drive (يُسترجع خلال ٣٠ يومًا)
      const x = ev.target.closest('[data-del]'); if (!x) return;
      ev.preventDefault();
      if (!confirm(`حذف «${x.dataset.n}»؟
يُنقل الملف إلى سلة المحذوفات في Google Drive ويمكن استرجاعه خلال ٣٠ يومًا.`)) return;
      x.disabled = true; x.textContent = 'جارٍ الحذف…';
      try { await api({ a: 'del', id: x.dataset.del }); purge(D_(), x.dataset.del); const y = window.scrollY; route(); window.scrollTo(0, y); }
      catch (e) { x.disabled = false; x.textContent = 'حذف'; alert('تعذر الحذف: ' + e.message); }
    });
    document.addEventListener('click', async ev => {
      const b = ev.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act.startsWith('al-')) return alertAct(b);
      if (b.dataset.act === 'note') { const t = document.getElementById('ldN'); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.focus(); } return; }
      const box = b.closest('[data-rec]'), D = D_(), r = D.recs[+box.dataset.rec];
      if (b.dataset.act === 'deldup') {   // حذف كل المكرر في مجلدات البرنامج (إلى سلة Drive، يُسترجع خلال ٣٠ يومًا)
        const ids = [...new Set(r.P.flatMap(p => [p.ev, p.rep, ...(p.more || []).map(m => m.files)]).flatMap(F => [...dupIds(F)]))];
        if (!ids.length || !confirm(`حذف ${ids.length} ملفًا مكررًا؟\nتُنقل إلى سلة المحذوفات في Google Drive ويمكن استرجاعها خلال ٣٠ يومًا.`)) return;
        b.disabled = true; let ok = 0;
        for (const id of ids) { b.textContent = `جارٍ الحذف ${ar(ok + 1)} من ${ar(ids.length)}…`; try { await api({ a: 'del', id }); purge(D, id); ok++; } catch {} }
        const y = window.scrollY; route(); window.scrollTo(0, y); return;
      }
      const say = (t, err) => { const m = box.querySelector('.ld-msg:last-child') || document.getElementById('ldMsg'); if (m) { m.textContent = t; m.className = 'ld-msg' + (err ? ' err' : ''); } };
      b.disabled = true;
      try {
        if (b.dataset.act === 'seen' || b.dataset.act === 'save') {
          const body = { a: 'eval', key: r.key };
          if (b.dataset.act === 'seen') body.seen = !(evOf(r).seen);
          else body.notes = document.getElementById('ldN').value;   // الملاحظات فقط؛ لا اطلاع ولا درجة (طلب رائد النشاط)
          say('جارٍ الحفظ…'); const j = await api(body); D.evals[r.key] = j.eval; const y = window.scrollY; route(); window.scrollTo(0, y);
          const m = document.getElementById('ldMsg'); if (m) m.textContent = 'تم الحفظ في قاعدة الأنشطة الصفية';
        }
        if (b.dataset.act === 'mkdir') {
          const name = document.getElementById('ldD').value.trim(), parent = document.getElementById('ldDP').value;
          if (!name) throw new Error('اكتبي اسم المجلد');
          say('جارٍ إنشاء المجلد…'); const j = await api({ a: 'mkdir', key: r.key, name, parent });
          const p = r.P.find(x => x.ids && x.ids.p === parent); p.more = p.more || [];
          if (!p.more.some(m => m.id === j.id)) p.more.push({ n: j.name, id: j.id, url: j.url, files: [] });
          const y = window.scrollY; route(); window.scrollTo(0, y); const m = document.getElementById('ldUM'); if (m) m.textContent = `أُنشئ المجلد «${j.name}»`;
        }
      } catch (e) { say(e.message, 1); } finally { b.disabled = false; }
    });
  }
  function home(D) {
    const c = s => D.all.filter(p => p.s === s).length, noEv = D.all.filter(p => (p.s === 'done' || p.s === 'run') && !p.ev.length).length;
    const run = D.recs.filter(r => r.s === 'run');
    return `<div class="card ld-h"><h2>صفحة رائد النشاط : منى العمري</h2><p>الفصل الدراسي الأول ١٤٤٨هـ · من سجل خطة النشاط المعتمد</p></div>
    <div class="ld-k">${[[D.teachers.length, 'معلمة'], [D.all.length, 'برنامجًا'], [c('run'), 'جارٍ الآن'], [c('done'), 'انتهى'], [c('wait'), 'لم يبدأ'], [noEv, 'بدأ أو انتهى بلا شواهد']]
      .map(([n, l]) => `<div class="card"><b>${ar(n)}</b><span>${l}</span></div>`).join('')}</div>
    <div class="ld-hub">
      ${D.shareK ? hubBtn('share', 'مشاركات الطالبات وأولياء الأمور', 'اليوم الوطني · يوم المعلم · درع الوطن', '#2A7F9E') : ''}   ${/* «مشاركات الطالبات وأولياء الأمور» (2026-11-09) أول زر */ ''}
      ${hubBtn('lg', 'الأنشطة الصفية', `لوحة الحالات · ${ar(D.recs.filter(r => r.s === 'run').length)} جارٍ · ${ar(D.recs.filter(r => r.s === 'done' && !recFiles(r).length).length)} انتهى بلا شواهد`, '#0f6b63')}
      ${hubBtn('lct', 'تقرير الأنشطة الصفية', `${ar(D.recs.filter(r => ctS(r) === 'run' || ctS(r) === 'done').length)} برنامجًا جاريًا ومنتهيًا · بالتواريخ · طباعة`, '#1d7a4f')}   ${/* 2026-11-18 طلبها */ ''}
      ${hubBtn('lts', 'المعلمات', `${ar(D.cls.length)} فصول · نسبة إنجاز كل ثنائي`, '#2f6fb0')}
      ${hubBtn('lm', 'لوحة المؤشرات', 'الأرقام الرئيسية والإنجاز حسب المجال', '#8a6f52')}
      ${/* «ملف إنجاز النشاط الطلابي» (2026-11-15 طلبها): زر واحد بدل «كل التقارير الصادرة» + «التقارير»، يضم كل التقارير بلا تكرار */ ''}
      ${hubBtn('lr', 'ملف إنجاز النشاط الطلابي', D.v2 ? `${ar(D.v2.filter(r => r.pdf || r.drive).length + (D.old || []).length)} تقريرًا · صفية ولاصفية ومناسبات · بلا تكرار` : `${ar(D.reports.length)} تقريرًا · ملف الإنجاز المجمّع`, '#5b4bd6')}
      ${hubBtn('lcal', 'تقويم المناسبات والمسابقات', 'الشهر الهجري · المناسبات والمسابقات', '#b7791f')}
      ${D.cards ? hubBtn('lcd', 'بطاقات تنفيذ الأنشطة الصفية', (n => `${ar(n)} من ${ar(D.cards.length)} بطاقة صدرت · المجالات وأولياء الأمور`)(D.cards.filter(c => c.ex && c.ex.status === 'issued').length), '#5b4bd6') : ''}
      ${/* زر «الأنشطة اللاصفية» (#ln) أُزيل 2026-10-27: محتواه مكرر مع «تقارير المعلمات في الأنشطة اللاصفية»؛ الصفحة باقية وتُستدعى بإعادة هذا السطر:
        hubBtn('ln', 'الأنشطة اللاصفية', `الفترات حسب الأسبوع · ${ar(D.weeks.length)} أسبوعًا`, '#7a4fb5') */ ''}
      ${hubBtn('lnr', 'تقارير المعلمات في الأنشطة اللاصفية', 'التقارير حسب الأسبوع · المؤشرات والخطة الزمنية', '#b5477a')}
      ${hubBtn('lo', 'الأيام والمناسبات', 'رسائل الطالبات في المناسبات · رابط ورمز لكل مناسبة', '#b7791f')}
      ${hubBtn('lk', 'المسابقات', `${ar(comps(D).length)} مسابقات مفعّلة · رمز QR لكل مسابقة`, '#2f6fb0')}
      ${hubBtn('la', 'رسائل التنبيه', (n => n ? `${ar(n)} معلمة لديها برامج انتهت بلا شواهد` : 'لا توجد برامج منتهية بلا شواهد')(overdue(D).length), '#b4443c')}
    </div>
    <h3 class="ld-sec">برامج جارية الآن (${ar(run.length)})</h3>${run.length ? recTable(run) : '<p class="ld-empty">لا يوجد برنامج جارٍ اليوم.</p>'}
`;
  }
  // «رسائل التنبيه»: تنبيه المعلمة بالبرامج التي انتهت ولم تُرفق شواهدها (لا صور في «الشواهد» في مجلدها).
  // تُرسل مشفرة إلى صندوق المنصة (sealSend في index.html)، وينقلها جهاز المدرسة (tools/inbox.js) إلى تنبيهات المعلمة
  // فتظهر في «الرئيسية» عندها؛ السجل data/ln.json (مشفر برمز الرائدة) يبيّن ما وصل وما اطّلعت عليه.
  const overdue = D => D.teachers.map(t => ({ t, P: t.p.filter(p => p.s === 'done' && !p.ev.length) })).filter(x => x.P.length);
  const hijri = iso => { const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date(iso));
    const g = k => +(f.find(x => x.type === k) || {}).value; return hd(`${g('year')}/${g('month')}/${g('day')}`); };
  const alMsg = (t, P) => `السلام عليكم ورحمة الله وبركاته\nأ. ${t.name}\n${P.length === 1 ? 'انتهى موعد تنفيذ البرنامج التالي ولم تُرفق شواهده بعد:' : 'انتهى موعد تنفيذ البرامج التالية ولم تُرفق شواهدها بعد:'}\n`
    + P.map(p => `• ${p.n} — انتهى ${p.to.d} ${hd(p.to.h)}`).join('\n') + '\nنأمل رفع صور الشواهد من زر «الأنشطة الصفية» في المنصة.\nرائد النشاط: منى العمري';
  const PEND = 'ld-al-pend';
  const pendGet = () => { try { return JSON.parse(localStorage.getItem(PEND) || '[]'); } catch { return []; } };
  const pendSet = v => { try { localStorage.setItem(PEND, JSON.stringify(v.slice(-200))); } catch {} };
  function loadLog(D, force) {   // السجل يُقرأ من نسخة الموقع المنشورة (قد يتأخر دقيقة بعد معالجة جهاز المدرسة)
    if (D._ln && !force) return Promise.resolve(D._ln);
    return fetch('data/ln.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json().then(e => openBox(e, code())).then(x => x.items || []) : [])
      .catch(() => []).then(L => { D._ln = L; const have = new Set(L.map(x => x.id)); pendSet(pendGet().filter(p => !have.has(p.id) && Date.now() - Date.parse(p.at) < 2 * 864e5)); return L; });
  }
  const lastOf = (D, name) => (D._ln || []).filter(x => x.to === name).concat(pendGet().filter(x => x.to === name)).sort((a, b) => b.at.localeCompare(a.at))[0];
  const stOf = x => x.pend ? '<span class="chip s-part">قيد الإرسال</span>' : x.ok === false ? '<span class="chip s-none">لم تصل: لا حساب لها في المنصة</span>' : x.closed ? `<span class="chip s-ok">اطّلعت ${hijri(x.closed)}</span>` : '<span class="chip s-na">وصلت · لم تطّلع بعد</span>';
  const lastTxt = (D, name) => { const x = lastOf(D, name); return x ? `آخر تنبيه ${hijri(x.at)} ${stOf(x)}` : 'لم يُرسل لها تنبيه بعد'; };
  function paintLog(D) {
    document.querySelectorAll('[data-last]').forEach(s => { s.innerHTML = lastTxt(D, s.dataset.last); });
    const box = document.getElementById('laLog'); if (!box) return;
    const L = (D._ln || []).concat(pendGet()).sort((a, b) => b.at.localeCompare(a.at));
    box.innerHTML = L.length ? `<div class="card ld-tw"><table class="ld-t"><thead><tr><th>التاريخ</th><th>المعلمة</th><th>البرامج</th><th>الحالة</th></tr></thead><tbody>${L.slice(0, 100).map(x =>
      `<tr><td class="ld-w"><b>${hijri(x.at)}</b></td><td>${esc(x.to)}</td><td>${(x.progs || []).map(esc).join('<br>') || '—'}</td><td>${stOf(x)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="ld-empty">لم يُرسل أي تنبيه بعد.</p>';
  }
  // قوالب الرسائل (نموذج ب، 2026-11-12): تذكير = البرامج المنتهية بلا شواهد (كما كان) · شكر = كل برامجها المنتهية لها شواهد · طلب تعديل = برامج لها شواهد
  const AL = { mode: 'rem' };
  const ALT = {
    rem: ['تذكير', overdue, alMsg, 1],
    thx: ['شكر وتميز', D => D.teachers.map(t => ({ t, P: t.p.filter(p => p.s === 'done' && p.ev.length) })).filter(x => x.P.length && !x.t.p.some(p => p.s === 'done' && !p.ev.length)),
      (t, P) => `السلام عليكم ورحمة الله وبركاته\nأ. ${t.name}\nشكرًا لك على رفع شواهد ${P.length === 1 ? 'البرنامج' : 'البرامج'} في موعدها:\n` + P.map(p => `• ${p.n}`).join('\n') + '\nعطاؤك أثر جميل في طالباتنا، بارك الله فيك.\nرائد النشاط: منى العمري', 1],
    fix: ['طلب تعديل', D => D.teachers.map(t => ({ t, P: t.p.filter(p => p.ev.length) })).filter(x => x.P.length),
      (t, P) => `السلام عليكم ورحمة الله وبركاته\nأ. ${t.name}\nنأمل تعديل ما يلي في شواهد ${P.length === 1 ? 'برنامج «' + P[0].n + '»' : 'برامجك'}:\n• (اكتبي المطلوب تعديله هنا)\nشاكرين تعاونك.\nرائد النشاط: منى العمري`, 0] };
  function alerts(D) {
    const [mName, listOf, msgOf, pre] = ALT[AL.mode], O = listOf(D), can = new Set(D.alert || []);
    setTimeout(() => loadLog(D, true).then(() => paintLog(D)), 0);
    const card = ({ t, P }) => { const ok = can.has(t.name) && D.inbox;
      return `<div class="card ld-al" data-al="${t.i}"><div class="ld-alh"><label><input type="checkbox" class="ld-alc"${ok ? (pre ? ' checked' : '') : ' disabled'}> <b>${esc(t.name)}</b></label>
        <span class="ld-d" style="display:inline">${esc(t.cls)}${t.mates.length ? ' · مع ' + t.mates.map(m => esc(m.name)).join(' و ') : ''}</span>
        <span class="chip ${AL.mode === 'rem' ? 's-none' : AL.mode === 'thx' ? 's-ok' : 's-part'}">${P.length === 1 ? 'برنامج واحد' : ar(P.length) + ' برامج'}${AL.mode === 'rem' ? ' بلا شواهد' : ' لها شواهد'}</span></div>
        <div class="ld-links">${P.map(p => `<button class="btn sm ghost" data-go="lb/${p.rec.i}">${esc(p.n)} · انتهى ${hd(p.to.h)}</button>`).join('')}</div>
        ${ok ? `<textarea class="ld-alt" rows="${P.length + 6}" aria-label="نص التنبيه إلى ${esc(t.name)}">${esc(msgOf(t, P))}</textarea>` : '<p class="ld-msg err">لا حساب لها في المنصة، فلا يصلها التنبيه.</p>'}
        <span class="ld-msg" data-last="${esc(t.name)}">${lastTxt(D, t.name)}</span></div>`; };
    const n = pre ? O.filter(x => can.has(x.t.name)).length : 0;
    return nav(['la', 'رسائل التنبيه']) + `<div class="card ld-h" style="border-inline-start-color:#b4443c"><h2>رسائل التنبيه</h2><p>اختاري نوع الرسالة؛ يتعبأ النص تلقائيًا باسم المعلمة وبرامجها، ويمكنك تعديله قبل الإرسال. تظهر الرسالة في الصفحة الرئيسية للمعلمة في المنصة خلال ٥–١٠ دقائق.</p></div>
    <div class="ld-tpl" style="margin-bottom:12px">${Object.entries(ALT).map(([k, x]) => `<button class="${k === AL.mode ? 'on' : ''}" data-act="al-mode-${k}">${x[0]}</button>`).join('')}</div>
    <p class="ld-empty" style="margin-top:-6px">${AL.mode === 'rem' ? 'المعلمات اللاتي انتهت برامجهن ولم تُرفق الشواهد.' : AL.mode === 'thx' ? 'المعلمات اللاتي رفعن شواهد كل برامجهن المنتهية.' : 'المعلمات اللاتي لهن شواهد مرفوعة؛ حددي المعلمة واكتبي المطلوب تعديله مكان النص بين القوسين.'}</p>
    ${O.length ? `<div class="card ld-tools"><div class="row2"><button class="btn" data-act="al-send"${D.inbox ? '' : ' disabled'}>إرسال «${mName}» إلى المحددات (<span id="laN">${ar(n)}</span>)</button>
      <button class="btn sm ghost" data-act="al-all">تحديد الكل</button><button class="btn sm ghost" data-act="al-none">إلغاء التحديد</button><span class="ld-msg" id="laMsg">${D.inbox ? '' : 'الإرسال غير مفعّل بعد في هذه النسخة.'}</span></div></div>
      ${O.map(card).join('')}` : `<div class="card ld-h"><p>${AL.mode === 'rem' ? 'لا توجد برامج انتهت بلا شواهد. 👍' : 'لا توجد معلمات في هذه القائمة بعد.'}</p></div>`}
    <h3 class="ld-sec">التنبيهات المرسلة</h3><div id="laLog"><p class="ld-empty">جارٍ التحميل…</p></div>`;
  }
  async function alertAct(b) {
    const D = D_(), all = [...document.querySelectorAll('.ld-al')], cnt = () => { const n = document.getElementById('laN'); if (n) n.textContent = ar(document.querySelectorAll('.ld-alc:checked').length); };
    if (b.dataset.act.startsWith('al-mode-')) { AL.mode = b.dataset.act.slice(8); return route(); }
    if (b.dataset.act === 'al-all' || b.dataset.act === 'al-none') { all.forEach(c => { const x = c.querySelector('.ld-alc'); if (!x.disabled) x.checked = b.dataset.act === 'al-all'; }); return cnt(); }
    const msg = document.getElementById('laMsg'), say = (t, err) => { msg.textContent = t; msg.className = 'ld-msg' + (err ? ' err' : ''); };
    const at = new Date().toISOString(), items = all.filter(c => c.querySelector('.ld-alc:checked')).map(c => { const t = D.teachers[+c.dataset.al];
      return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), to: t.name, text: c.querySelector('.ld-alt').value.trim(), progs: ALT[AL.mode][1](D).find(x => x.t === t).P.map(p => p.n) }; });
    if (!items.length) return say('اختاري معلمة واحدة على الأقل', 1);
    if (items.some(x => x.text.includes('(اكتبي المطلوب تعديله هنا)'))) return say('اكتبي المطلوب تعديله مكان النص بين القوسين', 1);
    if (items.some(x => !x.text)) return say('نص التنبيه فارغ لإحدى المعلمات', 1);
    b.disabled = true; say('جارٍ الإرسال…');
    try {
      await sealSend({ kind: 'lalert', code: code(), items }, new Uint8Array(0));
      pendSet(pendGet().concat(items.map(x => ({ ...x, at, pend: 1 })))); paintLog(D);
      say(`أُرسل ${items.length === 1 ? 'التنبيه' : ar(items.length) + ' تنبيهات'}، ويظهر في رئيسية المعلمة خلال ٥–١٠ دقائق`);
    } catch (e) { say('تعذّر الإرسال، حاولي مرة أخرى', 1); } finally { b.disabled = false; }
  }
  const same = (a, b) => a.p.map(p => p.n).sort().join('|') === b.p.map(p => p.n).sort().join('|');
  function classCards(D) {
    return `<div class="ld-cg">${D.cls.map((c, k) => { const L = c.T.flatMap(t => t.p), run = L.filter(p => p.s === 'run').length, ev = new Set(L.flatMap(p => p.ev.map(f => f.id))).size;
      const diff = c.T.length > 1 && !same(c.T[0], c.T[1]);
      const v = avg(L.map(p => (p.sc = score(p)) ? p.sc.v : null));   // نسبة الإنجاز = متوسط مؤشر برامج الفصل التي بدأت (كما في لوحة المؤشرات)
      return `<div class="card ld-cc"><h4><span style="display:flex;gap:12px;align-items:center"><span class="ld-ring sm" style="--v:${v || 0}" title="نسبة الإنجاز"><div>${pc(v)}</div></span>${esc(c.c)}</span> <button class="btn sm ghost" data-go="lc/${k}">برامج الفصل</button></h4>
        <div class="ld-pair">${c.T.map(t => `<button data-go="lt/${t.i}"><b>${esc(t.name)}</b><small>${esc(t.subj)} · ${ar(t.p.length)} برامج</small></button>`).join('')}</div>
        <span class="ld-dots">${[...new Set(L.map(p => p.n))].map(n => { const p = L.find(x => x.n === n); return `<span class="chip s-${ST[p.s][1]}">${esc(n.replace(/^برنامج /, ''))}</span>`; }).join('')}</span>
        <small style="color:var(--muted)">${c.T.length > 1 ? (diff ? 'برامج المعلمتين مختلفة في جدول الإسناد' : 'المعلمتان تنفذان البرامج نفسها') : 'معلمة واحدة في الفصل'} · ${ar(run)} جارٍ · ${ar(ev)} شاهد · ${ar(c.T[0].students)} طالبة</small></div>`; }).join('')}</div>`;
  }
  function klass(D, k) {
    const c = D.cls[k]; if (!c) return home(D);
    const L = D.recs.filter(r => r.cls === c.c);
    const gi = D.grades.findIndex(g => g.g === c.g);
    return nav(['lg', 'الأنشطة الصفية'], ['lts', 'المعلمات'], ['lc/' + k, clsName(c)]) + `<div class="card ld-h"><h2>${esc(clsName(c))}</h2><p>${c.T.map(t => esc(t.name) + ' (' + esc(t.subj) + ')').join(' · ')} · عدد الطالبات ${ar(c.T[0].students)}</p></div>` + recTable(L);
  }
  /* مؤشر قوة الشواهد والتنفيذ (لكل برنامج بدأ أو انتهى) — صيغة ميسّرة بطلب رائدة النشاط:
     تحقق التنفيذ 50 = شاهد لكل حصتين منقضيتين · انتظام الرفع 20 = المرفوع خلال مدة البرنامج (+14 يومًا)
     تنوع الشواهد 15 = نوع واحد ثلاثة أرباع، ونوعان كامل · التقرير وقياس الأثر 15 = ملف في «قياس الأثر والتقرير» (للمنتهي فقط) */
  const W = [['تحقق التنفيذ', 50], ['انتظام الرفع', 20], ['تنوع الشواهد', 15], ['التقرير وقياس الأثر', 15]];
  const kindOf = m => /^image\//.test(m) ? 'img' : /^video\//.test(m) ? 'vid' : 'doc';
  function score(p) {
    if (p.s !== 'run' && p.s !== 'done') return null;
    const a = day(p.from.g), b = day(p.to.g), f = p.s === 'done' ? 1 : Math.min(1, Math.max(0, (today - a + 864e5) / (b - a + 864e5)));
    const E = Math.max(1, Math.ceil(p.need * f / 2)), n = p.ev.length;
    const inWin = n ? p.ev.filter(x => { const t = Date.parse(x.t); return t >= a - 864e5 && t <= b + 15 * 864e5; }).length / n : 0;
    const c = [Math.min(1, n / E), inWin, (n ? (new Set(p.ev.map(x => kindOf(x.m))).size >= 2 ? 1 : 0.75) : 0), p.s === 'done' ? (p.rep.length ? 1 : 0) : null];
    let sw = 0, sv = 0; c.forEach((v, i) => { if (v !== null) { sw += W[i][1]; sv += v * W[i][1]; } });
    return { v: Math.round(sv / sw * 100), c, E, n };
  }
  const LV = v => v === null || v === undefined ? ['لا بيانات', 'n'] : v >= 80 ? ['متميز', 'a'] : v >= 65 ? ['متقدم', 'b'] : v >= 50 ? ['مقبول', 'c'] : ['يحتاج تحسين', 'd'];
  const avg = L => { const x = L.filter(v => v !== null && v !== undefined); return x.length ? Math.round(x.reduce((a, b) => a + b, 0) / x.length) : null; };
  const pc = v => v === null || v === undefined ? '—' : ar(v) + '٪';
  const bars = rows => `<div class="ld-bars">${rows.map(([nm, v, sw, title]) => `<div class="ld-bar" title="${esc(title || nm)}: ${v === null ? 'لا بيانات' : pc(v)}"><span class="nm">${sw ? `<i class="ld-sw" style="background:${sw}"></i>` : ''}${esc(nm)}</span><span class="tr"><span class="fl" style="width:${v || 0}%"></span></span><span class="v">${pc(v)}</span></div>`).join('')}</div>`;
  const T0 = Date.UTC(2026, 7, 23), BRK = Date.UTC(2026, 10, 22);   // الأسبوع 1 = الأحد 10/3/1448 (23 أغسطس 2026)؛ إجازة الخريف 12–16/6 (22–26 نوفمبر)
  const weekOf = t => { const d = Date.parse(t); if (d >= BRK && d < BRK + 7 * 864e5) return 0; return Math.floor((d - T0) / (7 * 864e5)) + 1 - (d >= BRK + 7 * 864e5 ? 1 : 0); };
  function metrics(D) {
    D.all.forEach(p => { p.sc = score(p); });
    const st = D.all.filter(p => p.sc), ov = avg(st.map(p => p.sc.v));
    const ev = new Set(D.all.flatMap(p => p.ev.map(f => f.id))).size, cur = weekOf(new Date(today).toISOString());
    const wk = Array.from({ length: 19 }, (_, i) => i + 1).map(w => [w, D.all.reduce((a, p) => a + p.ev.filter(x => weekOf(x.t) === w).length, 0)]);
    const mx = Math.max(1, ...wk.map(x => x[1]));
    const need = st.filter(p => p.sc.v < 50).sort((a, b) => a.sc.v - b.sc.v);
    const noRep = D.all.filter(p => p.s === 'done' && !p.rep.length).length;
    const lv = LV(ov);
    return nav(['lg', 'الأنشطة الصفية'], ['lm', 'لوحة المؤشرات']) + `<div class="card ld-h"><h2>لوحة مؤشرات الشواهد والتنفيذ</h2><p>تقيس قوة الشواهد وتحقق التنفيذ لكل برنامج بدأ أو انتهى، وتُحدَّث تلقائيًا مع كل شاهد يُرفع.</p></div>
    ${ev ? '' : '<div class="ld-m-note">لم تُرفع شواهد بعد؛ تكتمل المؤشرات تلقائيًا عندما تبدأ المعلمات رفع الصور من زر «برامج الأنشطة الصفية» في المنصة.</div>'}
    <div class="ld-k ld-k4">${[[ar(D.recs.length), 'برنامجًا', `${ar(st.length)} منها بدأت أو انتهت`], [pc(ov), 'نسبة الإنجاز', 'المؤشر العام · ' + lv[0]], [ar(ev), 'شاهدًا مرفوعًا', `${ar(st.filter(p => !p.sc.n).length)} برامج بدأت بلا شواهد`], [ar(D.reports.length), 'تقريرًا', `${ar(noRep)} انتهت بلا تقرير أو قياس أثر`]]
      .map(([n, l, s]) => `<div class="card"><b>${n}</b><span>${l}</span><small class="nr-ks">${s}</small></div>`).join('')}</div>
    <div class="card" style="padding:14px 16px;margin-bottom:12px"><h4 style="margin:0 0 6px;font-size:15px">نسبة الإنجاز حسب المجال</h4>
      ${(dv => { return `<div class="ld-vb">${dv.map(([d, v]) => `<div class="ld-vc" title="${esc(d)}: ${v === null ? 'لا بيانات' : pc(v)}"><b>${pc(v)}</b><i style="height:${v || 0}%;background:${DOM[d] || 'var(--brand)'}"></i></div>`).join('')}</div>
      <div class="ld-xl ld-vx">${dv.map(([d]) => `<span>${esc(d)}</span>`).join('')}</div>`; })(D.doms.map(d => [d, avg(st.filter(p => p.dom === d).map(p => p.sc.v))]))}</div>
    <div class="ld-2">
      <div class="card"><h4>مكونات المؤشر (متوسط البرامج)</h4>${bars(W.map(([nm, w], i) => [nm + ' (' + ar(w) + '٪)', avg(st.map(p => p.sc.c[i] === null ? null : Math.round(p.sc.c[i] * 100)))]))}</div>
      <div class="card"><h4>حسب الفصل (المعلمة وزميلتها)</h4>${bars(D.cls.map(c => [c.c, avg(st.filter(p => p.t.cls === c.c).map(p => p.sc.v)), null, c.T.map(t => t.name).join(' و ')]))}</div>
      <div class="card"><h4>المعلمات</h4>${bars(D.teachers.map(t => [t.name, avg(t.p.filter(p => p.sc).map(p => p.sc.v))]).sort((a, b) => (b[1] ?? -1) - (a[1] ?? -1)))}</div>
    </div>
    <h3 class="ld-sec">الشواهد المرفوعة أسبوعيًا</h3>
    <div class="card" style="padding:14px 16px"><div class="ld-cols">${wk.map(([w, n]) => `<div class="ld-col${w === cur ? ' now' : ''}" title="الأسبوع ${WK[w]}: ${ar(n)} شاهد">${n ? `<b>${ar(n)}</b>` : ''}<i style="height:${n / mx * 100}%"></i></div>`).join('')}</div>
      <div class="ld-xl">${wk.map(([w]) => `<span>${ar(w)}</span>`).join('')}</div><p class="ld-empty">أرقام الأسابيع الدراسية ١–١٩؛ العمود المميز = الأسبوع الحالي.</p></div>
    <h3 class="ld-sec">برامج تحتاج متابعة (${ar(need.length)})</h3>
    ${need.length ? `<div class="card ld-tw"><table class="ld-t"><thead><tr><th>المعلمة</th><th>البرنامج</th><th>الحالة</th><th>الشواهد / المتوقع</th><th>المؤشر</th><th>المجلد</th></tr></thead><tbody>${need.map(p => `<tr>
      <td><button class="btn sm ghost" data-go="lt/${p.t.i}">${esc(p.t.name)}</button><span class="ld-d">${esc(p.t.cls)}</span></td><td class="ld-p" style="--c:${DOM[p.dom] || 'var(--line)'}">${esc(p.n)}</td>
      <td><span class="chip s-${ST[p.s][1]}">${ST[p.s][0]}</span></td><td>${ar(p.sc.n)} / ${ar(p.sc.E)}</td><td><span class="ld-lv ${LV(p.sc.v)[1]}">${pc(p.sc.v)}</span></td><td>${btn(p.evUrl, 'الشواهد')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="ld-empty">لا يوجد.</p>'}
    <details class="card" style="padding:12px 16px;margin-top:14px"><summary style="cursor:pointer;font-weight:700">كيف يُحسب المؤشر؟</summary>
      <ul style="margin:8px 0 0;color:var(--muted);font-size:13px;line-height:1.9">
        <li><b>تحقق التنفيذ (٥٠٪):</b> شاهد واحد لكل حصتين انقضتا من البرنامج يكفي للدرجة الكاملة.</li>
        <li><b>انتظام الرفع (٢٠٪):</b> نسبة الشواهد المرفوعة خلال مدة البرنامج أو خلال أسبوعين بعد نهايته.</li>
        <li><b>تنوع الشواهد (١٥٪):</b> نوع واحد (صور مثلًا) = ٧٥٪ من الدرجة، ونوعان أو أكثر = كاملة.</li>
        <li><b>التقرير وقياس الأثر (١٥٪):</b> وجود ملف في مجلد «قياس الأثر والتقرير» بعد انتهاء البرنامج (لا يُحسب للبرنامج الجاري).</li>
        <li>البرامج التي لم تبدأ لا تدخل في الحساب.</li></ul></details>`;
  }
  function domCards(D) {
    return `<div class="ld-dg">${D.doms.map((d, k) => { const L = D.all.filter(p => p.dom === d), n = s => L.filter(p => p.s === s).length;
      return `<button class="card ld-db" style="--c:${DOM[d] || 'var(--brand)'}" data-go="ld/${k}"><b>${esc(d)}</b><small>${ar(L.length)} برنامجًا · ${ar(new Set(L.map(p => p.n)).size)} أسماء برامج · ${ar(new Set(L.map(p => p.t.name)).size)} معلمة</small>
        <span class="ld-dots"><span class="chip s-part">${ar(n('run'))} جارٍ</span><span class="chip s-ok">${ar(n('done'))} انتهى</span><span class="chip s-na">${ar(n('wait'))} لم يبدأ</span><span class="chip s-ok">${ar(L.reduce((a, p) => a + p.ev.length, 0))} شاهد</span></span></button>`; }).join('')}</div>`;
  }
  function domain(D, k) {
    const d = D.doms[k]; if (d === undefined) return home(D);
    const L = D.all.filter(p => p.dom === d).sort((a, b) => a.n.localeCompare(b.n, 'ar') || (a.from ? day(a.from.g) : 9e15) - (b.from ? day(b.from.g) : 9e15));
    const names = [...new Set(L.map(p => p.n))];
    return nav(['lg', 'الأنشطة الصفية'], ['ld', 'المجالات'], ['ld/' + k, d]) + `<div class="ld-dn">${D.doms.map((x, j) => `<button style="--c:${DOM[x] || 'var(--brand)'}" class="${j === k ? 'on' : ''}" data-go="ld/${j}">${esc(x)}</button>`).join('')}</div>
    <div class="card ld-h" style="border-inline-start-color:${DOM[d] || 'var(--brand)'}"><h2>مجال ${esc(d)}</h2><p>${ar(L.length)} برنامجًا لدى ${ar(new Set(L.map(p => p.t.name)).size)} معلمة · ${names.map(esc).join('، ')}</p></div>
    ${names.map(n => { const R = D.recs.filter(r => r.dom === d && r.n === n); return `<h3 class="ld-sec">${esc(n)} — ${ar(R.length)} فصول · المعلمات: ${[...new Set(R.flatMap(r => r.T.map(t => t.name)))].map(esc).join('، ')}</h3>` + recTable(R); }).join('')}`;
  }
  // صفحة المعلمة: زرّا «الأنشطة الصفية» و«الأنشطة اللاصفية» (طلب المستخدمة 2026-10-18)
  const nN = s => String(s).replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const tPeriods = (D, t) => D.weeks.map(w => ({ w: w.n.replace(/^\d+\.\s*/, ''), url: w.url, files: w.files.concat(...(w.subs || []).map(s => s.files)).filter(f => nN(f.n).includes(nN(t.name))) })).filter(w => w.files.length);
  function teacher(D, i) {
    const t = D.teachers[i]; if (!t) return home(D);
    const n = tPeriods(D, t).reduce((s, w) => s + w.files.length, 0), ev = t.p.reduce((s, p) => s + p.ev.length, 0);
    return nav(['lts', 'المعلمات'], ['lt/' + i, t.name]) + `<div class="card ld-h"><h2>${esc(t.name)}</h2><p>${esc(t.cls)} · مادة ${esc(t.subj)}${t.mates.length ? ' · مع ' + t.mates.map(m => esc(m.name)).join(' و ') : ''}</p></div>
    <div class="ld-hub">${hubBtn('ltc/' + i, 'الأنشطة الصفية', `${ar(t.p.length)} برامج · ${ar(ev)} شاهد`, '#0f6b63')}${hubBtn('ltn/' + i, 'الأنشطة اللاصفية', n ? `${ar(n)} تقارير في الفترات` : 'لا توجد تقارير بعد', '#7a4fb5')}</div>`;
  }
  function teacherNon(D, i) {
    const t = D.teachers[i]; if (!t) return home(D);
    const W = tPeriods(D, t);
    return nav(['lts', 'المعلمات'], ['lt/' + i, t.name], ['ltn/' + i, 'الأنشطة اللاصفية']) + `<div class="card ld-h"><h2>الأنشطة اللاصفية — ${esc(t.name)}</h2><p>تقاريرها في الفترات حسب الأسبوع</p></div>`
      + (W.length ? W.map(w => `<h3 class="ld-sec">${esc(w.w)} ${btn(w.url, 'مجلد الأسبوع', 1)}</h3><div class="ld-f">${w.files.map(f => `<a href="https://drive.google.com/file/d/${esc(f.id)}/view" target="_blank" rel="noopener"><b>${esc(f.n)}</b><span>${new Date(f.t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long' })}</span></a>`).join('')}</div>`).join('') : '<p class="ld-empty">لا توجد لها تقارير في الفترات اللاصفية بعد.</p>');
  }
  function teacherClass(D, i) {
    const t = D.teachers[i]; if (!t) return home(D);
    return nav(['lts', 'المعلمات'], ['lt/' + i, t.name], ['ltc/' + i, 'الأنشطة الصفية']) + `<div class="card ld-h"><h2>${esc(t.name)}</h2><p>${esc(t.cls)} · مادة ${esc(t.subj)} · عدد الطالبات ${ar(t.students)} · ${ar(t.p.length)} برامج</p></div>
    <div class="ld-links">${btn(t.url, 'مجلد المعلمة')} ${t.mates.map(m => `<button class="btn sm ghost" data-go="lt/${m.i}">زميلتها: ${esc(m.name)}</button>`).join(' ')} <button class="btn sm ghost" data-go="lc/${D.cls.findIndex(c => c.c === t.cls)}">برامج الفصل</button></div>
    ${t.mates.length ? `<p class="ld-mate">${t.mates.map(m => same(t, m) ? `تنفذ البرامج نفسها مع زميلتها ${esc(m.name)}.` : `برامجها في جدول الإسناد تختلف عن زميلتها ${esc(m.name)}.`).join(' ')}</p>` : '<p class="ld-mate">لا زميلة لها في الفصل.</p>'}${table(t.p, false)}
    ${t.p.map(p => `<h3 class="ld-sec">${esc(p.n)} — الشواهد (${ar(p.ev.length)})</h3>${p.ev.length ? `<div class="ld-f">${p.ev.map(f =>
      `<a href="https://drive.google.com/file/d/${esc(f.id)}/view" target="_blank" rel="noopener"><b>${esc(f.n)}</b><span>${new Date(f.t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long' })}</span></a>`).join('')}</div>` : '<p class="ld-empty">لم تُرفع شواهد بعد.</p>'}`).join('')}`;
  }
  function all(D) {
    return nav(['lp', 'كل البرامج']) + `<div class="card ld-h"><h2>كل البرامج (${ar(D.all.length)})</h2><p>مرتبة حسب تاريخ البداية</p></div>` + table(D.all.slice().sort((a, b) => (a.from ? day(a.from.g) : 9e15) - (b.from ? day(b.from.g) : 9e15)), true);
  }
  // ───── «تقارير المعلمات في الأنشطة اللاصفية» (طلب المستخدمة 2026-10-19): تبويبان «التقارير» و«المؤشرات» ─────
  // الخطة: D.nplan (أسابيع إذاعة كل فصل من جدول الإذاعة + برنامجا المكتبة)؛ الشواهد: D.radio[الفصل] (ev، وفي كل ملف by = من رفعته)؛
  // التقارير: حية من الخادم (a=nall برمز الرائدة، مع صورة التقرير المصغرة)، وإلى أن تصل تُستعمل D.nrecs (بلا صور) من الملف المشفر.
  const NR = { recs: null, loading: false, err: '', f: { cls: '', st: '' }, th: {} };
  // مصغرات الشواهد عبر النظام برمز الرائدة (a=thumb، من الأرشيف فقط) — لا تعتمد على تسجيل دخولها في Google؛ ثلاث في وقت واحد وتُحفظ في الذاكرة
  async function nrThumbs() {
    const q = [...document.querySelectorAll('[data-nrth]')];
    await Promise.all([0, 1, 2].map(async () => { while (q.length) { const el = q.shift(), id = el.dataset.nrth;
      try { if (!NR.th[id]) { const j = await (NR.call || api)({ a: 'thumb', id }); NR.th[id] = j.b64 || ''; }
        if (el.isConnected) el.outerHTML = NR.th[id] ? `<img alt="" src="data:image/jpeg;base64,${NR.th[id]}">` : '<span>صورة</span>'; }
      catch { if (el.isConnected) el.textContent = 'صورة'; } } }));
  }
  function nrLoad() {
    if (NR.loading || NR.recs) return; NR.loading = true;
    (NR.call || api)({ a: 'nall', ...(window.NC_TEST && { test: 1 }) }).then(j => { NR.recs = j.recs || []; NR.err = ''; }).catch(e => { NR.err = e.message; })
      .finally(() => { NR.loading = false; if (/^#lnr/.test(location.hash) && typeof route === 'function') { const y = window.scrollY; route(); window.scrollTo(0, y); } });
  }
  const gDay = s => s ? Date.parse(s + 'T00:00:00Z') : 0;
  const hNum = h => { const [y, m, d] = String(h || '').split('/').map(Number); return (y || 0) * 400 + (m || 0) * 32 + (d || 0); };
  const NS = { rep: ['تقرير صادر', 'ok'], ev: ['شواهد بلا تقرير', 'part'], none: ['لم ترفع الشواهد', 'none'], now: ['جارٍ هذا الأسبوع', 'part'], later: ['لم يحن موعده', 'na'] };
  /** صف لكل معلمة في كل أسبوع من أسابيع فصلها (ولكل نشاط يدوي أصدرته) */
  function nrRows(D) {
    const R = NR.recs || D.nrecs || [], rows = [];
    (D.nplan || []).forEach(c => {
      const W = (D.radio || {})[c.cls] || [];
      c.runs.forEach(r => {
        const fd = W.find(x => x.n === 'الأسبوع ' + String(r.w).padStart(2, '0') + ' — ' + r.topic) || {};
        const state = today > gDay(r.g1) ? 'past' : today >= gDay(r.g0) ? 'now' : 'later';
        c.teachers.forEach(t => rows.push({ c, r, t, state, url: fd.url || '', rec: R.find(x => x.cls === c.cls && x.sid === r.sid && x.teacher === t && x.st !== 'مسودة') || R.find(x => x.cls === c.cls && x.sid === r.sid && x.st !== 'مسودة') || null,
          ev: fd.ev || [] }));   // 2026-11-01: تقرير الفصل وشواهده يُحسبان للمعلمتين
      });
      R.filter(x => x.cls === c.cls && x.sid.startsWith('m|') && x.st !== 'مسودة').forEach(rec => {
        const fd = W.find(x => x.n.startsWith('نشاط يدوي — ' + rec.mname.slice(0, 40))) || {};
        rows.push({ c, r: { topic: rec.mname, days: rec.days, w: rec.w, manual: true, sid: rec.sid }, t: rec.teacher, state: 'past', url: fd.url || '', rec, ev: (fd.ev || []).filter(f => f.by === rec.teacher) });
      });
    });
    const v2N = {}; (D.v2 || []).forEach(v => { if (v.t === 'nonclass' && v.pdf) { const m = String(v.n || '').match(/\d+/); if (m) v2N[v.cls + '|' + +m[0]] = v.pdf; } });
    rows.forEach(x => { if (!x.r.manual && x.r.w) x.v2 = v2N[x.c.cls + '|' + x.r.w] || ''; });
    rows.forEach(x => { x.s = x.rec || x.v2 ? 'rep' : x.ev.length ? 'ev' : x.state === 'past' ? 'none' : x.state === 'now' ? 'now' : 'later'; x.k = x.c.cls + '|' + (x.r.sid || ''); });
    return rows.sort((a, b) => hNum((a.rec && a.rec.days[0]) || a.r.days[0]) - hNum((b.rec && b.rec.days[0]) || b.r.days[0]) || a.c.cls.localeCompare(b.c.cls, 'ar'));
  }
  // عنوان الاصطفاف الصباحي كاملًا من أدلة المكتبة (كما في cn.js)، لا موضوع جدول الإذاعة — 2026-10-29
  const NR_T = { 1: 'حياكم — معًا لوطنٍ يسوده العدل والوفاء', 2: 'رحلة نجاح — التخطيط يصنع النجاح', 3: 'سفراء الاستدامة والوعي البيئي — قادة الاستدامة البيئية',
    4: 'صحتي مسؤوليتي — موهبة تُصقل… وهوية نعتز بها', 5: 'الإرث والأمجاد — مسيرة وطن… وطموح جيل', 6: 'الإرث والأمجاد — أمن وطن… وعطاء رجال',
    7: 'صانع الأثر — ما وراء الظواهر الفلكية', 8: 'مهارات المستقبل — الذكاء الاصطناعي.. قدرات وتطبيقات', 9: 'مهارات المستقبل — الإحصاء.. قراءة للواقع',
    10: 'سفراء الاستدامة والوعي البيئي — الغطاء النباتي… ثروة ومسؤولية',
    11: 'كن واعيًا — وحدةٌ ووفاء', 12: 'كن واعيًا — حين تصنع المعرفة فرقًا', 13: 'كن واعيًا — قيمٌ تجمعنا… ووطنٌ نفخر به',
    14: 'صحتي مسؤوليتي — نحو صحة أفضل', 16: 'رحلة نجاح — وعيك يحميك' };   // 11–16 من أدلة «عين» في ون درايف (2026-11-10)
  const nrRad = r => NR_T[r.w] || r.radio || '';
  const nrSpan = days => !days || !days.length ? '—' : days.length === 1 ? hd(days[0]) : hd(days[0]) + ' – ' + hd(days[days.length - 1]);
  const nrTabs = tab => `<div class="nr-tabs"><button class="${tab ? '' : 'on'}" data-go="lnr">التقارير</button><button class="${tab === 'c' ? 'on' : ''}" data-go="lnr/c">التقويم</button><button class="${tab === 'm' ? 'on' : ''}" data-go="lnr/m">المؤشرات</button></div>`;
  const nrThumb = f => `<a class="nr-ev" href="https://drive.google.com/file/d/${esc(f.id)}/view" target="_blank" rel="noopener" title="${esc(f.n)}">${/^image\//.test(f.m)
    ? (NR.th[f.id] ? `<img alt="" src="data:image/jpeg;base64,${NR.th[f.id]}">` : `<span data-nrth="${esc(f.id)}">…</span>`) : `<span>${/pdf/.test(f.m) ? 'PDF' : /video/.test(f.m) ? 'فيديو' : 'ملف'}</span>`}</a>`;
  /* 2026-11-15 (طلبها): تقرير واحد للأسبوع — الصور والتقرير مرة واحدة، وتحتها ملاحظة نصية لكل معلمة
     (هل أرسلت الصور؟ هل أصدرت التقرير أو شاركت؟) بدل تكرار الصف نفسه لكل معلمة. */
  const nrNm = s => String(s || '').replace(/^أ\s*\.\s*/, '').replace(/\s+/g, ' ').trim();
  function nrOne(G) {
    const x = G[0], recs = [...new Set(G.map(q => q.rec).filter(Boolean))], rec = recs.find(r => r.pdf) || recs[0] || null;
    const v2 = (G.find(q => q.v2) || {}).v2 || '', days = rec ? rec.days : x.r.days;
    const ev = x.ev.slice(); G.slice(1).forEach(q => q.ev.forEach(f => { if (!ev.some(e => e.id === f.id)) ev.push(f); }));
    const hasBy = ev.some(f => f.by), issued = !!(rec || v2), ts = [...new Set(G.map(q => q.t))];
    const note = t => { const P = [], n = ev.filter(f => nrNm(f.by) === nrNm(t)).length;
      if (hasBy) P.push(n ? `<b class="nr-y">أرسلت الصور</b> (${ar(n)})` : '<b class="nr-n">لم ترسل صورًا</b>');
      if (recs.some(r => nrNm(r.teacher) === nrNm(t))) P.push('<b class="nr-y">أصدرت التقرير</b>');
      else { const pr = recs.find(r => r.partner && nrNm(r.partner.n) === nrNm(t));
        if (pr) P.push(pr.partner.took ? '<b class="nr-y">شاركت في التنفيذ</b>' : '<b class="nr-n">لم تشارك في التنفيذ</b>');
        else if (issued && ts.length > 1) P.push('التقرير مشترك ويُحسب لها'); }
      if (!P.length) P.push(ev.length ? 'الشواهد مرفوعة في مجلد الفصل' : 'لا ملاحظات');
      return `<li><strong>${esc(t)}</strong>: ${P.join(' · ')}</li>`; };
    return `<div class="nr-r"><div class="nr-who"><span class="chip s-${NS[x.s][1]}">${NS[x.s][0]}</span>
        <small>${nrSpan(days)}${rec ? ` · ${ar(rec.dur || 15)} دقيقة · ${rec.students == null ? '—' : ar(rec.students) + ' طالبة'}${rec.dis ? ` · ${ar(rec.dis)} من ذوات الإعاقة` : ''}` : ''}</small>
        ${rec && rec.pcount ? `<small>الشراكات (${ar(rec.pcount)}): ${esc(rec.pnames)}</small>` : ''}
        <ul class="nr-note">${ts.map(note).join('')}</ul></div>
      <div class="nr-evs">${ev.slice(0, 10).map(nrThumb).join('')}${ev.length > 10 ? `<span class="nr-more">+${ar(ev.length - 10)}</span>` : ''}${ev.length ? '' : '<span class="ld-empty" style="margin:0">لا شواهد</span>'}</div>
      <div class="nr-rep">${rec && rec.pdf ? `<a href="https://drive.google.com/file/d/${esc(rec.pdf.id)}/view" target="_blank" rel="noopener" title="${esc(rec.pdf.name)}">${rec.thumb
        ? `<img alt="التقرير" src="data:image/jpeg;base64,${rec.thumb}">` : '<span class="nr-noth">PDF</span>'}<span>التقرير${rec.ver > 1 ? ` (الإصدار ${ar(rec.ver)})` : ''}</span></a>` : v2 ? `<a href="${esc(v2)}" target="_blank" rel="noopener"><span class="nr-noth">PDF</span><span>التقرير</span></a>` : '<span class="ld-empty" style="margin:0">لم يصدر التقرير</span>'}</div></div>`;
  }
  function nrReports(D, rows) {
    const F = NR.f, cls = (D.nplan || []).map(c => c.cls);
    const shown = rows.filter(x => (!F.cls || x.c.cls === F.cls) && (!F.st || x.s === F.st));
    const groups = []; shown.forEach(x => { let g = groups.find(q => q.k === x.k); if (!g) groups.push(g = { k: x.k, x, rows: [] }); g.rows.push(x); });
    groups.sort((p, q) => (p.x.r.manual ? 1 : 0) - (q.x.r.manual ? 1 : 0) || (p.x.r.w || 99) - (q.x.r.w || 99) || p.x.c.cls.localeCompare(q.x.c.cls, 'ar'));   // 2026-11-15: من الأسبوع الأول
    return `<div class="nr-f"><select id="nrC"><option value="">كل الفصول</option>${cls.map(c => `<option${F.cls === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <select id="nrS"><option value="">كل الحالات</option>${Object.entries(NS).map(([k, v]) => `<option value="${k}"${F.st === k ? ' selected' : ''}>${v[0]}</option>`).join('')}</select>
      <span class="muted">${ar(groups.length)} أسبوعًا · تقرير واحد لكل أسبوع</span></div>
    ${groups.map(({ x, rows: G }) => { const r = x.r, c = x.c;
      return `<div class="card nr-g"><div class="nr-h"><div><b>${r.manual ? 'نشاط يدوي: ' + esc(r.topic) : `الأسبوع ${WK[r.w] || ar(r.w)}`}</b>
          <span>${esc(c.cls)} · ${nrSpan(r.days)}${r.dn ? ' (' + r.dn.join('، ') + ')' : ''}</span>
          ${r.manual ? '' : `<span>عنوان الاصطفاف الصباحي: ${esc(nrRad(r) || '—')}</span><span>عنوان الصلاة: ${esc(r.prayer || '—')}</span>`}</div>
        ${x.url ? `<a class="btn sm ghost" href="${esc(x.url)}" target="_blank" rel="noopener">رابط الشواهد</a>` : ''}</div>${nrOne(G)}</div>`; }).join('') || '<p class="ld-empty">لا نتائج.</p>'}`;
  }
  function nrMetrics(D, rows) {
    const W = rows.filter(x => !x.r.manual), due = W.filter(x => x.state === 'past'), done = due.filter(x => x.s === 'rep'), R = rows.filter(x => x.rec).map(x => x.rec);
    const sum = k => R.reduce((a, r) => a + (Number(r[k]) || 0), 0), withP = R.filter(r => r.partner && r.partner.n), took = withP.filter(r => r.partner.took).length;
    const pct = due.length ? Math.round(done.length / due.length * 100) : null;
    const names = [...new Set(R.filter(r => r.pcount && r.pnames).flatMap(r => r.pnames.split(/[،,]\s*/)).map(s => s.trim()).filter(Boolean))];
    const kpi = [[pct === null ? '—' : ar(pct) + '٪', 'نسبة الإنجاز', `${ar(done.length)} من ${ar(due.length)} تقريرًا مستحقًا`], [ar(R.length), 'تقريرًا صادرًا', (m => m ? 'منها ' + ar(m) + ' لأنشطة يدوية' : 'في أسابيع الإذاعة')(rows.filter(x => x.r.manual && x.rec).length)],
      [ar(due.filter(x => x.s === 'none').length), 'بلا شواهد', 'أسابيع انتهت ولم تُرفع شواهدها'], [ar(sum('students')), 'طالبة مشاركة', 'مجموع التقارير الصادرة'],
      [ar(sum('dis')), 'من ذوات الإعاقة', 'مجموع التقارير الصادرة'], [ar(sum('pcount')), 'شراكة مجتمعية', names.length ? names.slice(0, 3).join('، ') + (names.length > 3 ? '…' : '') : 'لا توجد'],
      [withP.length ? ar(took) + ' / ' + ar(withP.length) : '—', 'مشاركة الزميلات', 'شاركت فعلًا في التنفيذ']];
    // الخطة الزمنية: صف لكل فصل، عمود لكل أسبوع (١–١٩)، والخانة ملونة بحالة معلماته
    const cell = (c, w) => { const r = c.runs.find(q => q.w === w); if (!r) return '<td></td>';
      const X = rows.filter(x => x.c === c && x.r === r), all = X.every(x => x.s === 'rep'), some = X.some(x => x.s === 'rep' || x.s === 'ev');
      const s = X[0].state === 'later' ? 'na' : X[0].state === 'now' ? (all ? 'ok' : 'part') : all ? 'ok' : some ? 'part' : 'none';
      return `<td class="nr-c s-${s}" title="${esc(nrRad(r) || '—')} · ${esc(r.prayer || '—')} — ${nrSpan(r.days)} — ${X.map(x => x.t + ': ' + NS[x.s][0]).join('، ')}">${esc(r.radio || r.prayer || '—')}<small>${X.filter(x => x.s === 'rep').length ? ar(X.filter(x => x.s === 'rep').length) + '/' + ar(X.length) : ''}</small></td>`; };
    const curW = (() => { let w = 0; (D.nplan || []).forEach(c => c.runs.forEach(r => { if (today >= gDay(r.g0)) w = Math.max(w, r.w); })); return w; })();
    const byT = {}; due.forEach(x => { (byT[x.t] ||= { t: x.t, cls: x.c.cls, due: 0, rep: 0, miss: [], ev: [] }); const b = byT[x.t]; b.due++;
      if (x.s === 'rep') b.rep++; else if (x.s === 'ev') b.ev.push(x); else b.miss.push(x); });
    const T = Object.values(byT), okT = T.filter(b => b.rep === b.due), missT = T.filter(b => b.miss.length), evT = T.filter(b => b.ev.length);
    const lbl = x => `الأسبوع ${WK[x.r.w] || ar(x.r.w)}`;
    return `<div class="ld-k">${kpi.map(([n, l, s]) => `<div class="card"><b>${n}</b><span>${l}</span><small class="nr-ks">${esc(s)}</small></div>`).join('')}</div>
    <h3 class="ld-sec">الخطة الزمنية للأنشطة اللاصفية</h3>
    <div class="nr-leg"><span class="nr-c s-ok">صدرت تقاريره</span><span class="nr-c s-part">جزئي / جارٍ</span><span class="nr-c s-none">انتهى بلا شواهد</span><span class="nr-c s-na">لم يحن</span></div>
    <div class="card ld-tw"><table class="ld-t nr-plan"><thead><tr><th>الفصل</th>${Array.from({ length: 19 }, (_, i) => `<th${i + 1 === curW ? ' class="nr-cur"' : ''}>${ar(i + 1)}</th>`).join('')}</tr></thead>
      <tbody>${(D.nplan || []).map(c => `<tr><th>${esc(c.cls)}<small>${c.teachers.map(esc).join(' و')}</small></th>${Array.from({ length: 19 }, (_, i) => cell(c, i + 1)).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="card ld-tw" style="margin-top:12px"><table class="ld-t"><thead><tr><th>الأسبوع</th><th>الفصل</th><th>عنوان الاصطفاف الصباحي وعنوان الصلاة</th><th>الأيام</th><th>المعلمات</th></tr></thead><tbody>
      ${(D.nplan || []).flatMap(c => c.runs.map(r => ({ c, r }))).sort((a, b) => a.r.w - b.r.w).map(({ c, r }) => `<tr><td>${WK[r.w] || ar(r.w)}</td><td>${esc(c.cls)}</td>
        <td><b>الاصطفاف الصباحي:</b> ${esc(nrRad(r) || '—')}<br><b>الصلاة:</b> ${esc(r.prayer || '—')}</td><td>${nrSpan(r.days)}</td>
        <td>${rows.filter(x => x.c === c && x.r === r).map(x => `${esc(x.t)} <span class="chip s-${NS[x.s][1]}">${NS[x.s][0]}</span>`).join('<br>')}</td></tr>`).join('')}</tbody></table></div>
    <div class="nr-cols">
      <div class="card nr-l"><h3>المعلمات المنجزات (${ar(okT.length)})</h3>${okT.length ? okT.map(b => `<div><b>${esc(b.t)}</b> <small>${esc(b.cls)} · ${ar(b.rep)} من ${ar(b.due)}</small></div>`).join('') : '<p class="ld-empty">لا توجد بعد.</p>'}</div>
      <div class="card nr-l"><h3>لم يرفعن الشواهد (${ar(missT.length)})</h3>${missT.length ? missT.map(b => `<div><b>${esc(b.t)}</b> <small>${esc(b.cls)} · ${b.miss.map(lbl).join('، ')}</small></div>`).join('') : '<p class="ld-empty">لا توجد — كل الأسابيع المنتهية فيها شواهد.</p>'}</div>
      <div class="card nr-l"><h3>شواهد بلا تقرير (${ar(evT.length)})</h3>${evT.length ? evT.map(b => `<div><b>${esc(b.t)}</b> <small>${esc(b.cls)} · ${b.ev.map(lbl).join('، ')}</small></div>`).join('') : '<p class="ld-empty">لا توجد.</p>'}</div>
    </div>
    ${names.length ? `<div class="card nr-l" style="margin-top:12px"><h3>الشراكات المجتمعية (${ar(names.length)})</h3><div>${names.map(esc).join('، ')}</div></div>` : ''}`;
  }
  function nrPage(D, a) {
    nrCss(); nrLoad(); setTimeout(nrThumbs, 0);
    nrNorm(D); const rows = nrRows(D), tab = a === 'm' ? 'm' : /^c/.test(a || '') ? 'c' : '';
    return nav(['lnr', 'تقارير المعلمات في الأنشطة اللاصفية']) + `<div class="card ld-h"><h2>تقارير المعلمات في الأنشطة اللاصفية</h2>
      <p>بطاقات تنفيذ الفترات اللاصفية (الاصطفاف الصباحي والصلاة) لكل معلمة في أسابيع إذاعة فصلها${NR.loading ? ' · جارٍ تحديث التقارير…' : NR.err ? ' · تعذّر تحديث التقارير: ' + esc(NR.err) : ''}</p></div>`
      + nrTabs(tab) + (tab === 'm' ? nrMetrics(D, rows) : tab === 'c' ? nrCal(D, rows, String(a)) : nrReports(D, rows));
  }
  // تاريخ هجري «ي/ش/س» ← يوم ميلادي (UTC) من تقويم أم القرى في المتصفح (لعام ١٤٤٨هـ)
  const H2G = (() => { let M; return h => { if (!M) { M = {}; const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
    for (let t = Date.UTC(2026, 5, 1); t < Date.UTC(2027, 7, 1); t += 864e5) { const P = f.formatToParts(new Date(t)), g = k => +P.find(x => x.type === k).value; M[g('year') + '/' + g('month') + '/' + g('day')] = t; } }
    const [y, m, d] = String(h || '').split('/').map(Number); return M[y + '/' + m + '/' + d]; }; })();
  const DAYN = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  /* أسابيع الإذاعة: إن وصل الأسبوع ٠ أو بلا تواريخ ميلادية (حدث في بيانات 2026-11-12) يُحسب من التواريخ الهجرية،
     فتعود معرّفات التقارير «w|NN|الموضوع» ومجلدات الشواهد «الأسبوع NN — الموضوع» إلى التطابق */
  function nrNorm(D) {
    (D.nplan || []).forEach(c => c.runs.forEach(r => { if (r._n || r.manual) return; r._n = 1;
      const t0 = H2G(r.days[0]), t1 = H2G(r.days[r.days.length - 1]); if (!t0) return;
      const iso = t => new Date(t).toISOString().slice(0, 10);
      if (!r.g0) { r.g0 = iso(t0); r.g1 = iso(t1 || t0); }
      if (!r.dn || !r.dn.some(Boolean)) r.dn = r.days.map(h => DAYN[new Date(H2G(h) || t0).getUTCDay()]);
      if (!r.w) { r.w = weekOf(new Date(t0).toISOString()); r.sid = 'w|' + String(r.w).padStart(2, '0') + '|' + r.topic; }
    }));
  }
  /* «التقويم» (2026-11-15 طلبها): شهر هجري كامل؛ في كل يوم فصول الإذاعة فيه (ملونة بحالة التقارير).
     الضغط على يوم أو فصل ← مختصر أسبوعه في جدول (الإذاعة، الصلاة، المعلمات، الأيام، الحالة)، ومنه «رجوع إلى الشهر».
     المسارات: lnr/c = الشهر الحالي · lnr/cm<شهر> = شهر · lnr/cw<أسبوع> = مختصر الأسبوع */
  const HMN = ['', 'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  const hParts = t => { const P = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(t)), g = k => +P.find(x => x.type === k).value; return [g('year'), g('month'), g('day')]; };
  function nrStOfRun(rows, c, r) { const X = rows.filter(x => x.c === c && x.r === r); if (!X.length) return 'na';
    return X[0].state === 'later' ? 'na' : X.every(x => x.s === 'rep') ? 'ok' : X.some(x => x.s === 'rep' || x.s === 'ev') || X[0].state === 'now' ? 'part' : 'none'; }
  const nrLeg = '<div class="nr-leg"><span class="nr-c s-ok">صدرت تقاريره</span><span class="nr-c s-part">جزئي / جارٍ</span><span class="nr-c s-none">انتهى بلا شواهد</span><span class="nr-c s-na">لم يحن</span></div>';
  const homeBtn = '<button class="btn sm" data-go="start">→ الصفحة الرئيسية</button>';
  function nrCal(D, rows, a) {
    const R = (D.nplan || []).flatMap(c => c.runs.filter(r => r.w > 0 && !r.manual).map(r => ({ c, r })));
    if (!R.length) return '<p class="ld-empty">لا توجد أسابيع إذاعة في الخطة.</p>';
    const Y = 1448, mOf = h => +String(h).split('/')[1];
    if (/^cw\d+$/.test(a)) return nrWeek(D, rows, R, +a.slice(2));
    const Ms = [...new Set(R.flatMap(({ r }) => r.days.map(mOf)))].sort((x, y) => x - y), [ty, tm, td] = hParts(today);
    const m = /^cm\d+$/.test(a) ? +a.slice(2) : (ty === Y ? tm : Ms[0]);
    const lo = Math.min(Ms[0], m), hi = Math.max(Ms[Ms.length - 1], m);
    const day1 = H2G(`${Y}/${m}/1`); if (!day1) return '<p class="ld-empty">تعذّر حساب الشهر.</p>';
    const n = H2G(`${Y}/${m}/30`) ? 30 : 29, lead = new Date(day1).getUTCDay(), isTm = ty === Y && tm === m;
    const runsOn = d => R.filter(({ r }) => r.days.includes(`${Y}/${m}/${d}`)).sort((x, y) => x.c.cls.localeCompare(y.c.cls, 'ar'));
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<div class="nc-d nc-x"></div>');
    for (let d = 1; d <= n; d++) {
      const L = runsOn(d), wd = (lead + d - 1) % 7, g = new Date(day1 + (d - 1) * 864e5);
      const chips = L.map(({ c, r }) => `<button class="nc-it s-${nrStOfRun(rows, c, r)}" data-go="lnr/cw${r.w}" title="${esc(nrRad(r) || r.topic)}"><b>${esc(c.cls.replace(/\d+$/, ar))}</b><small>${esc(String(nrRad(r) || r.topic).split(' — ')[0])}</small></button>`).join('');
      cells.push(`<div class="nc-d${wd >= 5 ? ' nc-we' : ''}${isTm && d === td ? ' nc-today' : ''}${L.length ? ' nc-has' : ''}"${L.length ? ` data-go="lnr/cw${L[0].r.w}"` : ''}><span class="nc-n">${ar(d)}<small>${ar(g.getUTCDate())}/${ar(g.getUTCMonth() + 1)}</small></span>${chips}</div>`);
    }
    while (cells.length % 7) cells.push('<div class="nc-d nc-x"></div>');
    const cnt = R.filter(({ r }) => r.days.some(h => mOf(h) === m)).length;
    return `<div class="ld-links nc-bar">${homeBtn}${m > lo ? `<button class="btn sm ghost" data-go="lnr/cm${m - 1}">→ ${HMN[m - 1]}</button>` : ''}<b class="nc-t">${HMN[m]} ${ar(Y)}هـ</b>${m < hi ? `<button class="btn sm ghost" data-go="lnr/cm${m + 1}">${HMN[m + 1]} ←</button>` : ''}</div>
    <p class="ld-msg" style="margin:0 0 8px">${cnt ? `${ar(cnt)} ${cnt === 1 ? 'إذاعة' : 'إذاعات'} في هذا الشهر · اضغطي على اليوم أو الفصل لعرض مختصر أسبوعه` : 'لا إذاعة في هذا الشهر'}</p>${nrLeg}
    <div class="ld-tw"><div class="nc-m">${DAYN.map((x, i) => `<div class="nc-h${i >= 5 ? ' nc-we' : ''}">${x}</div>`).join('')}${cells.join('')}</div></div>`;
  }
  function nrWeek(D, rows, R, w) {
    const W = R.filter(({ r }) => r.w === w).sort((x, y) => x.c.cls.localeCompare(y.c.cls, 'ar'));
    const m = W.length ? +String(W[0].r.days[0]).split('/')[1] : 0;
    const back = `<button class="btn sm" data-go="lnr/${m ? 'cm' + m : 'c'}">→ رجوع إلى ${m ? 'شهر ' + HMN[m] : 'الشهر'}</button>`;
    const ST = { ok: 'صدرت تقاريره', part: 'جزئي / جارٍ', none: 'انتهى بلا شواهد', na: 'لم يحن' };
    const row = ({ c, r }) => { const s = nrStOfRun(rows, c, r), X = rows.filter(x => x.c === c && x.r === r);
      return `<tr><td><b>${esc(c.cls.replace(/\d+$/, ar))}</b></td><td>${esc(nrRad(r) || r.topic || '—')}</td><td>${esc(r.prayer || '—')}</td>
        <td>${X.length ? X.map(x => `${esc(x.t)}<small>${NS[x.s] ? NS[x.s][0] : ''}</small>`).join('') : esc(c.teachers.join(' و '))}</td>
        <td>${r.days.map((h, i) => `${esc(r.dn[i] || '')} ${hd(h)}`).join('<br>')}</td><td><span class="nr-c s-${s}" style="padding:2px 8px;display:inline-block">${ST[s]}</span></td>
        <td>${(u => u ? `<a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">التقرير PDF</a>` : '—')((X.find(x => x.v2) || {}).v2)}</td></tr>`; };
    return `<div class="ld-links nc-bar">${back}${homeBtn}<b class="nc-t">الأسبوع ${WK[w] || ar(w)}</b></div>
    ${W.length ? `<div class="card ld-tw"><table class="ld-t nc-wt"><thead><tr><th>الفصل</th><th>عنوان الإذاعة</th><th>عنوان الصلاة</th><th>المعلمات المشاركات</th><th>الأيام</th><th>الحالة</th><th>التقرير</th></tr></thead><tbody>${W.map(row).join('')}</tbody></table></div>` : '<p class="ld-empty">لا إذاعة في هذا الأسبوع.</p>'}`;
  }
  document.addEventListener('change', ev => {
    if (ev.target.id !== 'nrC' && ev.target.id !== 'nrS') return;
    NR.f[ev.target.id === 'nrC' ? 'cls' : 'st'] = ev.target.value; if (typeof route === 'function') route();
  });
  function nrCss() {
    if (document.getElementById('nr-css')) return; const s = document.createElement('style'); s.id = 'nr-css';
    s.textContent = `.nr-tabs{display:flex;gap:6px;margin:0 0 12px}.nr-tabs button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 18px;font-weight:600;cursor:pointer}.nr-tabs button.on{background:var(--brand);border-color:var(--brand);color:var(--brand-ink)}
.nr-f{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.nr-f select{padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)}
.nr-g{padding:14px 16px;margin-bottom:12px}.nr-h{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:6px}
.nr-h b{font-size:16px}.nr-h span{display:block;color:var(--muted);font-size:13px}
.nr-r{display:grid;grid-template-columns:minmax(180px,1.1fr) 2fr auto;gap:12px;align-items:center;padding:10px 0;border-top:1px dashed var(--line)}.nr-r:first-of-type{border-top:0}
.nr-who b{display:block}.nr-who small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}.nr-note{margin:8px 0 0;padding:0;list-style:none}.nr-note li{font-size:13px;line-height:1.7;padding:3px 0;border-top:1px dotted var(--line)}.nr-note li:first-child{border-top:0}.nr-note strong{font-weight:700}.nr-who .nr-note b{display:inline}.nr-y{color:var(--ok)}.nr-n{color:var(--none)}
.nr-evs{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.nr-ev{width:46px;height:46px;border-radius:7px;overflow:hidden;border:1px solid var(--line);background:var(--soft);display:grid;place-items:center;font-size:10px;color:var(--muted);text-decoration:none}
.nr-ev img{width:100%;height:100%;object-fit:cover}.nr-more{font-size:12px;color:var(--muted)}
.nr-rep a{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px;text-decoration:none}.nr-rep img{width:58px;border:1px solid var(--line);border-radius:4px;background:#fff}
.nr-noth{width:58px;height:80px;display:grid;place-items:center;border:1px solid var(--line);border-radius:4px;background:var(--soft)}
@media(max-width:700px){.nr-r{grid-template-columns:1fr auto}.nr-evs{grid-column:1/-1;order:3}}
.nr-ks{display:block;color:var(--muted);font-size:11.5px;margin-top:2px}
.nr-plan{font-size:12px}.nr-plan th small{display:block;font-weight:400;color:var(--muted);font-size:11px}.nr-plan td,.nr-plan th{padding:5px 4px;text-align:center;min-width:44px}.nr-plan th:first-child{text-align:right;min-width:130px}
.nr-c{border-radius:6px;font-size:11px;line-height:1.3}.nr-c small{display:block;font-weight:700}.nr-plan th.nr-cur{background:var(--brand);color:var(--brand-ink);border-radius:6px}
.nr-c.s-ok{background:var(--ok-bg);color:var(--ok)}.nr-c.s-part{background:var(--part-bg);color:var(--part)}.nr-c.s-none{background:var(--none-bg);color:var(--none)}.nr-c.s-na{background:var(--na-bg);color:var(--na)}
.nr-leg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.nr-leg .nr-c{padding:3px 10px;font-size:12px}
.nc-bar{align-items:center;flex-wrap:wrap}.nc-t{font-size:17px;margin:0 6px}.nc-m{display:grid;grid-template-columns:repeat(5,minmax(110px,1fr)) repeat(2,minmax(52px,.45fr));gap:5px;min-width:700px}.nc-h{background:var(--soft);font-weight:700;text-align:center;padding:7px 4px;border-radius:8px;font-size:13px}.nc-d{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:6px;min-height:84px;display:flex;flex-direction:column;gap:4px;min-width:0}.nc-d.nc-x{background:transparent;border-style:dashed;opacity:.4}.nc-we{opacity:.55}.nc-has{cursor:pointer}.nc-has:hover{border-color:var(--brand)}.nc-today{outline:2px solid var(--brand);outline-offset:-2px}.nc-n{display:flex;justify-content:space-between;font-weight:700;font-size:14px}.nc-n small{font-weight:400;color:var(--muted);font-size:11px}.nc-it{all:unset;cursor:pointer;border-radius:7px;padding:4px 6px;font-size:11.5px;line-height:1.35;display:block}.nc-it b{display:block;font-size:12px}.nc-it small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nc-it.s-ok{background:var(--ok-bg);color:var(--ok)}.nc-it.s-part{background:var(--part-bg);color:var(--part)}.nc-it.s-none{background:var(--none-bg);color:var(--none)}.nc-it.s-na{background:var(--na-bg);color:var(--na)}.nc-wt td small{display:block;color:var(--muted);font-size:11.5px;margin-bottom:4px}
.nr-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:12px}.nr-l{padding:14px 16px}.nr-l h3{margin:0 0 8px;font-size:15px}.nr-l>div{padding:5px 0;border-top:1px dashed var(--line)}.nr-l small{color:var(--muted)}`;
    document.head.appendChild(s);
  }
  // «الأيام والمناسبات» (2026-10-19): لكل مناسبة رابط/رمز تكتب منه الطالبة رسالة (site/m/?o=<id>)، والرسائل حيّة من الخادم
  // (Occasions.gs: olist / oset / omsgs / omark). القائمة قابلة للإضافة والفتح/الإغلاق، ولا يُحذف منها شيء.
  const OC = { occ: null, msgs: {}, busy: {}, err: '', f: { cls: '', st: '' } };
  const ocDay = t => { try { const P = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Asia/Riyadh' }).formatToParts(new Date(t.replace(' ', 'T') + ':00+03:00')), g = k => P.find(x => x.type === k).value;
    return ar(g('day')) + RLM + '/' + ar(g('month')) + RLM + '/' + ar(g('year')) + 'هـ'; } catch { return ''; } };
  const ocN = n => n === 1 ? 'رسالة واحدة' : n === 2 ? 'رسالتان' : n >= 3 && n <= 10 ? ar(n) + ' رسائل' : ar(n) + ' رسالة';
  const ocUrl = id => new URL('m/?o=' + id, location.href.split('#')[0]).href;
  const ocRe = () => { if (/^#l(o|cal)/.test(location.hash) && typeof route === 'function' && !(document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) { const y = window.scrollY; route(); window.scrollTo(0, y); } };
  function ocLoad(force) {
    if ((OC.occ && !force) || OC.busy.list) return; OC.busy.list = 1;
    api({ a: 'olist' }).then(j => { OC.occ = j.occ; OC.err = ''; }).catch(e => { OC.err = e.message; }).finally(() => { OC.busy.list = 0; ocRe(); });
  }
  function ocLoadMsgs(id, force) {
    if ((OC.msgs[id] && !force) || OC.busy[id]) return; OC.busy[id] = 1;
    api({ a: 'omsgs', o: id }).then(j => { OC.msgs[id] = j.msgs; OC.err = ''; }).catch(e => { OC.err = e.message; }).finally(() => { OC.busy[id] = 0; ocRe(); });
  }
  // ── بطاقة تنفيذ البرنامج: من المكتبة الاسم والمجال وعدد الحصص؛ والباقي خيارات تعبئها رائدة النشاط (تُحفظ مع المناسبة) ──
  const OC_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
  const OC_CLS = ['أول متوسط 1', 'أول متوسط 2', 'أول متوسط 3', 'ثاني متوسط 1', 'ثاني متوسط 2', 'ثاني متوسط 3', 'ثالث متوسط 1', 'ثالث متوسط 2', 'ثالث متوسط 3'];
  const OC_ICONS = ['بنك الإثراءات', 'التطوير الذاتي', 'قيمنا الغالية', 'نادي القراءة'];
  function ocLoadLib() {
    if (OC.lib || OC.busy.lib) return; OC.busy.lib = 1;
    api({ a: 'olib' }).then(j => { OC.lib = j; }).catch(e => { OC.err = e.message; }).finally(() => { OC.busy.lib = 0; ocRe(); });
  }
  const ocLibList = () => { ocLoadLib(); return `<datalist id="ocLibL">${((OC.lib || {}).lib || []).map(l => `<option value="${esc(l.name)}">`).join('')}</datalist>`; };
  function ocCardForm(o, M) {
    ocLoadLib();
    const LB = OC.lib, libRow = n => ((LB || {}).lib || []).find(l => l.name === n);
    const f = Object.assign({ lib: o.lib || o.name, sem: 'الفصل الدراسي الأول', grades: [], self: true, exec: [], sw: '', sd: '', ew: '', ed: '', st: '', dis: '', parents: '', icon: '', pcount: '', pnames: '' }, o.form || {}, (OC.draft || {})[o.id] || {});
    if (!f.sessions) f.sessions = (libRow(f.lib) || {}).sessions || 1;
    const sel = (id, opts, v) => `<select id="${id}"><option value="">—</option>${opts.map(([x, l]) => `<option value="${esc(x)}"${String(x) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    const W = Array.from({ length: 19 }, (_, i) => [i + 1, 'الأسبوع ' + (WK[i + 1] || ar(i + 1))]);
    const stSum = f.grades.reduce((s, c) => s + (+((LB || {}).students || {})[c] || 0), 0);
    const chk = (cls, v, on, l) => `<label class="oc-ck"><input type="checkbox" class="${cls}" value="${esc(v)}"${on ? ' checked' : ''}> ${esc(l)}</label>`;
    return `<details class="card oc-card" data-occ="${esc(o.id)}"${OC.cardOpen === o.id ? ' open' : ''}><summary><b>بطاقة تنفيذ البرنامج (التقرير)</b><span>${o.card ? 'أُنشئت بطاقة · يمكنك تعديلها وإعادة إنشائها' : 'لم تُنشأ بعد'}</span></summary>
      <p class="ld-msg">من المكتبة: اسم البرنامج والمجال (الأيام والمناسبات) وعدد الحصص. الباقي اختاري ما يناسب. التاريخ يُكتب من التقويم الدراسي: اليوم ثم الشهر ثم السنة، والختم وتوقيعك في أسفل البطاقة.</p>
      <div class="oc-g">
        <label class="oc-w">برنامج المكتبة<input id="cfLib" list="ocLibL" maxlength="120" value="${esc(f.lib)}">${ocLibList()}</label>
        <label>الفصل الدراسي${sel('cfSem', ['الفصل الدراسي الأول', 'الفصل الدراسي الثاني', 'الفصل الدراسي الثالث'].map(x => [x, x]), f.sem)}</label>
        <label>عدد حصص البرنامج<input id="cfSes" type="number" min="1" max="60" value="${esc(f.sessions)}"></label>
        <fieldset class="oc-w"><legend>الصفوف المشاركة <button type="button" class="btn sm ghost" data-oc="allcls">الكل</button></legend><div class="oc-cks">${OC_CLS.map(c => chk('cfCls', c, f.grades.includes(c), c)).join('')}</div></fieldset>
        <fieldset class="oc-w"><legend>المنفذة</legend><div class="oc-cks">${chk('cfSelf', '1', f.self !== false, 'رائدة النشاط (منى العمري)')}${((LB || {}).teachers || []).map(t => chk('cfEx', t, f.exec.includes(t), t)).join('')}</div>
          <small class="ld-msg">أول معلمتين تُوقّعان في خانتي المعلمات (من التواقيع المحفوظة).</small></fieldset>
        <label>بداية التنفيذ: الأسبوع${sel('cfSW', W, f.sw)}</label><label>اليوم${sel('cfSD', OC_DAYS.map(d => [d, d]), f.sd)}</label>
        <label>نهاية التنفيذ: الأسبوع${sel('cfEW', W, f.ew)}</label><label>اليوم${sel('cfED', OC_DAYS.map(d => [d, d]), f.ed)}</label>
        <label>عدد الطالبات المشاركات<input id="cfSt" type="number" min="0" value="${esc(f.st)}">
          <span class="oc-sug">${stSum ? `<button type="button" class="btn sm ghost" data-oc="st" data-v="${stSum}">طالبات الصفوف المختارة: ${ar(stSum)}</button>` : ''}${M && M.length ? `<button type="button" class="btn sm ghost" data-oc="st" data-v="${M.length}">عدد الرسائل: ${ar(M.length)}</button>` : ''}</span></label>
        <label>المشاركات من ذوات الإعاقة<input id="cfDis" type="number" min="0" value="${esc(f.dis)}"></label>
        <label>أولياء الأمور المشاركون<input id="cfPar" type="number" min="0" value="${esc(f.parents)}"></label>
        <label>أيقونة التنفيذ في منصة مدرستي${sel('cfIc', OC_ICONS.map(x => [x, x]), f.icon)}</label>
        <label>عدد الشراكات المجتمعية<input id="cfPc" type="number" min="0" value="${esc(f.pcount)}"></label>
        <label class="oc-w">أسماء الشراكات المجتمعية<input id="cfPn" maxlength="300" value="${esc(f.pnames)}"></label>
        <label class="oc-w">صورة من التنفيذ للبطاقة <small>(اختياري؛ تُحفظ في مجلد المناسبة بالأرشيف، وتُوضع أول صورة فيه بجانب رمز QR)</small><input id="cfImg" type="file" accept="image/*"></label>
      </div>
      <div class="oc-bt"><button class="btn" data-oc="card" data-id="${esc(o.id)}">إنشاء البطاقة وتنزيلها (PDF)</button>${o.card ? `<button class="btn ghost" data-oc="dl" data-id="${esc(o.id)}">تنزيل آخر بطاقة</button>` : ''}<span class="ld-msg" id="cfM"></span></div></details>`;
  }
  // ── «قياس أثر البرنامج»: نموذج برامج الخطة التشغيلية نفسه؛ يُعبأ في PowerPoint على جهاز المدرسة (tools/oc_impact.js) خلال دقائق ──
  const IMP = { DOM: ['الإدارة المدرسية', 'نواتج التعلم', 'التعليم والتعلم', 'البيئة المدرسية'], PERF: ['جيد', 'مقبول', 'ضعيف'], IMPACT: ['تأثير ملحوظ', 'طفيف', 'لا يوجد'],
    TOOLS: ['الاستبانات', 'المقابلات', 'الملاحظة المباشرة'], METH: ['لقاء', 'ورشة عمل', 'مواد إعلامية', 'زيارة خارجية', 'معرض', 'مسابقة'],
    EV: ['صور', 'محاضر وتقارير', 'مقاطع فيديو', 'مواد إعلامية منوعة', 'تطبيقات التواصل الاجتماعي'] };
  function ocImpactForm(o, M) {
    if (!o.form) return `<div class="card oc-card oc-lock"><b>قياس أثر البرنامج</b><span>أنشئي بطاقة التنفيذ أولًا؛ منها يُؤخذ الأسبوع والتاريخ وعدد الطالبات وأولياء الأمور.</span></div>`;
    const nT = (o.form.self !== false ? 1 : 0) + (o.form.exec || []).length;
    const f = Object.assign({ domain: '', audience: 'الطالبات', perf: '', impact: '', goal: '', ipct: '', tools: M && M.length ? ['الملاحظة المباشرة'] : [], toolOther: M && M.length ? 'رسائل الطالبات' : '',
      methods: [], methodOther: '', teachers: nT, committee: 'نعم', positives: '', difficulties: '', evidence: ['صور'] }, o.imp || {}, (OC.idraft || {})[o.id] || {});
    const rad = (name, L, v) => `<div class="oc-cks">${L.map(x => `<label class="oc-ck"><input type="radio" name="${name}" value="${esc(x)}"${x === v ? ' checked' : ''}> ${esc(x)}</label>`).join('')}</div>`;
    const cks = (cls, L, V) => `<div class="oc-cks">${L.map(x => `<label class="oc-ck"><input type="checkbox" class="${cls}" value="${esc(x)}"${V.includes(x) ? ' checked' : ''}> ${esc(x)}</label>`).join('')}</div>`;
    const st = o.impSt === 'pending' ? '<span class="oc-st wait">جارٍ تعبئة النموذج على جهاز المدرسة (خلال ٥–١٠ دقائق)</span>' : o.impSt === 'done' ? '<span class="oc-st ok">النموذج جاهز</span>'
      : o.impSt === 'err' ? `<span class="oc-st err">${esc(o.impErr)}</span>` : '<span>لم يُعبأ بعد</span>';
    return `<details class="card oc-card oc-imp" data-occ="${esc(o.id)}"${OC.impOpen === o.id ? ' open' : ''}><summary><b>قياس أثر البرنامج</b>${st}</summary>
      <p class="ld-msg">النموذج نفسه المستخدم في برامج الخطة التشغيلية. الأسبوع وتاريخ التنفيذ وعدد الطالبات وأولياء الأمور من بطاقة التنفيذ. بعد الحفظ يُعبأ على جهاز المدرسة ويظهر هنا للتنزيل، ويُحفظ في الأرشيف.</p>
      <div class="oc-g">
        <fieldset class="oc-w"><legend>المجال</legend>${rad('ifDom', IMP.DOM, f.domain)}</fieldset>
        <label>المستهدفون<input id="ifAud" maxlength="60" value="${esc(f.audience)}"></label>
        <label>عدد المعلمات<input id="ifT" type="number" min="0" max="99" value="${esc(f.teachers)}"></label>
        <fieldset><legend>الأداء العام للبرنامج</legend>${rad('ifPerf', IMP.PERF, f.perf)}</fieldset>
        <fieldset><legend>مستوى الأثر</legend>${rad('ifImp', IMP.IMPACT, f.impact)}</fieldset>
        <label>نسبة تحقق الأهداف ٪<input id="ifGoal" type="number" min="0" max="100" value="${esc(f.goal)}"></label>
        <label>النسبة المئوية للأثر ٪<input id="ifPct" type="number" min="0" max="100" value="${esc(f.ipct)}"></label>
        <fieldset class="oc-w"><legend>أدوات قياس الأثر</legend>${cks('ifTool', IMP.TOOLS, f.tools)}<label class="oc-ot">أخرى<input id="ifTO" maxlength="60" value="${esc(f.toolOther)}"></label></fieldset>
        <fieldset class="oc-w"><legend>أسلوب التنفيذ</legend>${cks('ifMeth', IMP.METH, f.methods)}<label class="oc-ot">أخرى<input id="ifMO" maxlength="60" value="${esc(f.methodOther)}"></label></fieldset>
        <fieldset><legend>مشاركة أعضاء اللجنة</legend>${rad('ifCom', ['نعم', 'لا'], f.committee)}</fieldset>
        <fieldset class="oc-w"><legend>شواهد تنفيذ البرنامج</legend>${cks('ifEv', IMP.EV, f.evidence)}</fieldset>
        <label class="oc-w">الإيجابيات <small>(سطر لكل نقطة)</small><textarea id="ifPos" rows="3" maxlength="600">${esc(f.positives)}</textarea></label>
        <label class="oc-w">الصعوبات في التنفيذ<textarea id="ifDif" rows="3" maxlength="600">${esc(f.difficulties)}</textarea></label>
      </div>
      <div class="oc-bt"><button class="btn" data-oc="imp" data-id="${esc(o.id)}">حفظ وإعداد النموذج</button>${o.impFile ? `<button class="btn ghost" data-oc="impdl" data-id="${esc(o.id)}">تنزيل قياس الأثر (PDF)</button>` : ''}${o.impSt === 'pending' ? `<button class="btn ghost" data-oc="impre" data-id="${esc(o.id)}">تحديث الحالة</button>` : ''}<span class="ld-msg" id="ifM"></span></div></details>`;
  }
  function ocReadImp(box) {
    const v = id => (box.querySelector('#' + id) || {}).value || '', r = n => (box.querySelector(`input[name=${n}]:checked`) || {}).value || '', all = c => [...box.querySelectorAll('.' + c + ':checked')].map(x => x.value);
    return { domain: r('ifDom'), audience: v('ifAud').trim(), teachers: v('ifT'), perf: r('ifPerf'), impact: r('ifImp'), goal: v('ifGoal'), ipct: v('ifPct'), tools: all('ifTool'), toolOther: v('ifTO').trim(),
      methods: all('ifMeth'), methodOther: v('ifMO').trim(), committee: r('ifCom'), evidence: all('ifEv'), positives: v('ifPos').trim(), difficulties: v('ifDif').trim() };
  }
  function ocReadForm(box) {
    const v = id => (box.querySelector('#' + id) || {}).value || '', all = c => [...box.querySelectorAll('.' + c + ':checked')].map(x => x.value);
    return { lib: v('cfLib').trim(), sem: v('cfSem'), sessions: v('cfSes'), grades: all('cfCls'), self: !!box.querySelector('.cfSelf:checked'), exec: all('cfEx'),
      sw: v('cfSW'), sd: v('cfSD'), ew: v('cfEW'), ed: v('cfED'), st: v('cfSt'), dis: v('cfDis'), parents: v('cfPar'), icon: v('cfIc'), pcount: v('cfPc'), pnames: v('cfPn') };
  }
  const ocSave = (b64, name) => { const a = document.createElement('a'); a.href = 'data:application/pdf;base64,' + b64; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
  function occasions(D, a) {
    ocLoad();
    if (a) return occasion(D, a);
    const L = OC.occ;
    return nav(['lo', 'الأيام والمناسبات']) + `<div class="card ld-h"><h2>الأيام والمناسبات</h2><p>لكل مناسبة رابط ورمز QR تكتب منه الطالبة رسالة (إلى الوطن، إلى المعلمة…). الرسائل تصلك أنتِ فقط.</p></div>
    ${OC.err ? `<p class="ld-msg err">${esc(OC.err)}</p>` : ''}
    ${!L ? '<p class="ld-empty">جارٍ تحميل المناسبات…</p>' : `<div class="ld-hub">${L.map(o => hubBtn('lo/' + o.id, esc(o.name), `${o.n ? ocN(o.n) : 'لا رسائل'} · ${o.open ? 'مفتوحة للطالبات' : 'مغلقة'}`, o.open ? '#0f6b63' : '#6b7280')).join('')}</div>`}
    <div class="card oc-add"><h3>إضافة مناسبة</h3>
      <label>اسم المناسبة<input id="ocN" maxlength="80" placeholder="مثل: اليوم العالمي للغة العربية"></label>
      <label>نص الدعوة للطالبة <small>(اختياري)</small><input id="ocP" maxlength="300" placeholder="مثل: اكتبي رسالة حب إلى لغتك العربية"></label>
      <label>برنامج المكتبة <small>(اسم البرنامج في البطاقة؛ اختاري من المكتبة أو اكتبي اسمًا جديدًا)</small><input id="ocL" maxlength="120" list="ocLibL"></label>${ocLibList()}
      <div><button class="btn sm" data-oc="add">إضافة</button> <span class="ld-msg" id="ocM"></span></div></div>`;
  }
  function occasion(D, id) {
    const o = (OC.occ || []).find(x => x.id === id);
    if (!o) return nav(['lo', 'الأيام والمناسبات'], [location.hash.slice(1), '…']) + `<p class="ld-empty">${OC.occ ? 'المناسبة غير موجودة.' : 'جارٍ التحميل…'}</p>`;
    ocLoadMsgs(id);
    const u = ocUrl(id), M = OC.msgs[id], f = OC.f;
    const V = (M || []).filter(m => (!f.cls || m.cls === f.cls) && (f.st === 'star' ? m.star : f.st === 'hide' ? m.hide : !m.hide));
    const cls = [...new Set((M || []).map(m => m.cls))].sort();
    const by = {}; (M || []).forEach(m => { if (!m.hide) by[m.cls] = (by[m.cls] || 0) + 1; });
    return nav(['lo', 'الأيام والمناسبات'], ['lo/' + id, o.name]) + `<div class="card ld-h"><h2>${esc(o.name)}</h2><p>${o.open ? 'مفتوحة: تستقبل رسائل الطالبات' : 'مغلقة: لا تستقبل رسائل جديدة'} · ${(n => n ? ocN(n) : 'لا رسائل بعد')(M ? M.length : o.n)}</p></div>
    ${OC.err ? `<p class="ld-msg err">${esc(OC.err)}</p>` : ''}
    <div class="card oc-qr"><div class="qr" data-qr="${esc(u)}"></div><div class="oc-qi">
      <b>رابط الطالبات</b><div class="oc-u" id="ocU" dir="ltr">${esc(u)}</div>
      <textarea id="ocW" hidden>${esc(o.name)} — ${esc(o.prompt || 'اكتبي رسالتك')}:\n${esc(u)}</textarea>
      <div class="oc-bt"><button class="btn sm" data-copy="ocU">نسخ الرابط</button><button class="btn sm ghost" data-wa="ocW">إرسال عبر واتساب</button><a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener">فتح صفحة الطالبة</a>
        <button class="btn sm ghost" data-oc="open" data-id="${esc(id)}">${o.open ? 'إغلاق الاستقبال' : 'فتح الاستقبال'}</button></div>
      <label class="oc-pl">نص الدعوة الذي تراه الطالبة<input id="ocPr" maxlength="300" value="${esc(o.prompt)}"></label>
      <div><button class="btn sm ghost" data-oc="prompt" data-id="${esc(id)}">حفظ النص</button> <span class="ld-msg" id="ocM"></span></div></div></div>
    ${ocCardForm(o, M)}
    ${ocImpactForm(o, M)}
    <h3 class="ld-sec">رسائل الطالبات</h3>
    ${Object.keys(by).length ? `<div class="ld-k" style="margin-top:12px">${Object.keys(by).sort().map(c => `<div class="card"><b>${ar(by[c])}</b><span>${esc(c)}</span></div>`).join('')}</div>` : ''}
    <div class="card oc-f"><select id="ocC"><option value="">كل الفصول</option>${cls.map(c => `<option${c === f.cls ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <select id="ocS">${[['', 'الظاهرة'], ['star', 'المختارة ★'], ['hide', 'المخفية']].map(([v, l]) => `<option value="${v}"${v === f.st ? ' selected' : ''}>${l}</option>`).join('')}</select>
      <button class="btn sm ghost" data-oc="reload" data-id="${esc(id)}">تحديث</button>
      <button class="btn sm" data-oc="print" data-id="${esc(id)}"${V.length ? '' : ' disabled'}>طباعة المعروض (${ar(V.length)})</button></div>
    ${!M ? '<p class="ld-empty">جارٍ تحميل الرسائل…</p>' : !V.length ? `<p class="ld-empty">${M.length ? 'لا رسائل في هذا العرض.' : 'لم تصل رسائل بعد. شاركي الرابط أو الرمز مع الطالبات.'}</p>`
      : `<div class="oc-ms">${V.slice().reverse().map(m => `<div class="card oc-m${m.star ? ' star' : ''}"><div class="oc-mh"><b>${esc(m.nm || 'دون اسم')}</b><span>${esc(m.cls)} · ${ocDay(m.t)}</span></div>
        <p>${esc(m.msg).replace(/\n/g, '<br>')}</p><div class="oc-mb"><button class="btn sm ghost" data-oc="star" data-r="${m.r}" data-id="${esc(id)}">${m.star ? '★ مختارة' : '☆ اختيار'}</button>
        <button class="btn sm ghost" data-oc="hide" data-r="${m.r}" data-id="${esc(id)}">${m.hide ? 'إظهار' : 'إخفاء'}</button></div></div>`).join('')}</div>`}`;
  }
  function ocPrint(id) {
    const o = OC.occ.find(x => x.id === id), f = OC.f, V = (OC.msgs[id] || []).filter(m => (!f.cls || m.cls === f.cls) && (f.st === 'star' ? m.star : f.st === 'hide' ? m.hide : !m.hide));
    const w = window.open('', '_blank'); if (!w) return;
    w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>رسائل الطالبات — ${esc(o.name)}</title>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
      <style>body{font:15px/1.9 "IBM Plex Sans Arabic",Tahoma,sans-serif;color:#222;margin:24px}header{display:flex;align-items:center;gap:14px;border-bottom:3px solid #0f6b63;padding-bottom:10px;margin-bottom:16px}
      header img{height:64px}h1{margin:0;font-size:20px;color:#0f6b63}header small{display:block;color:#555}.m{border:1px solid #cfd8d4;border-radius:10px;padding:10px 14px;margin:0 0 10px;break-inside:avoid}
      .m b{color:#0f6b63}.m span{color:#666;font-size:13px;margin-inline-start:8px}.m p{margin:4px 0 0;white-space:pre-wrap}@media print{body{margin:10mm}}</style></head><body>
      <header><img src="${esc(new URL('moe-logo.png', location.href.split('#')[0]).href)}" alt=""><div><h1>رسائل الطالبات بمناسبة ${esc(o.name)}</h1><small>المتوسطة الحادية والعشرون · النشاط الطلابي · ${ar(V.length)} رسالة${f.cls ? ' · ' + esc(f.cls) : ''}</small></div></header>
      ${V.map(m => `<div class="m"><b>${esc(m.nm || 'طالبة')}</b><span>${esc(m.cls)}</span><p>${esc(m.msg)}</p></div>`).join('')}
      <script>window.onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);
    w.document.close();
  }
  function ocEvents() {
    if (window.__OCev) return; window.__OCev = 1;
    const keep = ev => { const box = ev.target.closest && ev.target.closest('.oc-card'); if (!box || ev.target.type === 'file') return;
      if (box.classList.contains('oc-imp')) { OC.idraft = OC.idraft || {}; OC.idraft[box.dataset.occ] = ocReadImp(box); } else { OC.draft = OC.draft || {}; OC.draft[box.dataset.occ] = ocReadForm(box); } };
    document.addEventListener('input', keep);
    document.addEventListener('toggle', ev => { const t = ev.target; if (t.classList && t.classList.contains('oc-card')) OC[t.classList.contains('oc-imp') ? 'impOpen' : 'cardOpen'] = t.open ? t.dataset.occ : ''; }, true);
    document.addEventListener('change', ev => { keep(ev); if (ev.target.classList.contains('cfCls') && typeof route === 'function') { const y = window.scrollY; route(); window.scrollTo(0, y); } });
    document.addEventListener('change', ev => { if (ev.target.id === 'ocC' || ev.target.id === 'ocS') { OC.f[ev.target.id === 'ocC' ? 'cls' : 'st'] = ev.target.value; if (typeof route === 'function') { const y = window.scrollY; route(); window.scrollTo(0, y); } } });
    document.addEventListener('click', async ev => {
      const b = ev.target.closest('[data-oc]'); if (!b || b.disabled) return;
      const k = b.dataset.oc, id = b.dataset.id, msg = document.getElementById('ocM');
      const say = (t, err) => { if (msg) { msg.textContent = t; msg.className = 'ld-msg' + (err ? ' err' : ''); } };
      if (k === 'print') return ocPrint(id);
      if (k === 'reload') { ocLoadMsgs(id, 1); return; }
      if (k === 'allcls' || k === 'st') { const box = b.closest('.oc-card');
        if (k === 'allcls') { const C = [...box.querySelectorAll('.cfCls')], on = !C.every(x => x.checked); C.forEach(x => { x.checked = on; }); }
        else box.querySelector('#cfSt').value = b.dataset.v;
        OC.draft = OC.draft || {}; OC.draft[box.dataset.occ] = ocReadForm(box); const y = window.scrollY; route(); window.scrollTo(0, y); return; }
      if (k === 'imp' || k === 'impdl' || k === 'impre') {
        const box = b.closest('.oc-card'), m = box.querySelector('#ifM'), tell = (t, err) => { m.textContent = t; m.className = 'ld-msg' + (err ? ' err' : ''); };
        b.disabled = true;
        try {
          const o = OC.occ.find(x => x.id === id);
          if (k === 'impdl') { tell('جارٍ التنزيل…'); const j = await api({ a: 'file', id: o.impFile }); ocSave(j.b64, j.n); tell(''); b.disabled = false; return; }
          if (k === 'imp') { const f = ocReadImp(box);
            if (!f.domain) throw new Error('اختاري المجال'); if (!f.perf) throw new Error('اختاري الأداء العام'); if (!f.impact) throw new Error('اختاري مستوى الأثر');
            if (f.goal === '' || f.ipct === '') throw new Error('اكتبي نسبة تحقق الأهداف والنسبة المئوية للأثر');
            tell('جارٍ الحفظ…'); OC.occ = (await api({ a: 'oimpact', o: id, f })).occ; delete (OC.idraft || {})[id]; }
          else OC.occ = (await api({ a: 'olist' })).occ;
          OC.impOpen = id; if (document.activeElement) document.activeElement.blur(); ocRe();
        } catch (e) { tell(e.message, 1); b.disabled = false; }
        return;
      }
      if (k === 'card' || k === 'dl') {
        const box = b.closest('.oc-card'), m = box.querySelector('#cfM'), tell = (t, err) => { m.textContent = t; m.className = 'ld-msg' + (err ? ' err' : ''); };
        b.disabled = true;
        try {
          const o = OC.occ.find(x => x.id === id);
          if (k === 'dl') { tell('جارٍ التنزيل…'); const j = await api({ a: 'file', id: o.card }); ocSave(j.b64, j.n); tell(''); b.disabled = false; return; }
          const f = ocReadForm(box), img = box.querySelector('#cfImg').files[0];
          if (!f.lib) throw new Error('اكتبي اسم البرنامج');
          if (!f.grades.length) throw new Error('اختاري الصفوف المشاركة');
          if (!f.sw || !f.sd || !f.ew || !f.ed) throw new Error('اختاري أسبوع ويوم البداية والنهاية');
          if (img) { tell('جارٍ رفع الصورة…'); await api({ a: 'oset', id, lib: f.lib }); const im = typeof shrinkImage === 'function' ? await shrinkImage(img) : img;
            const b64 = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(im); });
            await api({ a: 'oup', o: id, b64, mime: im.type, name: img.name, uid: id + '-' + img.size + '-' + img.lastModified }); }
          tell('جارٍ إنشاء البطاقة… (قد يستغرق دقيقة)');
          const r = await fetch(window.__LD.api, { method: 'POST', signal: AbortSignal.timeout ? AbortSignal.timeout(150000) : undefined, headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ code: code(), a: 'ocard', o: id, f }) });
          const j = JSON.parse(await r.text()); if (!j.ok) throw new Error(j.error);
          ocSave(j.b64, j.file.n); delete (OC.draft || {})[id];
          OC.occ = (await api({ a: 'olist' })).occ; OC.cardOpen = id; if (document.activeElement) document.activeElement.blur(); ocRe();
          const m2 = document.querySelector('.oc-card #cfM'); if (m2) { m2.textContent = 'أُنشئت البطاقة ونُزّلت، وحُفظت في الأرشيف («1. التقارير/تقارير الأيام والمناسبات» و«التقارير جاهزة للطباعة»)' + (j.photo ? '' : ' — لا توجد صورة في مجلد المناسبة بعد'); m2.className = 'ld-msg'; }
        } catch (e) { tell(e.name === 'TimeoutError' ? 'تأخر الخادم؛ اضغطي «تنزيل آخر بطاقة» بعد دقيقة' : e.message, 1); b.disabled = false; }
        return;
      }
      b.disabled = true;
      try {
        if (k === 'add') { const name = document.getElementById('ocN').value.trim(); if (!name) throw new Error('اكتبي اسم المناسبة');
          say('جارٍ الإضافة…'); OC.occ = (await api({ a: 'oset', name, prompt: document.getElementById('ocP').value.trim(), lib: document.getElementById('ocL').value.trim() })).occ; }
        if (k === 'open') { const o = OC.occ.find(x => x.id === id); OC.occ = (await api({ a: 'oset', id, open: !o.open })).occ; }
        if (k === 'prompt') { say('جارٍ الحفظ…'); OC.occ = (await api({ a: 'oset', id, prompt: document.getElementById('ocPr').value.trim() })).occ; }
        if (k === 'star' || k === 'hide') { const m = OC.msgs[id].find(x => x.r === +b.dataset.r); const v = !m[k]; await api({ a: 'omark', r: m.r, [k]: v }); m[k] = v; }
        if (document.activeElement) document.activeElement.blur();
        ocRe(); if (k === 'prompt') say('حُفظ');
      } catch (e) { say(e.message, 1); b.disabled = false; }
    });
  }
  // ── «بطاقات تنفيذ الأنشطة الصفية» (2026-11-12): من Supabase عبر tools/leader.js (D.cards) ──
  // ما لم تعبئه المعلمة يُعبّأ تلقائيًا: المجال «بنك الإثراءات» وأولياء الأمور ٥ (form.auto) ويظهر بشارة «تلقائي»
  const CD_DOMS = ['بنك الإثراءات', 'التطوير الذاتي', 'قيمنا الغالية', 'نادي القراءة'];
  function cdOf(c) {
    const x = c.ex || {}, f = x.form || {}, auto = [].concat(f.auto || []);
    if (!c.ex) return { none: true, dm: [], par: 0, auto: [], st: ['لم تصدر', 'wait'], dis: null, pc: 0, pn: '' };   // لا بطاقة بعد: لا تعبئة
    let dm = [].concat(f.domains || f.icons || []).filter(Boolean); if (!dm.length) { dm = ['بنك الإثراءات']; if (!auto.includes('domains')) auto.push('domains'); }
    let par = +f.parents || 0; if (!(par > 0)) { par = 5; if (!auto.includes('parents')) auto.push('parents'); }
    const st = x.status === 'issued' ? (x.legacy && !x.pdf ? ['منجز سابقًا', 'ok'] : ['صدرت', 'ok']) : x.status === 'requested' ? ['جارٍ الإصدار', 'run'] : x.status === 'failed' ? ['تعذّر الإصدار', 'bad'] : ['لم تصدر', 'wait'];
    return { dm, par, auto, st, dis: f.disability ?? f.dis, pc: +(f.partners_count ?? f.pcount) || 0, pn: f.partners_names ?? f.pnames ?? '', pdf: x.pdf, old: !x.pdf && x.drive ? 'https://drive.google.com/file/d/' + x.drive + '/view' : '', imp: x.impact };
  }
  function cardsPage(D, a) {
    const C = D.cards || [], cls = [...new Set(C.map(c => c.cls))], sel = a ? decodeURIComponent(a) : '', R = C.filter(c => !sel || c.cls === sel).map(c => ({ c, v: cdOf(c) }));
    const n = k => R.filter(r => r.v.st[1] === k).length, au = R.filter(r => r.v.auto.length).length, par = R.reduce((s, r) => s + r.v.par, 0);
    const domN = CD_DOMS.map(d => [d, R.filter(r => r.v.dm.includes(d)).length]);
    const badge = on => on ? ' <span class="cd-auto" title="لم تعبئه المعلمة فعُبّئ تلقائيًا">تلقائي</span>' : '';
    const row = ({ c, v }) => `<tr><td><b>${esc(c.prog)}</b><small>${esc(c.dom || '')}</small></td><td>${esc(c.cls.replace(/\d+$/, ar))}<small>${esc(c.teachers || '')}</small></td>
      <td>${v.none ? '<span class="ld-empty" style="margin:0">لم تُعبّأ بعد</span>' : ''}${v.dm.map(d => `<span class="cd-chip">${esc(d)}</span>`).join(' ')}${badge(v.auto.includes('domains'))}</td>
      <td class="cd-n">${v.none ? '—' : ar(v.par) + badge(v.auto.includes('parents'))}</td><td class="cd-n">${v.dis == null || v.dis === '' ? '—' : ar(v.dis)}</td>
      <td class="cd-n">${v.pc ? ar(v.pc) + (v.pn ? `<small>${esc(v.pn)}</small>` : '') : '—'}</td>
      <td><span class="cd-st cd-${v.st[1]}">${v.st[0]}</span></td>
      <td>${v.pdf ? `<a class="btn sm" href="${esc(v.pdf)}" target="_blank" rel="noopener">البطاقة PDF</a>` : v.old ? `<a class="btn sm ghost" href="${esc(v.old)}" target="_blank" rel="noopener">التقرير السابق</a>` : ''}${v.imp ? ` <a class="btn sm ghost" href="${esc(v.imp)}" target="_blank" rel="noopener">قياس الأثر</a>` : ''}</td></tr>`;
    return nav(['lcd', 'بطاقات تنفيذ الأنشطة الصفية']) + `<div class="card ld-h"><h2>بطاقات تنفيذ الأنشطة الصفية (${ar(R.length)})</h2><p>بيانات «بطاقة تنفيذ برنامج نشاط طلابي» لكل فصل. ما لم تعبئه المعلمة عُبّئ تلقائيًا: المجال «بنك الإثراءات» وأولياء الأمور ٥، ويظهر بجانبه «تلقائي».</p></div>
    <div class="ld-k">${[[n('ok'), 'صدرت بطاقته'], [n('run'), 'جارٍ إصدارها'], [n('wait') + n('bad'), 'لم تصدر بعد'], [par, 'من أولياء الأمور المشاركين'], [au, 'فيها تعبئة تلقائية']].map(([k, l]) => `<div class="card"><b>${ar(k)}</b><span>${l}</span></div>`).join('')}</div>
    <div class="cd-doms">${domN.map(([d, k]) => `<span class="cd-chip">${esc(d)} <b>${ar(k)}</b></span>`).join('')}</div>
    <div class="cd-f"><label>الفصل <select id="cdC"><option value="">كل الفصول</option>${cls.map(x => `<option${x === sel ? ' selected' : ''} value="${esc(x)}">${esc(x.replace(/\d+$/, ar))}</option>`).join('')}</select></label></div>
    ${R.length ? `<div class="card ld-tw"><table class="ld-t cd-t"><thead><tr><th>البرنامج</th><th>الفصل والمعلمات</th><th>المجالات</th><th>أولياء الأمور</th><th>ذوات الإعاقة</th><th>الشراكات</th><th>الحالة</th><th>التقرير</th></tr></thead><tbody>${R.map(row).join('')}</tbody></table></div>` : '<p class="ld-empty">لا بطاقات.</p>'}`;
  }
  document.addEventListener('change', ev => { if (ev.target.id === 'cdC') location.hash = 'lcd' + (ev.target.value ? '/' + encodeURIComponent(ev.target.value) : ''); });
  // ───── «تقرير الأنشطة الصفية» (2026-11-18 طلبها): جدول كل البرامج الصفية الجارية والمنتهية بتواريخها + طباعة ─────
  const ctWords = s => String(s || '').replace(/برنامج/g, ' ').split(/[^ء-ي]+/).filter(w => w.length > 2).map(w => w.slice(0, 4));
  const ctPdf = (D, r) => { const V = (D.v2 || []).filter(v => v.t === 'class' && v.cls === r.cls && (v.pdf || v.drive)); if (!V.length) return null;
    const A = ctWords(r.n); return V.find(v => v.n === r.n) || V.find(v => { const B = new Set(ctWords(v.n)), k = A.filter(w => B.has(w)).length; return k >= 2 || (k && k === A.length); }) || null; };
  const ctDt = x => x ? `${esc(x.d)} ${hd(x.h)}` : '—';
  const ctS = r => stateOf({ from: ctTue(r.from), to: ctTue(r.to) });   // الحالة بتواريخ الثلاثاء
  // اتفاقها 2026-11-09: البرنامج الصفي يبدأ يوم الثلاثاء وينتهي يوم الثلاثاء (رقم الأسبوع نفسه في السجل، واليوم يُحوَّل إلى ثلاثاء ذلك الأسبوع)
  const ctTue = x => { if (!x || !x.g) return x; const [y, m, d] = String(x.g).split(/[\/-]/).map(Number), t = new Date(Date.UTC(y, m - 1, d)); t.setUTCDate(t.getUTCDate() - t.getUTCDay() + 2);
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).formatToParts(t), p = k => String(parseInt((f.find(z => z.type === k) || {}).value, 10)).padStart(2, '0');
    return Object.assign({}, x, { d: 'الثلاثاء', h: `${p('year')}/${p('month')}/${p('day')}`, g: `${t.getUTCFullYear()}/${String(t.getUTCMonth() + 1).padStart(2, '0')}/${String(t.getUTCDate()).padStart(2, '0')}` }); };
  const ctWho = r => r.T.map(t => t.name).sort((x, y) => x.localeCompare(y, 'ar')).join(' و ');   // 2026-11-18: الترتيب بأسماء المعلمات (الثنائي مرة واحدة)
  const ctRows = (D, f) => D.recs.filter(r => (ctS(r) === 'run' || ctS(r) === 'done') && (!f || ctS(r) === f))
    .sort((a, b) => ctWho(a).localeCompare(ctWho(b), 'ar') || (ctS(a) === ctS(b) ? 0 : ctS(a) === 'run' ? -1 : 1) || String(a.from && a.from.g || '').localeCompare(String(b.from && b.from.g || '')) || v2G(a.cls) - v2G(b.cls) || a.n.localeCompare(b.n, 'ar'));
  function ctRep(D, f) {
    f = f === 'run' || f === 'done' ? f : ''; const R = ctRows(D, f), A = ctRows(D, ''), pdfN = R.filter(r => ctPdf(D, r)).length;
    return nav(['lct', 'تقرير الأنشطة الصفية']) + `<div class="card ld-h"><h2>تقرير الأنشطة الصفية الجارية والمنتهية</h2><p>كل برنامج مرة واحدة لكل فصل · من تاريخ البداية إلى تاريخ النهاية حسب سجل خطة النشاط · ${hijri(new Date().toISOString())}</p></div>
    <div class="ld-k">${[[A.length, 'برنامجًا جاريًا أو منتهيًا'], [A.filter(r => ctS(r) === 'run').length, 'جارٍ الآن'], [A.filter(r => ctS(r) === 'done').length, 'انتهى'], [pdfN, 'تقريرًا صادرًا في المعروض']].map(([n, l]) => `<div class="card"><b>${ar(n)}</b><span>${l}</span></div>`).join('')}</div>
    <div class="cd-f"><label>الحالة <select id="ctF"><option value="">الجارية والمنتهية</option><option value="run"${f === 'run' ? ' selected' : ''}>جارٍ الآن</option><option value="done"${f === 'done' ? ' selected' : ''}>انتهى</option></select></label>
      <button class="btn sm" data-act="ctprint"${R.length ? '' : ' disabled'}>طباعة التقرير (${ar(R.length)})</button>
      ${D.call && D.call.url ? `<a class="btn sm" style="background:#5b4bd6;border-color:#5b4bd6;color:#fff" href="${esc(D.call.url)}" target="_blank" rel="noopener">بطاقات التنفيذ — ملف واحد PDF (${ar(D.call.n)})</a>` : ''}</div>
    ${R.length ? `<div class="card ld-tw"><table class="ld-t"><thead><tr><th>م</th><th>البرنامج</th><th>الفصل والمعلمات</th><th>من</th><th>إلى</th><th>الحصص</th><th>الحالة</th><th>الشواهد</th><th>التقرير</th></tr></thead><tbody>${R.map((r, i) => { const v = ctPdf(D, r), n = recFiles(r).length; return `<tr>
      <td>${ar(i + 1)}</td><td class="ld-p" style="--c:${DOM[r.dom] || 'var(--line)'}"><button class="ld-pg" data-go="lb/${r.i}">${esc(r.n)}</button><span class="ld-d">${esc(r.dom)}</span></td>
      <td>${esc(r.cls.replace(/\d+$/, ar))}<span class="ld-d">${r.T.map(t => esc(t.name)).join(' و ')}</span></td>
      <td class="ld-w">${when(ctTue(r.from))}</td><td class="ld-w">${when(ctTue(r.to))}</td><td>${ar(r.need || 0)}</td>
      <td><span class="chip s-${ST[ctS(r)][1]}">${ST[ctS(r)][0]}</span></td><td>${upChip(n)}</td>
      <td>${v && v.pdf ? `<a class="btn sm" href="${esc(v.pdf)}" target="_blank" rel="noopener">PDF</a>` : v && v.drive ? `<a class="btn sm ghost" href="https://drive.google.com/file/d/${esc(v.drive)}/view" target="_blank" rel="noopener">السابق</a>` : '<span class="chip s-na">لم يصدر</span>'}${v && v.imp ? ` <a class="btn sm ghost" href="${esc(v.imp)}" target="_blank" rel="noopener">الأثر</a>` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : '<p class="ld-empty">لا برامج في هذا العرض.</p>'}`;
  }
  function ctPrint(f) {
    const D = D_(), R = ctRows(D, f), w = window.open('', '_blank'); if (!w) return;
    w.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>تقرير الأنشطة الصفية</title>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
      <style>body{font:12.5px/1.45 "IBM Plex Sans Arabic",Tahoma,sans-serif;color:#222;margin:20px}header{display:flex;align-items:center;gap:14px;border-bottom:3px solid #0f6b63;padding-bottom:10px;margin-bottom:14px}
      header img{height:60px}h1{margin:0;font-size:19px;color:#0f6b63}header small{display:block;color:#555}table{width:100%;border-collapse:collapse}th,td{border:1px solid #b9c7c2;padding:3px 6px;text-align:right;vertical-align:top}
      th{background:#e6f0ed;color:#0f6b63}tr{break-inside:avoid}td small{display:block;color:#666;font-size:11.5px}tbody.k{break-inside:avoid;page-break-inside:avoid}thead{display:table-header-group}tr.sg td{border:0;padding-top:20px}tr.g td{background:#f3f7f5;color:#0f6b63;font-weight:700;font-size:14px;border-top:2px solid #0f6b63}.run{color:#9a6a00;font-weight:700}.done{color:#0f6b63;font-weight:700}
      @page{size:A4 landscape;margin:10mm}@media print{body{margin:0}}</style></head><body>
      <header><img src="${esc(new URL('moe-logo.png', location.href.split('#')[0]).href)}" alt=""><div><h1>تقرير الأنشطة الصفية ${f === 'run' ? 'الجارية' : f === 'done' ? 'المنتهية' : 'الجارية والمنتهية'}</h1><small>المتوسطة الحادية والعشرون · النشاط الطلابي · الفصل الدراسي الأول ١٤٤٨هـ · ${ar(R.length)} برنامجًا · ${hijri(new Date().toISOString())}</small></div></header>
      <table><thead><tr><th>م</th><th>البرنامج</th><th>المجال</th><th>الفصل</th><th>المعلمات</th><th>من</th><th>إلى</th><th>الحصص</th><th>الحالة</th><th>الشواهد</th><th>التقرير</th></tr></thead>
      ${R.map((r, i) => `${!i || ctWho(R[i - 1]) !== ctWho(r) ? `${i ? "</tbody>" : ""}<tbody class="k"><tr class="g"><td colspan="11">${r.T.slice().sort((x, y) => x.name.localeCompare(y.name, 'ar')).map(t => 'أ. ' + esc(t.name)).join(' و ')}</td></tr>` : ''}<tr><td>${ar(i + 1)}</td><td>${esc(r.n)}</td><td>${esc(r.dom)}</td><td>${esc(r.cls.replace(/\d+$/, ar))}</td><td>${r.T.map(t => esc(t.name)).join('<br>')}</td><td>${ctDt(ctTue(r.from))}</td><td>${ctDt(ctTue(r.to))}</td><td>${ar(r.need || 0)}</td>
        <td class="${ctS(r)}">${ST[ctS(r)][0]}</td><td>${ar(recFiles(r).length)}</td><td>${ctPdf(D, r) ? 'صدر' : 'لم يصدر'}</td></tr>`).join('')}<tr class="sg"><td colspan="11">رائد النشاط: منى العمري</td></tr></tbody></table>
      <script>window.onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);
    w.document.close();
  }
  document.addEventListener('change', ev => { if (ev.target.id === 'ctF') location.hash = 'lct' + (ev.target.value ? '/' + ev.target.value : ''); });
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-act="ctprint"]'); if (b) { const s = document.getElementById('ctF'); ctPrint(s ? s.value : ''); } });

  // ───── «كل التقارير الصادرة» (2026-11-15): كل تقارير النظام الجديد (صفية + لاصفية + مناسبات) من D.v2 (tools/leader.js) ─────
  const V2T = { class: 'الأنشطة الصفية', nonclass: 'الأنشطة اللاصفية', occasion: 'الأيام والمناسبات' };
  const v2St = r => r.pdf ? ['صدر', 'ok'] : r.st === 'requested' ? ['جارٍ الإصدار', 'run'] : r.drive ? ['تقرير سابق', 'ok'] : r.st === 'failed' ? ['تعذّر الإصدار', 'bad'] : ['لم يصدر', 'wait'];
  function v2Page(D, a) {
    const [ft = '', fc = ''] = String(a || '').split('|').map(decodeURIComponent), A = D.v2 || [];
    const R = A.filter(r => (!ft || r.t === ft) && (!fc || r.cls === fc)), cls = [...new Set(A.map(r => r.cls).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'ar'));
    const n = k => R.filter(r => v2St(r)[1] === k).length;
    const row = r => { const s = v2St(r);
      return `<tr><td><b>${esc(r.t === 'nonclass' ? String(r.n || '').replace(/\d+/g, ar) : r.n || '')}</b><small>${esc(V2T[r.t] || '')}</small></td><td>${esc((r.cls || 'كل الفصول').replace(/\d+$/, ar))}<small>${esc(r.teachers || '')}</small></td>
      <td class="cd-n">${ar(r.ph || 0)}</td><td><span class="cd-st cd-${s[1]}">${s[0]}</span>${r.at && r.pdf ? `<small>${new Date(r.at + 'T00:00:00Z').toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' })}</small>` : ''}</td>
      <td>${r.pdf ? `<a class="btn sm" href="${esc(r.pdf)}" target="_blank" rel="noopener">التقرير PDF</a>` : r.drive ? `<a class="btn sm ghost" href="https://drive.google.com/file/d/${esc(r.drive)}/view" target="_blank" rel="noopener">التقرير السابق</a>` : ''}${r.imp ? ` <a class="btn sm ghost" href="${esc(r.imp)}" target="_blank" rel="noopener">قياس الأثر</a>` : ''}</td></tr>`; };
    const sec = t => { const X = v2Sort(R.filter(r => r.t === t)); return X.length ? `<h3 class="ld-sec">${V2T[t]} (${ar(X.length)})</h3><div class="card ld-tw"><table class="ld-t cd-t"><thead><tr><th>البرنامج / الأسبوع / المناسبة</th><th>الفصل والمعلمات</th><th>الصور</th><th>الحالة</th><th>التقرير</th></tr></thead><tbody>${X.map(row).join('')}</tbody></table></div>` : ''; };
    const O = ft || fc ? [] : D.old || [];   // تقارير الأرشيف السابق التي ليس لها مقابل في القائمة (tools/leader.js يزيل المكرر)
    return nav(['lr', 'ملف إنجاز النشاط الطلابي']) + bookCard(D) + `<div class="card ld-h"><h2>ملف إنجاز النشاط الطلابي (${ar(R.length + O.length)})</h2><p>كل تقارير النشاط في مكان واحد بلا تكرار: الأنشطة الصفية واللاصفية والأيام والمناسبات — تقرير واحد لكل نشاط (أحدث إصدار بالنموذج المعتمد ١٤٤٨هـ). يتحدث تلقائيًا مع كل تحديث للمنصة.</p></div>
    <div class="ld-k">${[[n('ok') + O.length, 'تقريرًا صادرًا'], [n('run'), 'جارٍ إصدارها'], [n('wait') + n('bad'), 'لم يصدر بعد'], [R.reduce((s, r) => s + (r.ph || 0), 0), 'صورة شاهد']].map(([k, l]) => `<div class="card"><b>${ar(k)}</b><span>${l}</span></div>`).join('')}</div>
    <div class="cd-f"><label>النوع <select id="v2T"><option value="">الكل</option>${Object.entries(V2T).map(([k, l]) => `<option${k === ft ? ' selected' : ''} value="${k}">${l}</option>`).join('')}</select></label>
      <label>الفصل <select id="v2C"><option value="">كل الفصول</option>${cls.map(x => `<option${x === fc ? ' selected' : ''} value="${esc(x)}">${esc(x.replace(/\d+$/, ar))}</option>`).join('')}</select></label></div>
    ${R.length || O.length ? ['class', 'nonclass', 'occasion'].map(sec).join('') : '<p class="ld-empty">لا تقارير.</p>'}
    ${O.length ? `<h3 class="ld-sec">تقارير أخرى من الأرشيف السابق (${ar(O.length)})</h3>${fileList(O)}` : ''}`;
  }
  // ترتيب العرض والملف المجمّع: اللاصفية بالأسبوع ثم الفصل؛ غيرها بالصف (أول ← ثاني ← ثالث) ثم الفصل ثم الأسبوع ثم الاسم
  const v2G = c => { const i = ['أول', 'ثاني', 'ثالث'].findIndex(g => String(c || '').startsWith(g)); return (i < 0 ? 9 : i) * 100 + +((String(c || '').match(/\d+$/) || [0])[0]); };
  const v2Sort = A => A.slice().sort((x, y) => (x.t === 'nonclass' && y.t === 'nonclass' ? (x.wk || 0) - (y.wk || 0) || v2G(x.cls) - v2G(y.cls) : v2G(x.cls) - v2G(y.cls) || (x.wk || 0) - (y.wk || 0)) || String(x.n || '').localeCompare(String(y.n || ''), 'ar'));
  document.addEventListener('change', ev => { if (ev.target.id === 'v2T' || ev.target.id === 'v2C') { const t = document.getElementById('v2T'), c = document.getElementById('v2C');
    location.hash = 'lr/' + encodeURIComponent(t ? t.value : '') + '|' + encodeURIComponent(c ? c.value : ''); } });
  // معلمة مطّلعة (سلمى القرني): D = { nplan, radio, nrecs } من ملفها، call = طلب برمزها (nallv / nthumbv)
  function nrView(D, a, call) { style(); NR.call = call; return nrPage(D, a); }
  /* «ملف الإنجاز المجمّع» (نموذج ج، 2026-11-12): كتاب PDF واحد = غلاف + فهرس + فاصل لكل قسم + ملفا «تحميل الكل» (D.ar).
     يُبنى في المتصفح (pdf-lib من cdnjs، يُحمَّل عند الضغط فقط)؛ الغلاف والفهرس يُرسمان على لوحة بخط المنصة فيظهر العربي صحيحًا. */
  /* 2026-11-15 (طلبها: الملف يضم كافة التقارير بلا تكرار): الكتاب يُبنى الآن من تقارير D.v2 نفسها (تقرير واحد لكل نشاط، رابط PDF موقّع من Supabase يسمح بالجلب)
     بدل ملفي «تحميل الكل» القديمين (D.ar) اللذين فيهما تقرير لكل معلمة. قياس الأثر يتبع تقريره. */
  const BK = [['class', 'الأنشطة الصفية', 'الصف ← الفصل ← البرنامج'], ['nonclass', 'الأنشطة اللاصفية', 'الأسبوع ← الفصل'], ['occasion', 'الأيام والمناسبات', 'الصف ← الفصل ← المناسبة']];
  const bookParts = D => BK.map(([k, t, how]) => ({ k, t, how, rows: v2Sort((D.v2 || []).filter(r => r.t === k && r.pdf)) })).filter(p => p.rows.length).map(p => (p.n = p.rows.length, p));
  function bookCard(D) {
    const P = bookParts(D); if (!P.length) return '';
    const tot = P.reduce((a, x) => a + x.n, 0), old = (D.old || []).length;
    return `<div class="card" style="padding:16px;margin-bottom:14px"><div class="ld-book"><div class="ld-cover"><img src="moe-logo.png" alt="" style="width:90px;max-width:100%"><b>ملف إنجاز النشاط الطلابي</b><span>الفصل الدراسي الأول ١٤٤٨هـ</span><span>المتوسطة الحادية والعشرون</span></div>
      <div style="display:grid;gap:10px;min-width:0"><h3 style="margin:0">الملف المجمّع (PDF واحد)</h3><p class="ld-empty" style="margin:0">كتاب PDF واحد بغلاف وفهرس يضم كل التقارير الصادرة بلا تكرار · ${ar(tot)} تقريرًا · يتحدث تلقائيًا مع كل تحديث للتقارير.</p>
        <ol class="ld-toc"><li>الغلاف <i></i> ١</li><li>الفهرس <i></i> ٢</li>${P.map((x, i) => `<li>${ar(i + 1)}. ${x.t} <i></i> ${ar(x.n)} تقريرًا</li>`).join('')}</ol>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="btn" data-book="1">تنزيل ملف الإنجاز (PDF)</button><span class="ld-msg" id="bkMsg"></span></div>
        ${old ? `<p class="ld-empty" style="margin:0">${ar(old)} من تقارير الأرشيف السابق تُفتح من آخر هذه الصفحة، وليست داخل الملف المجمّع.</p>` : ''}</div></div></div>`;
  }
  async function arBytes(A, k) {
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(A.key.match(/../g).map(h => parseInt(h, 16))), 'AES-GCM', false, ['decrypt']);
    const r = await fetch(A[k].bin + '?t=' + Date.now(), { cache: 'no-cache' }); if (!r.ok) throw new Error('net');
    const u = new Uint8Array(await r.arrayBuffer()); return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12) }, key, u.subarray(12)));
  }
  const loadJs = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  async function bkPage(draw) {   // صفحة A4 مرسومة ← JPEG
    const c = document.createElement('canvas'); c.width = 1240; c.height = 1754; const x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#2a2540';
    const F = getComputedStyle(document.body).fontFamily || 'Tahoma'; x.font1 = (w, s) => { x.font = w + ' ' + s + 'px ' + F; };
    await draw(x, c); return new Promise(o => c.toBlob(b => b.arrayBuffer().then(o), 'image/jpeg', 0.92));
  }
  document.addEventListener('click', async ev => {
    const b = ev.target.closest('[data-book]'); if (!b) return;
    const D = D_(), P = bookParts(D), msg = document.getElementById('bkMsg'), say = (t, e) => { if (msg) { msg.textContent = t; msg.className = 'ld-msg' + (e ? ' err' : ''); } };
    b.disabled = true;
    try {
      say('جارٍ تجهيز الأداة…'); if (!window.PDFLib) await loadJs('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');
      await document.fonts.ready;
      // ١) جلب كل التقارير أولًا (٦ معًا) ليُعرف عدد الصفحات قبل رسم الفهرس؛ قياس الأثر بعد تقريره مباشرة
      const tot = P.reduce((a, p) => a + p.n, 0); let got = 0, miss = 0;
      const one = async u => { const r = await fetch(u); if (!r.ok) throw new Error('net'); return PDFLib.PDFDocument.load(await r.arrayBuffer(), { ignoreEncryption: true }); };
      for (const p of P) { p.docs = new Array(p.n);
        for (let i = 0; i < p.n; i += 6) await Promise.all(p.rows.slice(i, i + 6).map(async (r, j) => { const L = [];
          try { L.push(await one(r.pdf)); if (r.imp) try { L.push(await one(r.imp)); } catch { } } catch { miss++; }
          p.docs[i + j] = L; say(`جارٍ تنزيل التقارير… ${ar(++got)} من ${ar(tot)}`); }));
        p.pages = p.docs.reduce((a, L) => a + L.reduce((s, d) => s + d.getPageCount(), 0), 0); }
      if (miss === tot) throw new Error('net');
      let at = 3; P.forEach(p => { p.div = at; at += 1 + p.pages; });
      say('جارٍ بناء الملف…');
      const logo = await new Promise(o => { const i = new Image(); i.onload = () => o(i); i.onerror = () => o(null); i.src = 'moe-logo.png'; });
      const purple = '#6c5ce7', W = 1240;
      const pages = [await bkPage(x => { x.fillStyle = purple; x.fillRect(0, 0, W, 26); x.fillRect(0, 1728, W, 26);
        if (logo) { const h = 220, w = logo.width * h / logo.height; x.drawImage(logo, (W - w) / 2, 260, w, h); }
        x.fillStyle = purple; x.font1(800, 86); x.fillText('ملف إنجاز النشاط الطلابي', W / 2, 700);
        x.fillStyle = '#2a2540'; x.font1(600, 48); x.fillText('الفصل الدراسي الأول ١٤٤٨هـ', W / 2, 800);
        x.font1(500, 42); x.fillText('المتوسطة الحادية والعشرون', W / 2, 880);
        x.font1(500, 38); x.fillText('رائد النشاط: منى العمري', W / 2, 1400);
        x.fillStyle = '#6f6b88'; x.font1(400, 30); x.fillText('أُعدّ من منصة المدرسة · ' + hijri(new Date().toISOString()), W / 2, 1600); }),
        await bkPage(x => { x.fillStyle = purple; x.font1(800, 70); x.fillText('الفهرس', W / 2, 240);
          const L = [['الغلاف', 1], ['الفهرس', 2]].concat(P.map((p, i) => [ar(i + 1) + '. ' + p.t + ' (' + ar(p.n) + ' تقريرًا)', p.div]));
          L.forEach(([t, n], i) => { const y = 400 + i * 110; x.fillStyle = '#2a2540'; x.font1(600, 42); x.textAlign = 'right'; x.fillText(t, W - 150, y);
            x.textAlign = 'left'; x.fillText(ar(n), 150, y); x.strokeStyle = '#d9d5ea'; x.setLineDash([4, 10]); x.lineWidth = 3; x.beginPath(); x.moveTo(230, y - 12); x.lineTo(W - 150 - x.measureText(t).width - 30, y - 12); x.stroke(); });
          x.textAlign = 'center'; x.fillStyle = '#6f6b88'; x.font1(400, 30);
          P.forEach((p, i) => x.fillText(p.t + ': مرتبة ' + p.how, W / 2, 400 + (L.length + 1 + i) * 70)); })];
      const doc = await PDFLib.PDFDocument.create(), A4 = [595.28, 841.89];
      const addImg = async bytes => { const im = await doc.embedJpg(bytes), pg = doc.addPage(A4); pg.drawImage(im, { x: 0, y: 0, width: A4[0], height: A4[1] }); };
      for (const p of pages) await addImg(p);
      for (const [i, p] of P.entries()) {
        await addImg(await bkPage(x => { x.fillStyle = purple; x.fillRect(0, 0, W, 1754); x.fillStyle = '#fff'; x.font1(800, 96); x.fillText(ar(i + 1) + '. ' + p.t, W / 2, 820); x.font1(500, 40); x.fillText(ar(p.n) + ' تقريرًا · مرتبة ' + p.how, W / 2, 920); }));
        for (const L of p.docs) for (const src of L || []) (await doc.copyPages(src, src.getPageIndices())).forEach(pg => doc.addPage(pg));
      }
      say('جارٍ حفظ الملف…');
      const url = URL.createObjectURL(new Blob([await doc.save()], { type: 'application/pdf' })), a = document.createElement('a');
      a.href = url; a.download = 'ملف إنجاز النشاط الطلابي - الفصل الأول 1448هـ.pdf'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 120000);
      say(`تم التنزيل · ${ar(tot - miss)} تقريرًا · ${ar(doc.getPageCount())} صفحة` + (miss ? ` · تعذّر جلب ${ar(miss)}` : ''), miss);
    } catch (e) { console.error(e); say('تعذّر تجهيز الملف، حاولي مرة أخرى', 1); } finally { b.disabled = false; }
  });
  /* «تقويم المناسبات والمسابقات» (نموذج أ، 2026-11-12): شهر هجري؛ المناسبة في يوم بداية تنفيذها من بطاقتها (الأسبوع + اليوم)،
     وإن لم تُعبأ البطاقة ففي يوم إضافتها. المسابقات بلا تواريخ في النظام فتظهر تحت التقويم. */
  const wkStart = w => { let t = T0 + (w - 1) * 7 * 864e5; if (t >= BRK) t += 7 * 864e5; return t; };
  const ocWhen = o => { const f = o.form || {}; if (f.sw && f.sd && DAYN.indexOf(f.sd) >= 0) return { t: wkStart(+f.sw) + DAYN.indexOf(f.sd) * 864e5, sure: 1 };
    const t = Date.parse(String(o.at || '').replace(' ', 'T') + ':00+03:00'); if (isNaN(t)) return null; const d = new Date(t + 3 * 3600e3); return { t: Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()), sure: 0 }; };
  const HF = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const g2h = t => { const P = HF.formatToParts(new Date(t)), g = k => +P.find(x => x.type === k).value; return [g('year'), g('month'), g('day')]; };
  function calPage(D, a) {
    ocLoad();
    const [cy, cm] = g2h(today), [y, m] = /^\d+-\d+$/.test(a || '') ? a.split('-').map(Number) : [cy, cm];
    const days = []; for (let t = Date.UTC(2026, 5, 1); t < Date.UTC(2027, 7, 1); t += 864e5) { const h = g2h(t); if (h[0] === y && h[1] === m) days.push([t, h[2]]); }
    const prev = m === 1 ? [y - 1, 12] : [y, m - 1], next = m === 12 ? [y + 1, 1] : [y, m + 1];
    const O = (OC.occ || []).map(o => ({ o, w: ocWhen(o) })).filter(x => x.w);
    const lead = days.length ? new Date(days[0][0]).getUTCDay() : 0;
    const cells = Array.from({ length: lead }, () => '<div class="off"></div>').concat(days.map(([t, d]) => { const E = O.filter(x => x.w.t === t), wd = new Date(t).getUTCDay();
      return `<div class="${t === today ? 'td' : ''}${wd > 4 ? ' off' : ''}"><span class="dn">${ar(d)} <small>· ${new Date(t).toLocaleDateString('ar-SA-u-ca-gregory', { day: 'numeric', month: 'short', timeZone: 'UTC' })}</small></span>
        ${E.map(x => `<button class="ev" data-go="lo/${esc(x.o.id)}" title="${esc(x.o.name)}${x.w.sure ? '' : ' (يوم الإضافة؛ لم تُعبأ بطاقة التنفيذ)'}">${esc(x.o.name)}${x.w.sure ? '' : ' *'}</button>`).join('')}</div>`; }));
    const C = comps(D);
    return nav(['lcal', 'تقويم المناسبات والمسابقات']) + `<div class="card ld-h" style="border-inline-start-color:#b7791f"><h2>تقويم المناسبات والمسابقات</h2><p>المناسبة تظهر في يوم بداية تنفيذها من بطاقتها؛ اضغطيها لفتح صفحتها (الرسائل، الرمز، البطاقة، قياس الأثر).</p></div>
    ${OC.err ? `<p class="ld-msg err">${esc(OC.err)}</p>` : !OC.occ ? '<p class="ld-empty">جارٍ تحميل المناسبات…</p>' : ''}
    <div class="ld-links" style="align-items:center;justify-content:space-between"><button class="btn sm ghost" data-go="lcal/${prev.join('-')}">→ ${MONTHS[prev[1]]}</button>
      <b style="font-size:18px">${MONTHS[m]} ${ar(y)}هـ</b><button class="btn sm ghost" data-go="lcal/${next.join('-')}">${MONTHS[next[1]]} ←</button></div>
    <div class="ld-cal">${DAYN.map(d => `<div class="hd">${d}</div>`).join('')}${cells.join('')}</div>
    <p class="ld-empty">* يوم إضافة المناسبة، لأن بطاقة تنفيذها لم تُعبأ بعد.</p>
    <div class="ld-links" style="margin-top:10px"><button class="btn sm" data-go="lo">+ إضافة مناسبة</button></div>
    <h3 class="ld-sec">المسابقات (${ar(C.length)}) — بلا تاريخ في النظام</h3>
    <div class="ld-links">${C.map((c, i) => `<button class="btn sm ghost" style="border-color:var(--part);color:var(--part)" data-go="lk/${i}">${esc(c.n)}</button>`).join('')}</div>`;
  }
  window.LEADER = {
    nr: nrView,
    render(D, v, a) { style(); events(); ocEvents(); window.__LD = D; prep(D); const tt = document.getElementById('title'); if (tt) tt.textContent = this.title;
      return v === 'lcal' ? calPage(D, a) : v === 'lo' ? occasions(D, a) : v === 'lk' ? (a === undefined || a === '' ? compsPage(D) : comp(D, +a)) : v === 'lnr' ? nrPage(D, a) : v === 'lt' ? teacher(D, +a) : v === 'ltc' ? teacherClass(D, +a) : v === 'ltn' ? teacherNon(D, +a) : v === 'ld' ? (a === undefined || a === '' ? domainsPage(D) : domain(D, +a)) : v === 'lg' ? (a === undefined || a === '' ? classHub(D) : grade(D, +a)) : v === 'ln' ? nonClass(D) : v === 'lts' ? teachersPage(D) : v === 'lf' ? foldersPage(D) : v === 'lr' ? (D.v2 ? v2Page(D, a) : reportsPage(D)) : v === 'lc' ? klass(D, +a) : v === 'lb' ? (a === undefined || a === '' ? programs(D) : record(D, +a)) : v === 'lm' ? metrics(D) : v === 'lp' ? all(D) : v === 'la' ? alerts(D) : v === 'lcd' ? cardsPage(D, a) : v === 'lall' ? v2Page(D, a) : v === 'lct' ? ctRep(D, a) : home(D); },
    title: 'صفحة رائد النشاط : منى العمري',
  };
})();
