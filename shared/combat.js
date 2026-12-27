/* ===== 4 systèmes de combat distincts ===== */
const Combat = {};
const rnd = (a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick = a => a[Math.floor(Math.random()*a.length)];
const barHtml = (v,m,cls='')=>`<div class="cbar ${cls}"><i style="width:${Math.max(0,Math.min(100,v/m*100))}%"></i></div>`;

/* ============ DEMON SLAYER : esquive à la télégraphie + souffle chronométré ============ */
Combat.kimetsu = {
  run({root,S,cfg,sfx,done}){
    const st = {hp:100, ehp:cfg.hp, focus:(S.flags&&S.flags.focus)?1:0, round:0, timer:null, cursor:0, dir:1};
    const FORMS = cfg.forms || [
      {id:'eau',  n:'1ʳᵉ forme · Eau calme',  w:30, sp:1.8, dmg:14, d:'Zone large, dégâts modestes.'},
      {id:'flamme',n:'2ᵉ forme · Flamme montante', w:20, sp:2.5, dmg:22, d:'Zone moyenne, bons dégâts.'},
      {id:'foudre',n:'3ᵉ forme · Foudre fendante', w:12, sp:3.4, dmg:38, d:'Zone minuscule, coup fatal.'}
    ];
    const TELE = [
      {t:cfg.teles && cfg.teles[0] || 'Ses griffes balaient bas, au ras du sol !', need:'saut'},
      {t:cfg.teles && cfg.teles[1] || 'Il lève les bras très haut pour t\'écraser !', need:'accroupi'},
      {t:cfg.teles && cfg.teles[2] || 'Une vague de sang se déploie devant lui, immense !', need:'recul'}
    ];
    const NEED = {saut:'⬆️ Sauter', accroupi:'⬇️ S\'accroupir', recul:'↩️ Reculer'};
    function head(msg){ return `<div class="ds-top"><div class="ds-ename">${cfg.name}</div>${barHtml(st.ehp,cfg.hp,'red')}<div class="ds-me">Toi ${barHtml(st.hp,100,'jade')}<span>Concentration ${'◆'.repeat(st.focus)}${'◇'.repeat(3-st.focus)}</span></div></div>
      <div class="ds-enemy">${Art.portrait(cfg.portrait)}</div><div class="ds-msg">${msg}</div>`; }
    function dodgePhase(){
      st.round++; const t = pick(TELE); let answered=false, left=22;
      root.innerHTML = head(`<b>${t.t}</b>`) + `<div class="ds-time">${barHtml(left,22,'gold')}</div><div class="ds-btns">${Object.keys(NEED).map(k=>`<button data-k="${k}" class="btn">${NEED[k]}</button>`).join('')}</div>`;
      const tm = root.querySelector('.ds-time .cbar i');
      const iv = setInterval(()=>{ left-=1; tm.style.width=(left/22*100)+'%'; if(left<=0){ clearInterval(iv); if(!answered){ answered=true; hurt(true); } } }, 100);
      root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ if(answered) return; answered=true; clearInterval(iv); if(b.dataset.k===t.need){ sfx.good(); st.focus=Math.min(3,st.focus+1); strikePhase(true); } else hurt(false); });
    }
    function hurt(timeout){
      const d = cfg.dmg + rnd(-3,4); st.hp-=d; sfx.hit(); Story.flash('shake');
      if(st.hp<=0) return end(false);
      st.focus = Math.max(0,st.focus-1);
      root.innerHTML = head(`<b>${timeout?'Tu hésites trop longtemps !':'Mauvaise lecture !'}</b> Tu encaisses ${d} dégâts.`) + `<div class="ds-btns"><button class="btn main" id="n">Riposter ▸</button></div>`;
      root.querySelector('#n').onclick=()=>strikePhase(false);
    }
    function strikePhase(dodged){
      root.innerHTML = head(dodged?'<b>Esquive parfaite !</b> Une ouverture — choisis ta forme.':'Il est à portée. Choisis ta forme.') + `<div class="ds-forms">${FORMS.map((f,i)=>`<button class="btn form" data-i="${i}"><b>${f.n}</b><small>${f.d}</small></button>`).join('')}</div>`;
      root.querySelectorAll('.form').forEach(b=>b.onclick=()=>timing(FORMS[+b.dataset.i]));
    }
    function timing(f){
      const w = f.w + (st.focus>=3?14:0), zl = rnd(12, 88-w);
      root.innerHTML = head(`<b>${f.n}</b> — frappe quand le curseur est dans la zone dorée !${st.focus>=3?' <i>(Concentration Totale : zone élargie)</i>':''}`) + `<div class="ds-track"><div class="zone" style="left:${zl}%;width:${w}%"></div><div class="cur" id="cur"></div></div><div class="ds-btns"><button class="btn main" id="hit">🌬️ Trancher</button></div>`;
      st.cursor=0; st.dir=1; const cur=root.querySelector('#cur');
      st.timer = setInterval(()=>{ st.cursor+=st.dir*f.sp; if(st.cursor>=98){st.cursor=98;st.dir=-1;} if(st.cursor<=0){st.cursor=0;st.dir=1;} cur.style.left=st.cursor+'%'; },24);
      root.querySelector('#hit').onclick=()=>{
        clearInterval(st.timer); st.timer=null;
        const hit = st.cursor>=zl-1 && st.cursor<=zl+w; const d = hit ? f.dmg + (st.focus>=3?10:0) : Math.round(f.dmg*.25);
        st.ehp-=d; if(hit){ sfx.hit(); Story.flash('flash'); st.focus=st.focus>=3?0:st.focus; } else sfx.bad();
        if(st.ehp<=0) return end(true);
        root.innerHTML = head(hit?`<b>Touché !</b> ${d} dégâts. ${pick(cfg.taunts||['Il vacille.'])}`:`Ta lame effleure à peine. ${d} dégâts.`) + `<div class="ds-btns"><button class="btn main" id="n">Continuer ▸</button></div>`;
        root.querySelector('#n').onclick=dodgePhase;
      };
    }
    function end(win){
      root.innerHTML = head(win?`<b>La lame tranche net.</b> ${cfg.deathLine||''}`:`<b>Tes forces te quittent...</b>`) + `<div class="ds-btns"><button class="btn main" id="n">${win?'Voir l\'aube ▸':'Reprendre ▸'}</button></div>`;
      root.querySelector('#n').onclick=()=>done(win);
    }
    dodgePhase();
  }
};

/* ============ BLEACH : bras de fer de reiatsu (pierre-feuille-ciseaux + ressource) ============ */
Combat.bleach = {
  run({root,S,cfg,sfx,done}){
    const st = {bar:50, rei:0, combo:0, shikai:false, last:null, tell:null, log:'Vos pressions spirituelles s\'entrechoquent.'};
    const MOVES = {frappe:{n:'⚔️ Frappe',beats:'charge'}, garde:{n:'🛡️ Garde',beats:'frappe'}, charge:{n:'⚡ Charge',beats:'garde'}};
    function enemyMove(){
      let w = Object.assign({frappe:1,garde:1,charge:1}, cfg.style||{});
      if(st.last){ const counter = {frappe:'garde',garde:'charge',charge:'frappe'}[st.last]; w[counter]+= cfg.adapt||1; }
      const tot=w.frappe+w.garde+w.charge; let r=Math.random()*tot; for(const k in w){ if(r<w[k]) return k; r-=w[k]; } return 'frappe';
    }
    function render(msg){
      const em = st.next || (st.next = enemyMove());
      if(st.tell===null) st.tell = Math.random()<.7 ? em : pick(['frappe','garde','charge']);
      const tellTxt = cfg.tells[st.tell];
      root.innerHTML = `<div class="bz-top"><div class="bz-who"><b>${S.name}</b><span>vs</span><b>${cfg.name}</b></div>
        <div class="bz-bar"><div class="you" style="width:${st.bar}%"></div><div class="foe" style="width:${100-st.bar}%"></div><div class="mark" style="left:${st.bar}%"></div></div>
        <div class="bz-res">Reiatsu ${'●'.repeat(st.rei)}${'○'.repeat(Math.max(0,5-st.rei))} · Enchaînement ×${st.combo}</div></div>
        <div class="bz-foe">${Art.portrait(cfg.portrait)}</div>
        <div class="bz-log">${msg||st.log}</div><div class="bz-tell">👁️ <i>${tellTxt}</i></div>
        <div class="bz-btns">
          ${Object.keys(MOVES).map(k=>`<button class="btn" data-m="${k}">${MOVES[k].n}</button>`).join('')}
          <button class="btn" data-m="kido" ${st.rei<2?'disabled':''}>🔮 Kidō <small>(2)</small></button>
          ${!st.shikai&&st.rei>=3?`<button class="btn main" data-m="shikai">✨ Libérer ${cfg.release||'ton zanpakuto'}</button>`:''}
        </div>`;
      root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>play(b.dataset.m));
    }
    function play(m){
      const em = st.next; let push=0, msg='';
      if(m==='shikai'){ st.shikai=true; st.rei-=3; push=26; msg=`✨ Ton arme s'éveille ! Une onde de ${cfg.releaseText||'reiatsu'} balaie ${cfg.name}.`; sfx.win(); Story.flash('flash'); }
      else if(m==='kido'){ st.rei-=2; push = em==='garde'?6:12; msg=`🔮 Ton kidō frappe de plein fouet${em==='garde'?', amorti par sa garde':''}.`; sfx.hit(); }
      else if(m===em){ push=0; msg=`Vous jouez la même carte (${MOVES[m].n}). Les pressions se neutralisent.`; st.combo=0; if(m==='charge') st.rei=Math.min(5,st.rei+1); }
      else if(MOVES[m].beats===em){ st.combo++; push = 11 + st.combo*3; if(m==='charge') st.rei=Math.min(5,st.rei+1); msg=`✅ ${MOVES[m].n} prend le dessus sur ${MOVES[em].n} ! ${pick(cfg.hurt)}`; sfx.hit(); Story.flash('flash'); }
      else { push = -(14 + (cfg.power||0)*2); st.combo=0; msg=`❌ ${MOVES[em].n} adverse écrase ton ${MOVES[m].n}. ${pick(cfg.taunt)}`; sfx.bad(); Story.flash('shake'); }
      st.bar = Math.max(0,Math.min(100,st.bar+push)); st.last=em; st.next=null; st.tell=null; st.log=msg;
      if(st.bar>=100) return finish(true,msg); if(st.bar<=0) return finish(false,msg);
      render(msg);
    }
    function finish(win,msg){
      root.innerHTML = `<div class="bz-foe">${Art.portrait(cfg.portrait)}</div><div class="bz-log" style="font-size:1.05em">${msg}<br><b>${(win?cfg.winLine:cfg.loseLine).replace(/\{name\}/g,S.name)}</b></div><div class="bz-btns"><button class="btn main" id="n">Continuer ▸</button></div>`;
      root.querySelector('#n').onclick=()=>done(win);
    }
    render();
  }
};

/* ============ BLACK CLOVER : duel de sorts au tour par tour (éléments, mana, intentions) ============ */
Combat.blackclover = {
  run({root,S,cfg,sfx,done}){
    const EL = {feu:{i:'🔥',b:'vent',w:'eau'}, vent:{i:'🌪️',b:'terre',w:'feu'}, terre:{i:'⛰️',b:'eau',w:'vent'}, eau:{i:'💧',b:'feu',w:'terre'}, ombre:{i:'🌑',b:'lumiere',w:'lumiere'}, lumiere:{i:'✨',b:'ombre',w:'ombre'}, neutre:{i:'⚪',b:null,w:null}};
    const spells = cfg.spells.filter(sp=>!sp.flag || S.flags[sp.flag]);
    const st = {hp:60, mana:5, ehp:cfg.hp, guard:false, charged:false, intent:null, log:'Le duel commence !', turn:0};
    function newIntent(){ const r=Math.random(); st.intent = r<.5?{k:'atk',d:cfg.atk}: r<.75?{k:'guard'}: st.charged?{k:'atk',d:cfg.atk*2}:{k:'charge'}; if(st.intent.k==='atk'&&st.chargedNext) {} }
    function mult(sEl,tEl){ const e=EL[sEl]; if(!e||!e.b) return 1; return e.b===tEl?1.6: e.w===tEl?.6:1; }
    function intentTxt(){ const i=st.intent; return i.k==='atk'?`⚔️ prépare une attaque (≈${i.d} dégâts)`: i.k==='guard'?`🛡️ se protège (dégâts ÷2)`:`💠 accumule du mana (sa prochaine attaque sera doublée)`; }
    function render(){
      if(!st.intent) newIntent();
      root.innerHTML = `<div class="bc-top"><div class="bc-side"><b>${S.name}</b>${barHtml(st.hp,60,'green')}<span>PV ${st.hp} · 💠 Mana ${st.mana}</span></div>
        <div class="bc-side r"><b>${cfg.name} ${EL[cfg.el].i}</b>${barHtml(st.ehp,cfg.hp,'red')}<span>PV ${Math.max(0,st.ehp)}</span></div></div>
        <div class="bc-foe">${Art.portrait(cfg.portrait)}</div>
        <div class="bc-intent">${cfg.name} ${intentTxt()}</div><div class="bc-log">${st.log}</div>
        <div class="bc-book">${spells.map((sp,i)=>{ const m=mult(sp.el,cfg.el); return `<button class="btn spell" data-i="${i}" ${st.mana<sp.cost?'disabled':''}><span>${EL[sp.el].i} <b>${sp.n}</b></span><small>${sp.cost}💠 · ${sp.dmg} dég.${m>1?' · <u>avantage</u>':m<1?' · désavantage':''}</small></button>`; }).join('')}
          <button class="btn" data-g="1">🛡️ Barrière</button><button class="btn" data-g="2">🧘 Méditer (+3💠)</button></div>`;
      root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>turn({sp:spells[+b.dataset.i]}));
      root.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>turn({g:+b.dataset.g}));
    }
    function turn(a){
      const i=st.intent; let log='';
      st.mana = Math.min(8,st.mana+1);
      if(a.sp){ st.mana-=a.sp.cost; let d=Math.round(a.sp.dmg*mult(a.sp.el,cfg.el)); if(i.k==='guard') d=Math.round(d/2); st.ehp-=d; log+=`${EL[a.sp.el].i} ${a.sp.n} inflige ${d} dégâts. `; sfx.hit(); Story.flash('flash'); }
      else if(a.g===1){ st.guard=true; log+='🛡️ Tu dresses une barrière. '; sfx.click(); }
      else { st.mana=Math.min(8,st.mana+3); log+='🧘 Tu te concentres : mana restauré. '; sfx.good(); }
      if(st.ehp<=0) return finish(true);
      if(i.k==='atk'){ let d=i.d; if(st.guard) d=Math.round(d/2); st.hp-=d; log+=`${cfg.name} te touche pour ${d}.`; sfx.bad(); Story.flash('shake'); st.charged=false; }
      else if(i.k==='charge'){ st.charged=true; log+=`${cfg.name} accumule sa magie.`; }
      else log+=`${cfg.name} reste sur la défensive.`;
      st.guard=false; st.log=log; st.intent=null; st.turn++;
      if(st.hp<=0) return finish(false);
      render();
    }
    function finish(win){
      root.innerHTML = `<div class="bc-foe">${Art.portrait(cfg.portrait)}</div><div class="bc-log" style="font-size:1.05em">${win?cfg.winLine:cfg.loseLine}</div><div class="bc-book"><button class="btn main" id="n">Continuer ▸</button></div>`;
      root.querySelector('#n').onclick=()=>done(win);
    }
    render();
  }
};

/* ============ BLUE LOCK : progression par zones + ego + penalty-lecture ============ */
Combat.bluelock = {
  run({root,S,cfg,sfx,done}){
    const st = {zone:0, tries:3, ego:0, next:null, tell:null, log:'Balle au pied. Le défenseur te jauge.', keeper:null};
    if(S.flags.pos==='milieu') st.tries=4;
    if(S.res && S.res.ego>=3) st.ego=1;
    if(S.aff && S.aff.haru>=2 && cfg.name.indexOf('duo')>-1) st.tries++;
    if(S.flags.collectif && cfg.name==='Équipe B') st.tries++;
    if(S.flags.egoiste && cfg.name==='Équipe B') st.ego=Math.max(st.ego,2);
    const ZN = ['Milieu de terrain','Entrée de surface','Face au gardien'];
    const BEAT = {dribble:'tacle', passe:'bloc', tir:'recul'};
    const NAME = {dribble:'🌀 Dribble',passe:'🎯 Une-deux',tir:'🚀 Frappe',tacle:'Tacle',bloc:'Bloc',recul:'Recul'};
    function defMove(){ const w=Object.assign({tacle:1,bloc:1,recul:1},cfg.style||{}); const t=w.tacle+w.bloc+w.recul; let r=Math.random()*t; for(const k in w){ if(r<w[k]) return k; r-=w[k]; } return 'tacle'; }
    function render(msg){
      if(!st.next){ st.next=defMove(); st.tell=Math.random()<.65?st.next:pick(['tacle','bloc','recul']); }
      if(st.zone===2) return shotRender(msg);
      root.innerHTML = `<div class="bl-top"><div class="bl-field">${ZN.map((z,i)=>`<span class="${i===st.zone?'on':i<st.zone?'ok':''}">${z}</span>`).join('')}</div>
        <div class="bl-meters"><span>Ballons ${'⚽'.repeat(st.tries)}${'·'.repeat(3-st.tries)}</span><span>Ego ${'🔥'.repeat(st.ego)}${'▫️'.repeat(3-st.ego)}</span></div></div>
        <div class="bl-foe">${Art.portrait(cfg.portrait)}</div>
        <div class="bl-log">${msg||st.log}</div><div class="bl-tell">👁️ ${cfg.tells[st.tell]}</div>
        <div class="bl-btns"><button class="btn" data-a="dribble">${NAME.dribble}</button><button class="btn" data-a="passe">${NAME.passe}</button>${st.zone>=1?`<button class="btn" data-a="tir">${NAME.tir} <small>(lointaine)</small></button>`:''}
        ${st.ego>=3?`<button class="btn main" data-a="eveil">⚡ ÉVEIL — passer en force</button>`:''}</div>`;
      root.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));
    }
    function act(a){
      const d=st.next; let ok, msg;
      if(a==='eveil'){ ok=true; st.ego=0; msg=`⚡ Ton ego explose — tu traverses ${cfg.name} comme s'il n'existait pas !`; Story.flash('flash'); sfx.win(); }
      else if(a==='tir'){ ok = Math.random() < (d==='recul'?.7:.22); if(ok){ st.zone=2; msg='Frappe lointaine qui oblige le gardien à sortir : tu avances !'; } else msg='Ta frappe est contrée.'; }
      else { ok = BEAT[a]===d; msg = ok ? `✅ ${NAME[a]} bat ${NAME[d]} ! ${pick(cfg.beaten)}` : `❌ ${cfg.name} lit ${NAME[a]} et ${pick(cfg.wins)}`; }
      st.next=null; st.tell=null;
      if(ok){ if(a!=='eveil') st.ego=Math.min(3,st.ego+1); if(a!=='tir') st.zone++; sfx.good(); }
      else { st.tries--; st.ego=Math.max(0,st.ego-1); sfx.bad(); Story.flash('shake'); st.zone=Math.max(0,st.zone-(st.zone>0?1:0)); if(st.tries<=0) return finish(false,msg); }
      st.log=msg; render(msg);
    }
    function shotRender(msg){
      if(!st.keeper) st.keeper = pick(['g','c','d']); const tell = Math.random()<.6 ? st.keeper : pick(['g','c','d']); st.tellK=tell;
      const T={g:'se penche vers sa gauche',c:'reste planté, bien au centre',d:'se décale vers sa droite'};
      root.innerHTML = `<div class="bl-top"><div class="bl-field">${ZN.map((z,i)=>`<span class="${i===st.zone?'on':i<st.zone?'ok':''}">${z}</span>`).join('')}</div><div class="bl-meters"><span>Ballons ${'⚽'.repeat(st.tries)}</span><span>Ego ${'🔥'.repeat(st.ego)}</span></div></div>
        <div class="bl-goal"><div class="net"></div><div class="gk" id="gk">🧤</div></div>
        <div class="bl-log">${msg||st.log}<br><b>Gardien ${cfg.keeper||''}</b> ${T[tell]}.</div>
        <div class="bl-btns"><button class="btn" data-s="g">⬅️ Gauche</button><button class="btn" data-s="c">⬆️ Centre</button><button class="btn" data-s="d">Droite ➡️</button></div>`;
      root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>shoot(b.dataset.s));
    }
    function shoot(s){
      const goal = s!==st.keeper || (st.ego>=2 && Math.random()<.5); st.keeper=null;
      if(goal){ sfx.win(); Story.flash('flash'); root.innerHTML=`<div class="bl-foe">${Art.portrait(cfg.portrait)}</div><div class="bl-log" style="font-size:1.15em">⚽ <b>BUUUT !</b><br>${cfg.winLine}</div><div class="bl-btns"><button class="btn main" id="n">Continuer ▸</button></div>`; root.querySelector('#n').onclick=()=>done(true); }
      else { st.tries--; st.zone=1; sfx.bad(); if(st.tries<=0) return finish(false,'Arrêt du gardien.'); st.log='🧤 Le gardien détourne ta frappe ! Il reste de l\'espoir.'; render(); }
    }
    function finish(win,msg){ root.innerHTML=`<div class="bl-foe">${Art.portrait(cfg.portrait)}</div><div class="bl-log">${msg}<br><b>${cfg.loseLine}</b></div><div class="bl-btns"><button class="btn main" id="n">Continuer ▸</button></div>`; root.querySelector('#n').onclick=()=>done(win); }
    render();
  }
};
