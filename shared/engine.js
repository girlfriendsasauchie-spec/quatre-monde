/* ===== MOTEUR DE CHRONIQUE : dialogues, choix, sauvegarde, combats pluggables ===== */
const Story = (()=>{
  let D, S, $app, typing = null, stopFx = null, soundOn = true, busy = false;
  const key = ()=>'chron_'+D.id;
  const load = ()=>{ try{ return JSON.parse(localStorage.getItem(key())); }catch(e){ return null; } };
  const save = ()=>{ try{ localStorage.setItem(key(), JSON.stringify(S)); }catch(e){} };
  const clear = ()=>{ try{ localStorage.removeItem(key()); }catch(e){} };
  const $ = (s,r)=> (r||$app).querySelector(s);
  const esc = s => String(s).replace(/[&<>]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const fmt = s => esc(s).replace(/\{name\}/g, esc(S.name||'Toi')).replace(/\*(.+?)\*/g,'<em>$1</em>');

  /* ----- sons ----- */
  let actx;
  function tone(f,d,type='square',g=.04,delay=0){
    if(!soundOn) return;
    try{ actx = actx || new (window.AudioContext||window.webkitAudioContext)(); const o=actx.createOscillator(), a=actx.createGain(); o.type=type; o.frequency.value=f; o.connect(a); a.connect(actx.destination); const t=actx.currentTime+delay; a.gain.setValueAtTime(0,t); a.gain.linearRampToValueAtTime(g,t+.01); a.gain.exponentialRampToValueAtTime(.0001,t+d); o.start(t); o.stop(t+d+.02); }catch(e){}
  }
  const sfx = {
    click:()=>tone(340,.07,'square',.03), tick:()=>tone(520+Math.random()*80,.025,'triangle',.012),
    hit:()=>{ tone(140,.12,'sawtooth',.07); tone(90,.18,'square',.05,.03); }, win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.2,'sine',.06,i*.09)),
    lose:()=>[300,240,180].forEach((f,i)=>tone(f,.25,'sawtooth',.05,i*.1)), good:()=>{ tone(660,.1,'sine',.06); tone(880,.12,'sine',.05,.07); }, bad:()=>tone(160,.2,'sawtooth',.05)
  };

  /* ----- squelette ----- */
  function build(){
    $app.innerHTML = `
      <div id="stage">
        <div class="bg" id="bgA"></div><div class="bg" id="bgB"></div>
        <canvas id="fx"></canvas>
        <div id="hud"></div>
        <button id="menuBtn" aria-label="Menu">☰</button>
        <div id="portL" class="port l"></div><div id="portR" class="port r"></div>
        <div id="titlecard"></div>
        <div id="box"><div id="who"></div><div id="txt"></div><div id="more">▼</div></div>
        <div id="choices"></div>
        <div id="combat"></div>
        <div id="overlay"></div>
      </div>`;
    $('#menuBtn').onclick = openMenu;
    $('#box').onclick = advance;
    if(stopFx) stopFx();
    stopFx = Art.Fx.start($('#fx'), D.fx);
  }

  /* ----- écran titre ----- */
  const LOOKS = [
    {s:'#f2cfa8',h:'#1c1c24',hs:'spiky'},{s:'#e0b088',h:'#5a2a18',hs:'short'},{s:'#f6d9bc',h:'#d8d4e0',hs:'long'},{s:'#c68e62',h:'#0e0e12',hs:'bob'}
  ];
  function titleScreen(){
    build();
    setBg(D.cover);
    const saved = load();
    const ov = $('#overlay'); ov.className='show title';
    ov.innerHTML = `
      <div class="tbox">
        <div class="tkicker">${D.kicker}</div>
        <h1>${D.title}</h1>
        <p class="tag">${D.tagline}</p>
        <div class="looks">${LOOKS.map((l,i)=>`<button class="look ${i===(S&&S.look||0)?'on':''}" data-i="${i}">${Art.portrait(Object.assign({o:D.chars.me.o,accent:D.chars.me.accent,x:D.chars.me.x||[]},l))}</button>`).join('')}</div>
        <input id="nm" maxlength="14" placeholder="Ton nom" value="${esc(saved&&saved.name||'')}">
        <button class="btn main" id="go">${D.startLabel||'Commencer'}</button>
        <div class="rndrow"><button class="btn" id="rnd">🎲 Aventure aléatoire</button><input id="seed" inputmode="numeric" maxlength="12" placeholder="Graine (facultatif)"></div>
        ${saved&&saved.scene?`<button class="btn" id="cont">Continuer</button>`:''}
        <a class="back" href="../index.html">← Retour au portail</a>
      </div>`;
    let look = (saved&&saved.look)||0;
    ov.querySelectorAll('.look').forEach(b=>b.onclick=()=>{ look=+b.dataset.i; ov.querySelectorAll('.look').forEach(x=>x.classList.toggle('on',x===b)); sfx.click(); });
    $('#go',ov).onclick = ()=>{ sfx.click(); S = {name:($('#nm',ov).value.trim()||D.defaultName), look, flags:{}, aff:{}, res:Object.assign({},D.res0), scene:null, line:0, done:[]}; ov.className=''; ov.innerHTML=''; go(D.start); };
    $('#rnd',ov).onclick = ()=>{ sfx.click(); const seed = Gen.parseSeed($('#seed',ov).value); S = {name:($('#nm',ov).value.trim()||D.defaultName), look, flags:{}, aff:{}, res:Object.assign({},D.res0), scene:null, line:0, done:[], gen:Gen.newState(seed)}; Gen.install(D, seed); ov.className=''; ov.innerHTML=''; go('g_start'); };
    const c = $('#cont',ov); if(c) c.onclick = ()=>{ S=saved; if(S.gen) Gen.install(D, S.gen.seed); ov.className=''; ov.innerHTML=''; go(S.scene, true); };
  }

  /* ----- décors / portraits ----- */
  let bgFlip = false, curBg = null;
  function setBg(id){
    if(id===curBg) return; curBg=id; bgFlip=!bgFlip;
    const a = $(bgFlip?'#bgA':'#bgB'), b = $(bgFlip?'#bgB':'#bgA');
    a.innerHTML = Art.bg(id); a.style.opacity=1; b.style.opacity=0;
  }
  function charOf(w){ if(w==='me') return Object.assign({},D.chars.me,LOOKS[S.look||0],{name:S.name}); return D.chars[w]; }
  function showPort(who){
    const L=$('#portL'), R=$('#portR');
    if(!who || who==='!'){ L.classList.remove('lit'); R.classList.remove('lit'); return; }
    const c = charOf(who); if(!c) return;
    const slot = (who==='me') ? R : L;
    const other = slot===L ? R : L;
    if(slot.dataset.who!==who){ slot.dataset.who=who; slot.innerHTML = Art.portrait(c); slot.classList.remove('enter'); void slot.offsetWidth; slot.classList.add('enter'); }
    slot.classList.add('lit'); other.classList.remove('lit');
    slot.style.setProperty('--tint', c.color||'#fff');
  }
  function clearPorts(){ ['#portL','#portR'].forEach(s=>{ const p=$(s); p.dataset.who=''; p.innerHTML=''; p.classList.remove('lit'); }); }

  /* ----- scène ----- */
  function getScene(id){ const s = D.scenes[id]; if(!s) throw new Error('scène inconnue '+id); return typeof s==='function' ? s(S) : s; }
  function go(id, resume){
    if(typeof id==='function') id = id(S);
    S.scene = id; if(!resume) S.line = 0; busy=false;
    const sc = getScene(id);
    if(!resume && sc.onEnter) sc.onEnter(S);
    if(sc.bg) setBg(typeof sc.bg==='function'?sc.bg(S):sc.bg);
    if(sc.fxflash) flash(sc.fxflash);
    $('#choices').innerHTML=''; $('#choices').className='';
    refreshHud(); save();
    if(sc.title && !resume) return titleCard(sc, ()=>playLines(sc));
    playLines(sc);
  }
  function titleCard(sc, cb){
    const t = $('#titlecard'); t.innerHTML=`<div class="tc"><small>${sc.kicker||''}</small><b>${sc.title}</b></div>`; t.className='show';
    $('#box').classList.add('hide'); clearPorts();
    const end = ()=>{ t.className=''; $('#box').classList.remove('hide'); cb(); };
    let done=false; const fin=()=>{ if(done) return; done=true; end(); };
    t.onclick = fin; setTimeout(fin, 2300);
  }
  function refreshHud(){ $('#hud').innerHTML = (S && S.gen && D.genHud) ? D.genHud(S) : (D.hud ? D.hud(S) : ''); }
  function flash(kind){ const st=$('#stage'); st.classList.remove('shake','flash','dark'); void st.offsetWidth; st.classList.add(kind); setTimeout(()=>st.classList.remove(kind),700); }

  function playLines(sc){
    const lines = sc.lines||[];
    if(S.line>=lines.length) return afterLines(sc);
    const l = lines[S.line]; const who=l[0], text=l[1], ex=l[2];
    if(l[3]) flash(l[3]);
    showPort(who);
    const c = who && who!=='!' ? charOf(who) : null;
    const whoEl=$('#who'); whoEl.textContent = c ? c.name : ''; whoEl.style.color = c ? (c.color||'#fff') : ''; whoEl.style.visibility = c?'visible':'hidden';
    $('#box').classList.toggle('narr', !c);
    if(ex && c){ const slot = who==='me' ? $('#portR') : $('#portL'); slot.innerHTML = Art.portrait(Object.assign({},c,{ex})); }
    typewrite(fmt(text));
  }
  function typewrite(html){
    const el=$('#txt'); $('#more').style.visibility='hidden';
    if(typing) clearInterval(typing);
    // révélation caractère par caractère en respectant les balises
    el.innerHTML=''; let i=0; const out=[]; const parts = html.match(/<[^>]+>|[^<]/g)||[];
    let shown=''; const total=parts.length;
    typing = setInterval(()=>{
      for(let k=0;k<2 && i<total;k++){ shown+=parts[i]; i++; }
      el.innerHTML = shown + (i<total?'<span class="cur"></span>':'');
      if(i%6===0) sfx.tick();
      if(i>=total){ clearInterval(typing); typing=null; $('#more').style.visibility='visible'; }
    }, 18);
    el._full = html;
  }
  function advance(){
    if(busy) return;
    const el=$('#txt');
    if(typing){ clearInterval(typing); typing=null; el.innerHTML=el._full; $('#more').style.visibility='visible'; return; }
    const sc = getScene(S.scene);
    if($('#choices').children.length || $('#combat').classList.contains('on')) return;
    if(!(sc.lines && S.line<sc.lines.length)) return;
    S.line++; sfx.click();
    playLines(sc);
  }
  function afterLines(sc){
    $('#more').style.visibility='hidden';
    if(sc.combat) return startCombat(sc);
    if(sc.choices) return showChoices(sc);
    if(sc.end) return ending(sc);
    if(sc.next){ return showChoices({choices:[{t:sc.nextLabel||'Continuer ▸', go:sc.next}]}); }
  }
  function showChoices(sc){
    const box=$('#choices'); box.className='show'; box.innerHTML='';
    sc.choices.filter(c=>!c.if || c.if(S)).forEach(c=>{
      const b=document.createElement('button'); b.className='choice'+(c.cls?' '+c.cls:''); b.innerHTML = fmt(c.t) + (c.sub?`<small>${esc(c.sub)}</small>`:'');
      b.onclick = ()=>{ sfx.click(); apply(c); box.className=''; box.innerHTML=''; go(c.go); };
      box.appendChild(b);
    });
  }
  function apply(c){
    if(c.set) Object.assign(S.flags, c.set);
    if(c.aff) for(const k in c.aff) S.aff[k]=(S.aff[k]||0)+c.aff[k];
    if(c.res) for(const k in c.res) S.res[k]=(S.res[k]||0)+c.res[k];
    if(c.fn) c.fn(S);
  }
  function startCombat(sc){
    busy = true;
    const cfg = D.combats[sc.combat];
    if(/[?&#]debug=win/.test(location.href+location.hash)){ busy=false; if(sc.onWin) sc.onWin(S); return go(sc.win); }
    const root = $('#combat'); root.className='on'; root.innerHTML='';
    showPort(null);
    Combat[D.id].run({root, S, cfg, sfx, fmt, esc, done:(win)=>{
      root.className=''; root.innerHTML=''; busy=false;
      if(win){ sfx.win(); if(sc.onWin) sc.onWin(S); } else { sfx.lose(); if(sc.onLose) sc.onLose(S); }
      go(win? sc.win : sc.lose);
    }});
  }

  /* ----- fin / menu ----- */
  function ending(sc){
    const ov=$('#overlay'); ov.className='show end';
    const rec = (S.gen && D.genRecap) ? D.genRecap(S) : (D.recap ? D.recap(S) : '');
    ov.innerHTML = `<div class="tbox"><div class="tkicker">${sc.endKicker||'Fin'}</div><h1>${sc.endTitle||'Fin'}</h1><p class="tag">${sc.endText||''}</p>${rec}<button class="btn main" id="again">Rejouer</button><a class="back" href="../index.html">← Retour au portail</a></div>`;
    $('#again',ov).onclick = ()=>{ clear(); ov.className=''; ov.innerHTML=''; curBg=null; titleScreen(); };
  }
  function openMenu(){
    const ov=$('#overlay'); ov.className='show menu';
    ov.innerHTML = `<div class="tbox"><h2>Menu</h2>
      <button class="btn" id="m1">Reprendre</button>
      <button class="btn" id="m2">${soundOn?'🔊 Sons activés':'🔇 Sons coupés'}</button>
      <button class="btn" id="m3">Recommencer la chronique</button>
      <a class="back" href="../index.html">← Retour au portail</a></div>`;
    $('#m1',ov).onclick=()=>{ ov.className=''; ov.innerHTML=''; };
    $('#m2',ov).onclick=()=>{ soundOn=!soundOn; openMenu(); };
    $('#m3',ov).onclick=()=>{ if(confirm('Recommencer depuis le début ?')){ clear(); ov.className=''; ov.innerHTML=''; curBg=null; titleScreen(); } };
  }

  function boot(){ D = window.DATA; Art.cfg.fit=D.fit; Art.cfg.aura=D.aura; Art.cfg.uni=D.id; Art.cfg.base='../';
    Object.keys(D.chars).forEach(k=>{ if(k!=='me' && !D.chars[k].img) D.chars[k].img=k; });
    Object.keys(D.combats||{}).forEach(k=>{ const c=D.chars[k], cb=D.combats[k]; if(c && cb.portrait && !cb.portrait.img) cb.portrait.img=k; }); $app = document.getElementById('app'); titleScreen(); }
  return {boot, go, sfx, get S(){ return S; }, get D(){ return D; }, flash, refreshHud, save};
})();
