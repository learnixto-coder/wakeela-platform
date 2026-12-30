// 2026-12-30: روابط OneDrive تفتح في البرنامج المثبت (اختياري لكل جهاز: افتحي المنصة مرة بـ ?odapp=1، وللإيقاف ?odapp=0)
// ويندوز: wakeela-od:<المسار> يفتح المجلد المتزامن في مستكشف الملفات (يُثبَّت بـ tools/od-app/install.ps1). أندرويد: تطبيق OneDrive وإلا المتصفح.
// + window.folderQr: باركود مجلد من «سجل الإنجاز» (t.pq['F:<المجلد>'] من tools/pf_qr.js)
(() => {
  const HOST = 'https://asrgirls-my.sharepoint.com/', DOCS = '/personal/t540001_asrg_moe_gov_sa/Documents/';
  try { const v = new URLSearchParams(location.search).get('odapp'); if (v === '1') localStorage.setItem('od.app', '1'); else if (v === '0') localStorage.removeItem('od.app'); } catch {}
  const on = () => { try { return localStorage.getItem('od.app') === '1'; } catch { return false; } };
  const appUrl = u => {
    if (/Windows/.test(navigator.userAgent)) {
      const id = new URL(u).searchParams.get('id') || ''; if (!id.startsWith(DOCS)) return '';
      return 'wakeela-od:' + btoa(String.fromCharCode(...new TextEncoder().encode(id.slice(DOCS.length)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    if (/Android/.test(navigator.userAgent)) return 'intent://' + u.slice(8).replace(/#.*/, '') + '#Intent;scheme=https;package=com.microsoft.skydrive;S.browser_fallback_url=' + encodeURIComponent(u) + ';end';
    return '';
  };
  window.odApp = { on, appUrl };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || !a.href.startsWith(HOST) || a.dataset.web !== undefined || !on()) return;
    const u = appUrl(a.href); if (!u) return;
    e.preventDefault(); location.href = u;
  }, true);
  window.folderQr = async (tok, title) => {
    const bd = document.createElement('div');
    bd.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(30,24,60,.55);display:grid;place-items:center;padding:16px';
    bd.innerHTML = '<div role="dialog" aria-modal="true" style="background:#fff;color:#2b2743;border-radius:18px;padding:22px;width:min(340px,100%);text-align:center"><b style="display:block;font-size:18px;margin-bottom:12px"></b><div data-q style="width:210px;margin:0 auto"></div><p style="margin:12px 0;font-size:14px;line-height:1.7">عند المسح تُكتب الأرقام السرية مرة واحدة، ثم تظهر ملفات المجلد.</p><button type="button" class="btn" data-pr>طباعة الباركود</button> <button type="button" class="btn ghost" data-x>إغلاق</button></div>';
    bd.querySelector('b').textContent = title;
    const q = bd.querySelector('[data-q]'); q.dataset.qr = 'https://learnixto-coder.github.io/wakeela-platform/q/#' + tok;
    bd.addEventListener('click', e => {
      if (e.target === bd || e.target.closest('[data-x]')) return bd.remove();
      if (!e.target.closest('[data-pr]')) return;
      const w = window.open('', '_blank'); if (!w) return;
      w.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>باركود</title><style>body{font:700 20pt Tahoma,sans-serif;text-align:center;padding-top:25mm}svg{width:70mm;height:70mm}</style><h1 style="font-size:22pt"></h1>' + q.innerHTML + '</html>');
      w.document.close(); w.document.querySelector('h1').textContent = title; setTimeout(() => w.print(), 300);
    });
    document.body.append(bd); await drawQr(q); const s = q.querySelector('svg'); if (s) s.style.cssText = 'width:100%;height:auto;display:block';
  };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-fqr]'); if (b) folderQr(b.dataset.fqr, b.dataset.fqt); });
})();
