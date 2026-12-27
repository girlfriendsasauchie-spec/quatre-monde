/* ===== PANTHÉON : personnages terminés, statistiques et titres honorifiques ===== */
const Pantheon = (()=>{
  const UNIS = {
    kimetsu:    {name:'Demon Slayer', short:'Kimetsu',     key:'archive-voies',            fit:'haori',      aura:'#E8803A', color:'#E8803A', bg:'k_torii',  place:'la mémoire de l\'Ordre',     dir:'kimetsu'},
    bleach:     {name:'Bleach',       short:'Bleach',      key:'bleach-archive-voies',     fit:'shihakusho', aura:'#7fb8ff', color:'#7fb8ff', bg:'b_seireitei', place:'la mémoire du Gotei',   dir:'bleach'},
    blackclover:{name:'Black Clover', short:'Black Clover',key:'bc-archive-voies',         fit:'robe',       aura:'#9be36a', color:'#9be36a', bg:'c_citadelle', place:'la mémoire du royaume',  dir:'blackclover'},
    bluelock:   {name:'Blue Lock',    short:'Blue Lock',   key:'bluelock-archive-voies',   fit:'jersey',     aura:'#ff7a4a', color:'#ff7a4a', bg:'f_stade',   place:'la mémoire du programme', dir:'bluelock'}
  };
  const STATS = [['combat','Combat','⚔️'],['endurance','Endurance','🛡️'],['technique','Technique','✨'],['esprit','Esprit','🧠'],['lien','Lien','🤝']];

  /* épithètes : stat dominante × camp */
  const EPI = {
    kimetsu:{
      light:{combat:"Lame de l'Aube", endurance:'Rempart des Nuits', technique:'Maître des Souffles', esprit:'Sage de la Glycine', lien:"Cœur de l'Ordre"},
      dark: {combat:'Croc de la Nuit Sans Fin', endurance:'Corps Inépuisable', technique:'Artisan du Sang', esprit:'Murmure Éternel', lien:'Maître de la Meute'}},
    bleach:{
      light:{combat:'Lame du Seireitei', endurance:'Mur du Gotei', technique:'Artisan du Reiatsu', esprit:'Voix du Zanpakutō', lien:'Âme des Treize Divisions'},
      dark: {combat:'Faucheur de Hueco Mundo', endurance:'Vorace Inébranlable', technique:'Griffe du Désert', esprit:'Masque des Abîmes', lien:'Roi de la Meute'}},
    blackclover:{
      light:{combat:'Épée de la Couronne', endurance:'Bouclier du Royaume', technique:'Archimage du Grimoire', esprit:'Esprit des Quatre Éléments', lien:'Étoile des Escadrons'},
      dark: {combat:"Croc de l'Œil Noir", endurance:'Rempart Maudit', technique:"Tisseur d'Ombres", esprit:'Murmure Interdit', lien:'Seigneur des Renégats'}},
    bluelock:{
      light:{combat:'Prédateur du But', endurance:"Poumons d'Acier", technique:'Magicien du Ballon', esprit:'Cerveau du Terrain', lien:"Passeur d'Âmes"},
      dark: {combat:'Prédateur du But', endurance:"Poumons d'Acier", technique:'Magicien du Ballon', esprit:'Cerveau du Terrain', lien:"Passeur d'Âmes"}}
  };
  const GRADE = ['Recrue','Éprouvé(e)','Illustre','Légende'];

  const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fem = e => e.gender==='F';
  const died = e => /mort|blessure/i.test(e.endReason||'');

  /* titre honorifique à partir des stats, du grade atteint, de l'honneur, de la traque et de la fin */
  function title(e){
    const uni = e.uni || 'kimetsu', st = e.stats || {};
    const set = (EPI[uni]||EPI.kimetsu)[e.dark?'dark':'light'];
    let best = 'combat', bv = -1;
    STATS.forEach(([k])=>{ const v = +st[k]||0; if(v>bv){ bv=v; best=k; } });
    const epithet = e.stats ? set[best] : (e.dark?'Âme Perdue':'Âme Fidèle');
    const max = e.rankMax || 11, ratio = Math.max(0, Math.min(1, (e.rank||0)/max));
    const gi = ratio>=0.95 ? 3 : ratio>=0.65 ? 2 : ratio>=0.3 ? 1 : 0;
    let grade = GRADE[gi].replace('(e)', fem(e)?'e':'');
    if(gi===1 && fem(e)) grade = 'Éprouvée';
    let deed = '';
    if((e.honor||0) >= 3) deed = fem(e) ? "l'Intègre" : "l'Intègre";
    else if((e.honor||0) <= -3) deed = fem(e) ? 'au Nom Entaché' : 'au Nom Entaché';
    else if((e.heat||0) >= 3) deed = fem(e) ? 'la Traquée' : 'le Traqué';
    const full = [epithet, deed].filter(Boolean).join(' ');
    return {epithet, deed, grade, full, post: /mort/i.test(e.endReason||''), best};
  }

  /* graine déterministe → portrait stable pour un même personnage */
  function hash(str){ let h=2166136261; for(let i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
  function portraitSpec(e){
    const U = UNIS[e.uni] || UNIS.kimetsu;
    let h = hash((e.name||'')+'|'+(e.family||'')+'|'+(e.id||'')), n = ()=>{ h = Math.imul(h,1664525)+1013904223>>>0; return h/4294967296; };
    const pick = a => a[Math.floor(n()*a.length)];
    const f = fem(e);
    const skins = ['#f6dcc0','#f2cfa8','#e8c8a0','#d8b088','#c68e62','#a97c50'];
    const hairs = ['#1c1c24','#2a1a14','#5a3a1e','#8a5a2a','#b42a2a','#3a5aa0','#6a2aaa','#e4e4ec','#d8b040','#2a6a4a'];
    const eyes  = ['#6a3a2a','#3a6aa0','#2a7a4a','#8a4ad0','#c0502a','#4a4a4a','#2a9a8a'];
    const hs = f ? pick(['long','bob','pony','long']) : pick(['short','spiky','short','spiky','mohawk']);
    const x = [];
    if(n()<.22) x.push('scar'); if(n()<.18) x.push('earring'); if(n()<.14) x.push('glasses'); if(n()<.2) x.push('band');
    if(e.dark){
      if(e.uni==='kimetsu'){ x.push('horns','fangs'); }
      if(e.uni==='bleach'){ x.push('hollowmask'); }
      if(e.uni==='blackclover'){ x.push('slit'); }
    }
    if(n()<.3) x.push(e.uni==='blackclover'?'grimoire':(e.uni==='bluelock'?'ahoge':(e.dark?'cape':'katana')));
    if(n()<.12) x.push('scarf');
    const ex = died(e) ? 'sad' : (n()<.5 ? 'calm' : 'happy');
    return {s:pick(skins), h:pick(hairs), hs, e:pick(eyes), x, ex, o:e.dark?'#2a1020':'#24304a', accent:U.color, fit:U.fit, aura:e.dark?'#a040ff':U.aura, uni:e.uni, num:(hash(e.name||'')%99)+1, img:e.img};
  }

  function read(uni){
    const U = UNIS[uni]; if(!U) return [];
    try{
      const raw = localStorage.getItem('car_'+uni+'_'+U.key);
      const arr = raw ? JSON.parse(raw) : [];
      return arr.map(e=>Object.assign({uni}, e));
    }catch(err){ return []; }
  }
  function readAll(){ return Object.keys(UNIS).flatMap(read); }

  function bars(e){
    const st = e.stats; if(!st) return '';
    const top = Math.max(30, ...STATS.map(([k])=>+st[k]||0));
    return `<div class="pth-bars">`+STATS.map(([k,l,ic])=>{ const v = Math.round(+st[k]||0); return `<div class="pth-bar"><span>${ic} ${l}</span><i><b style="width:${Math.min(100,Math.round(v/top*100))}%"></b></i><em>${v}</em></div>`; }).join('')+`</div>`;
  }

  function card(e){
    const U = UNIS[e.uni] || UNIS.kimetsu, t = title(e), d = died(e);
    const chips = [
      e.rankName ? `<span class="pth-chip">🎖️ ${esc(e.rankName)}</span>` : '',
      e.pathName ? `<span class="pth-chip">${esc(e.pathName)}</span>` : '',
      e.powerName ? `<span class="pth-chip">${esc((e.powerIcon||'')+' '+e.powerName)}</span>` : '',
      e.familyName ? `<span class="pth-chip">${esc(e.familyName)}</span>` : ''
    ].join('');
    const facts = [
      ['Renommée', Math.round(e.fame||0)],
      ['Année', e.year||1],
      e.stats ? ['Honneur', (e.honor||0)>0?'+'+(e.honor||0):(e.honor||0)] : null,
      e.items!=null ? ['Objets', e.items] : null,
      e.dons!=null ? ['Dons', e.dons] : null
    ].filter(Boolean).map(([k,v])=>`<div><b>${v}</b><span>${k}</span></div>`).join('');
    return `<article class="pth-card" style="--pc:${U.color}">
      <div class="pth-top">
        <div class="pth-face">${Art.portrait(portraitSpec(e))}</div>
        <div class="pth-id">
          <div class="pth-uni">${esc(U.name)}</div>
          <h3>${d?'💀':'👑'} ${esc(e.name)}</h3>
          <div class="pth-grade">${esc(t.grade)}${t.post?' · à titre posthume':''}</div>
        </div>
      </div>
      <div class="pth-title">« ${esc(t.full)} »</div>
      <div class="pth-chips">${chips}</div>
      ${bars(e)}
      <div class="pth-facts">${facts}</div>
      <p class="pth-end">${d?esc(e.endReason||'tombé'):'Voie menée à son terme'}</p>
    </article>`;
  }

  const CSS = `
  .pth-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px;align-items:start}
  .pth-card{background:linear-gradient(160deg,color-mix(in srgb,var(--pc) 14%,#0d0d14),#0b0b11 70%);border:1px solid color-mix(in srgb,var(--pc) 45%,#222);border-radius:14px;padding:14px;color:#ece8e0;font-family:system-ui,sans-serif;box-shadow:0 8px 24px #0008}
  .pth-top{display:flex;gap:12px;align-items:center}
  .pth-face{width:78px;flex:none;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--pc) 35%,#111),#0a0a10)}
  .pth-face svg,.pth-face img{display:block;width:100%}
  .pth-uni{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--pc);opacity:.9}
  .pth-id h3{margin:2px 0 3px;font-size:18px;line-height:1.15}
  .pth-grade{font-size:12px;color:#c9c2b4}
  .pth-title{margin:10px 0 8px;padding:8px 10px;border-left:3px solid var(--pc);background:#ffffff0a;font-style:italic;font-size:15px;color:#fff}
  .pth-chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px}
  .pth-chip{font-size:11px;padding:3px 8px;border-radius:99px;background:#ffffff12;border:1px solid #ffffff18;color:#d8d2c6}
  .pth-bars{display:grid;gap:5px;margin-bottom:10px}
  .pth-bar{display:grid;grid-template-columns:104px 1fr 30px;gap:8px;align-items:center;font-size:12px}
  .pth-bar i{height:7px;background:#ffffff14;border-radius:9px;overflow:hidden}
  .pth-bar b{display:block;height:100%;background:linear-gradient(90deg,color-mix(in srgb,var(--pc) 60%,#000),var(--pc));border-radius:9px}
  .pth-bar em{font-style:normal;text-align:right;color:#bdb6a8}
  .pth-facts{display:flex;justify-content:space-between;gap:6px;text-align:center;border-top:1px solid #ffffff14;padding-top:9px}
  .pth-facts b{display:block;font-size:16px;color:#fff}
  .pth-facts span{font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#a9a294}
  .pth-end{margin:9px 0 0;font-size:12px;color:#a9a294;text-align:center}
  .pth-empty{padding:20px;border:1px dashed #ffffff33;border-radius:12px;color:#c9c2b4;text-align:center;font-family:system-ui,sans-serif}
  `;
  function injectCss(){ if(document.getElementById('pth-css')) return; const s=document.createElement('style'); s.id='pth-css'; s.textContent=CSS; document.head.appendChild(s); }

  /* rendu dans un conteneur (onglet de jeu ou page portail) */
  function renderInto(el, unis, opts){
    injectCss(); opts = opts||{};
    const list = (Array.isArray(unis)?unis:[unis]).flatMap(read).sort((a,b)=>(b.ts||0)-(a.ts||0));
    if(!list.length){ el.innerHTML = `<div class="pth-empty">Aucune voie achevée pour l'instant.<br><small>Quand un personnage meurt ou termine son chemin, il est gravé ici avec ses statistiques et son titre.</small></div>`; return 0; }
    el.innerHTML = `<div class="pth-grid">${list.map(card).join('')}</div>`;
    return list.length;
  }
  return {UNIS, STATS, title, portraitSpec, read, readAll, card, renderInto, injectCss, died};
})();
