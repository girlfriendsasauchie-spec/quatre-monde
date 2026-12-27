/* ===== Installation en application (PWA) : service worker + bouton « Installer » ===== */
(()=>{
  const root = (document.currentScript && document.currentScript.src) ? new URL('../', document.currentScript.src) : new URL('./', location.href);
  if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
    navigator.serviceWorker.register(new URL('sw.js', root).href, {scope: root.pathname}).catch(()=>{});
  }
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if(standalone || !document.body || !/(^|\/)(index\.html)?$/.test(location.pathname)) return;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  let deferred = null;
  const mk = ()=>{
    if(document.getElementById('pwa-pill')) return;
    const b = document.createElement('button'); b.id='pwa-pill'; b.textContent='📲 Installer l\'application';
    b.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;background:#fff;color:#07070c;border:0;border-radius:99px;padding:11px 18px;font:700 13px system-ui,sans-serif;box-shadow:0 6px 24px #000a';
    b.onclick = async ()=>{
      if(deferred){ deferred.prompt(); try{ await deferred.userChoice; }catch(e){} deferred=null; b.remove(); return; }
      const m = document.createElement('div'); m.style.cssText='position:fixed;inset:0;z-index:10000;background:#000c;display:flex;align-items:flex-end;justify-content:center;padding:14px';
      m.innerHTML = `<div style="background:#14141c;color:#ece8e0;border:1px solid #ffffff30;border-radius:16px;padding:18px;max-width:420px;font:15px/1.5 system-ui,sans-serif"><b style="font-size:17px">Installer sur ton téléphone</b><p style="margin:10px 0 6px">${isIOS ? '1. Appuie sur <b>Partager</b> (le carré avec la flèche) dans Safari.<br>2. Choisis <b>Sur l\'écran d\'accueil</b>.<br>3. Appuie sur <b>Ajouter</b>.' : '1. Ouvre le menu <b>⋮</b> de Chrome.<br>2. Appuie sur <b>Installer l\'application</b> (ou <b>Ajouter à l\'écran d\'accueil</b>).<br>3. Confirme.'}</p><button style="margin-top:8px;width:100%;padding:11px;border-radius:10px;border:0;background:#fff;color:#07070c;font:700 14px system-ui">Compris</button></div>`;
      m.onclick = e=>{ if(e.target===m || e.target.tagName==='BUTTON') m.remove(); };
      document.body.appendChild(m);
    };
    document.body.appendChild(b);
  };
  addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); deferred = e; mk(); });
  if(isIOS) setTimeout(mk, 1200);
  else setTimeout(()=>{ if(!deferred) mk(); }, 3500);
  addEventListener('appinstalled', ()=>{ const b=document.getElementById('pwa-pill'); if(b) b.remove(); });
})();
