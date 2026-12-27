/* ===== ART : décors SVG procéduraux, portraits, effets canvas ===== */
const Art = (()=>{
  let uid = 0;
  function rng(seed){ let s = seed>>>0 || 1; return ()=>{ s = (s*1664525+1013904223)>>>0; return s/4294967296; }; }
  const svg = inner => `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const P = {
    sky(c1,c2,c3){ const id='g'+(++uid); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/>${c3?`<stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/>`:`<stop offset="1" stop-color="${c2}"/>`}</linearGradient></defs><rect width="400" height="240" fill="url(#${id})"/>`; },
    stars(n,seed,c='#fff'){ const r=rng(seed); let o=''; for(let i=0;i<n;i++) o+=`<circle cx="${r()*400}" cy="${r()*130}" r="${.3+r()*.9}" fill="${c}" opacity="${.3+r()*.7}"/>`; return o; },
    orb(x,y,r,c,glow){ const id='o'+(++uid); return `<defs><radialGradient id="${id}"><stop offset=".3" stop-color="${glow||c}" stop-opacity=".9"/><stop offset="1" stop-color="${glow||c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; },
    crescent(x,y,r,c,bg){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x+r*.45}" cy="${y-r*.1}" r="${r*.9}" fill="${bg}"/>`; },
    mountains(seed,c,base,amp,n=7){ const r=rng(seed); let d=`M0 240 L0 ${base}`; for(let i=0;i<=n;i++){ d+=` L${i*400/n} ${base-r()*amp}`; } return `<path d="${d} L400 240 Z" fill="${c}"/>`; },
    trees(seed,c,base,h,n,kind='pine'){ const r=rng(seed); let o=''; for(let i=0;i<n;i++){ const x=r()*410-5, th=h*(.6+r()*.7), w=th*.38; if(kind==='pine') o+=`<path d="M${x} ${base-th} L${x-w} ${base} L${x+w} ${base}Z" fill="${c}"/>`; else if(kind==='round') o+=`<rect x="${x-2}" y="${base-th*.5}" width="4" height="${th*.5}" fill="${c}"/><circle cx="${x}" cy="${base-th*.65}" r="${w*1.1}" fill="${c}"/>`; else o+=`<path d="M${x} ${base} L${x} ${base-th} M${x} ${base-th*.6} L${x-w} ${base-th*.85} M${x} ${base-th*.45} L${x+w} ${base-th*.75}" stroke="${c}" stroke-width="2.2" fill="none"/>`; } return o; },
    towers(seed,c,base,hmin,hmax,wc,n=14){ const r=rng(seed); let o='',x=-5; for(let i=0;i<n&&x<400;i++){ const w=18+r()*22, h=hmin+r()*(hmax-hmin); o+=`<rect x="${x}" y="${base-h}" width="${w}" height="${h}" fill="${c}"/>`; if(wc) for(let k=0;k<h/12;k++) if(r()<.4) o+=`<rect x="${x+3+r()*(w-9)}" y="${base-h+4+k*12}" width="4" height="5" fill="${wc}" opacity=".85"/>`; x+=w+r()*6; } return o; },
    roofs(seed,c,base,n=6){ const r=rng(seed); let o=''; for(let i=0;i<n;i++){ const x=r()*360, w=40+r()*40, h=14+r()*14; o+=`<path d="M${x-8} ${base-h} Q${x+w/2} ${base-h-16} ${x+w+8} ${base-h} L${x+w} ${base-h+4} L${x} ${base-h+4}Z" fill="${c}"/><rect x="${x+4}" y="${base-h+4}" width="${w-8}" height="${h}" fill="${c}"/>`; } return o; },
    dunes(seed,c,base,amp){ const r=rng(seed); let d=`M0 240 L0 ${base}`; for(let i=1;i<=8;i++) d+=` Q${i*50-25} ${base-r()*amp} ${i*50} ${base-r()*amp*.3}`; return `<path d="${d} L400 240Z" fill="${c}"/>`; },
    ground(c,y){ return `<rect x="0" y="${y}" width="400" height="${240-y}" fill="${c}"/>`; },
    fog(c,y,op=.35){ return `<rect x="0" y="${y}" width="400" height="60" fill="${c}" opacity="${op}"/><ellipse cx="90" cy="${y+8}" rx="140" ry="14" fill="${c}" opacity="${op}"/><ellipse cx="320" cy="${y+16}" rx="150" ry="16" fill="${c}" opacity="${op}"/>`; },
    lanterns(seed,n,c='#ff6a2a',y0=30,y1=110){ const r=rng(seed); let o=''; for(let i=0;i<n;i++){ const x=r()*380+10, y=y0+r()*(y1-y0); o+=`<line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#000" stroke-opacity=".5" stroke-width=".8"/><ellipse cx="${x}" cy="${y+6}" rx="5" ry="7" fill="${c}"/><ellipse cx="${x}" cy="${y+6}" rx="14" ry="16" fill="${c}" opacity=".18"/>`; } return o; },
    torii(x,base,s,c){ return `<g fill="${c}"><rect x="${x-24*s}" y="${base-52*s}" width="${5*s}" height="${52*s}"/><rect x="${x+19*s}" y="${base-52*s}" width="${5*s}" height="${52*s}"/><path d="M${x-34*s} ${base-52*s} Q${x} ${base-62*s} ${x+34*s} ${base-52*s} L${x+30*s} ${base-46*s} L${x-30*s} ${base-46*s}Z"/><rect x="${x-26*s}" y="${base-38*s}" width="${52*s}" height="${4*s}"/></g>`; },
    castle(x,base,c){ return `<g fill="${c}"><rect x="${x-50}" y="${base-60}" width="100" height="60"/><rect x="${x-62}" y="${base-90}" width="24" height="90"/><rect x="${x+38}" y="${base-90}" width="24" height="90"/><rect x="${x-14}" y="${base-110}" width="28" height="110"/><path d="M${x-66} ${base-90} L${x-50} ${base-112} L${x-34} ${base-90}Z M${x+34} ${base-90} L${x+50} ${base-112} L${x+66} ${base-90}Z M${x-18} ${base-110} L${x} ${base-140} L${x+18} ${base-110}Z"/></g>`; },
    pillars(c,base,n,seed){ const r=rng(seed); let o=''; for(let i=0;i<n;i++){ const x=20+i*(360/(n-1)), w=14+r()*8; o+=`<rect x="${x-w/2}" y="0" width="${w}" height="${base}" fill="${c}"/><rect x="${x-w/2-3}" y="${base-8}" width="${w+6}" height="8" fill="${c}"/>`; } return o; },
    stands(c1,c2,seed){ const r=rng(seed); let o=`<path d="M0 150 L400 150 L400 90 L0 90Z" fill="${c1}"/>`; for(let row=0;row<5;row++) for(let i=0;i<70;i++) o+=`<circle cx="${i*5.8+(row%2)*3}" cy="${96+row*11}" r="2.2" fill="${c2}" opacity="${.25+r()*.6}"/>`; return o; },
    flood(x,y,c){ return `<g><rect x="${x-1.5}" y="${y}" width="3" height="${150-y}" fill="#222"/><rect x="${x-14}" y="${y-8}" width="28" height="9" fill="#333"/>${[-10,-3,4,11].map(dx=>`<circle cx="${x+dx}" cy="${y-3}" r="2.2" fill="${c}"/>`).join('')}<path d="M${x-14} ${y} L${x-70} 190 L${x+70} 190 L${x+14} ${y}Z" fill="${c}" opacity=".12"/></g>`; },
    pitch(c1,c2,y){ let o=`<rect x="0" y="${y}" width="400" height="${240-y}" fill="${c1}"/>`; for(let i=0;i<8;i++) if(i%2) o+=`<rect x="${i*50}" y="${y}" width="50" height="${240-y}" fill="${c2}"/>`; o+=`<path d="M0 ${y+30} L400 ${y+30}" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/><ellipse cx="200" cy="${y+60}" rx="46" ry="16" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>`; return o; },
    hex(c,op=.25){ let o=''; for(let y=0;y<9;y++) for(let x=0;x<14;x++){ const cx=x*32+(y%2)*16, cy=y*28; o+=`<path d="M${cx} ${cy-14} L${cx+14} ${cy-7} L${cx+14} ${cy+7} L${cx} ${cy+14} L${cx-14} ${cy+7} L${cx-14} ${cy-7}Z" fill="none" stroke="${c}" stroke-opacity="${op}"/>`; } return o; },
    beams(c,n,seed){ const r=rng(seed); let o=''; for(let i=0;i<n;i++){ const x=r()*400; o+=`<path d="M${x-5} 0 L${x+5} 0 L${x+60-r()*120} 240 L${x-60+r()*60} 240Z" fill="${c}" opacity="${.05+r()*.08}"/>`; } return o; },
    water(c,y,sky){ return `<rect x="0" y="${y}" width="400" height="${240-y}" fill="${c}"/><rect x="0" y="${y}" width="400" height="2" fill="${sky}" opacity=".6"/>${[0,1,2,3,4,5].map(i=>`<rect x="${60+i*55}" y="${y+10+i*8}" width="${60-i*4}" height="1.5" fill="${sky}" opacity=".35"/>`).join('')}`; },
    vignette(op=.55){ const id='v'+(++uid); return `<defs><radialGradient id="${id}" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${op}"/></radialGradient></defs><rect width="400" height="240" fill="url(#${id})"/>`; },
    slash(c,x1,y1,x2,y2){ return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="2.4" opacity=".8"/>`; },
    crack(c,seed){ const r=rng(seed); let d='M200 0'; let x=200,y=0; while(y<240){ x+=(r()-.5)*50; y+=18+r()*20; d+=` L${x} ${y}`; } return `<path d="${d}" stroke="${c}" stroke-width="2" fill="none" opacity=".9"/>`; },
    bones(c,seed){ const r=rng(seed); let o=''; for(let i=0;i<9;i++){ const x=r()*380+10,y=185+r()*45; o+=`<path d="M${x} ${y} q8 -10 14 0 M${x+3} ${y-2} l0 -8" stroke="${c}" stroke-width="2.4" fill="none" opacity=".7"/>`; } return o; },
    circle(x,y,r,c){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.4" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r*.72}" fill="none" stroke="${c}" stroke-width=".8" opacity=".6"/><path d="M${x} ${y-r} L${x+r*.87} ${y+r*.5} L${x-r*.87} ${y+r*.5}Z" fill="none" stroke="${c}" stroke-width=".8" opacity=".6"/>`; }
  };

  const BG = {
    /* ---------- Demon Slayer ---------- */
    k_foret:   ()=>P.sky('#050a14','#142a3a','#1e3a3a')+P.stars(60,1,'#cfe')+P.orb(310,50,16,'#f4efd0','#cfe')+P.mountains(2,'#0a1a24',150,50)+P.trees(3,'#07131a',185,90,22)+P.trees(4,'#040b10',230,120,16)+P.fog('#9cc',170,.18)+P.vignette(),
    k_village: ()=>P.sky('#1a0c18','#3a1a22','#5a2a24')+P.stars(30,5,'#fdb')+P.orb(70,52,13,'#f6c27a','#fa6')+P.mountains(6,'#1a0c14',140,40)+P.roofs(7,'#0d0609',190,6)+P.lanterns(8,9)+P.ground('#0a0507',205)+P.vignette(),
    k_torii:   ()=>P.sky('#2a0c10','#7a2a1c','#d6803a')+P.orb(200,120,28,'#ffe2a0','#ffb060')+P.mountains(9,'#2a1014',150,40)+P.torii(200,200,2.2,'#1a0608')+P.ground('#120406',200)+P.vignette(.5),
    k_manoir:  ()=>P.sky('#0c0a14','#1c1630')+P.stars(40,10,'#dcf')+P.roofs(11,'#06040c',150,3)+P.trees(12,'#04030a',180,70,10,'bare')+P.ground('#050309',190)+P.lanterns(13,5,'#9af',20,60)+P.fog('#76a',170,.2)+P.vignette(),
    k_aube:    ()=>P.sky('#2a2548','#d46a5a','#f7c98a')+P.orb(280,140,22,'#fff1c4','#ffd08a')+P.mountains(14,'#3a2a46',160,36)+P.mountains(15,'#1a1426',190,30)+P.trees(16,'#0c0a14',215,70,18)+P.fog('#fde',180,.2),
    k_encre:   ()=>P.sky('#040408','#101018')+P.stars(30,17,'#fff')+P.crescent(300,60,22,'#ece','#0a0a12')+P.mountains(18,'#08080e',170,50)+`<g stroke="#e8e8f4" stroke-opacity=".35" fill="none" stroke-width="1.6"><path d="M20 40 q60 40 120 10 t120 20"/><path d="M60 120 q50 -30 110 0 t140 -10"/></g>`+P.fog('#334',180,.4)+P.vignette(.7),
    /* ---------- Bleach ---------- */
    b_rukongai:()=>P.sky('#1a2230','#46506a','#9aa2b8')+P.orb(310,60,18,'#fff7e0','#dde')+P.roofs(21,'#2a2e3c',175,7)+P.roofs(22,'#171a24',205,6)+P.ground('#0e1018',210)+P.fog('#cdd',185,.15)+P.vignette(.5),
    b_seireitei:()=>P.sky('#0e1424','#2a3858','#dfe6f4')+P.towers(23,'#f2f5fb',190,60,150,'#2a3858',9)+P.towers(24,'#cdd6ea',205,30,80,null,12)+P.ground('#aab4cc',205)+P.vignette(.4),
    b_hueco:   ()=>P.sky('#02030a','#0a0c1c')+P.stars(80,25,'#fff')+P.crescent(250,70,34,'#f4f6ff','#05060f')+P.dunes(26,'#c9ccd8',190,30)+P.dunes(27,'#9ea2b6',215,24)+P.crack('#fff',28)+P.bones('#e0e4f0',29)+P.vignette(.6),
    b_academie:()=>P.sky('#2a3a5a','#8aa0c4','#e8eef8')+P.towers(30,'#3a4868',180,40,110,'#ffe9a0',8)+P.trees(31,'#1d2a3c',205,50,12,'round')+P.ground('#2a384e',205)+P.vignette(.3),
    b_monde:   ()=>P.sky('#080c1c','#1a2644','#3a4a76')+P.stars(40,32,'#fff')+P.orb(70,50,12,'#f8f4dc','#ccd')+P.towers(33,'#0a0e1c',200,50,150,'#ffd66a',14)+P.ground('#06080f',200)+P.vignette(),
    b_duel:    ()=>P.sky('#10141e','#3a4560')+P.beams('#9cf',6,34)+P.dunes(35,'#1a2030',200,16)+P.slash('#fff',50,20,160,220)+P.slash('#9cf',250,10,340,200)+P.vignette(.55),
    /* ---------- Black Clover ---------- */
    c_port:    ()=>P.sky('#2a5a8a','#6fa9cf','#f2d9a0')+P.orb(90,50,16,'#fff2b0','#ffd')+P.mountains(41,'#4a6a8a',150,34)+P.roofs(42,'#7a4a3a',195,6)+P.water('#2a5a7a',200,'#fff')+P.vignette(.3),
    c_foret:   ()=>P.sky('#0a1a10','#1e4a2a','#6aa04a')+P.beams('#ff8',5,43)+P.trees(44,'#0e2c18',190,120,16,'round')+P.trees(45,'#06180c',225,150,12,'round')+P.fog('#cfa',190,.15)+P.vignette(.5),
    c_mine:    ()=>P.sky('#0a0806','#2a1c10')+P.pillars('#1a1008',190,6,46)+P.lanterns(47,6,'#ffb040',25,90)+P.ground('#0a0704',190)+P.bones('#8a6a4a',48)+P.vignette(.7),
    c_citadelle:()=>P.sky('#3a4a8a','#9aa8e0','#f6e8c0')+P.stars(20,49,'#fff')+P.mountains(50,'#5a6aa0',170,40)+P.castle(200,205,'#2a3060')+P.ground('#1a2048',205)+P.vignette(.3),
    c_lac:     ()=>P.sky('#06081a','#161a40')+P.stars(70,51,'#cdf')+P.orb(200,60,18,'#e6e0ff','#aaf')+P.mountains(52,'#0a0c26',140,40)+P.water('#0c1030',150,'#a8a8ff')+P.circle(200,190,44,'#8cf')+P.vignette(.6),
    c_ruines:  ()=>P.sky('#1a0a2a','#4a1a5a','#8a3a7a')+P.stars(30,53,'#fbf')+P.pillars('#12061c',200,5,54)+P.trees(55,'#0a0414',230,80,8,'bare')+P.circle(200,150,60,'#f6f')+P.fog('#a6c',190,.25)+P.vignette(.6),
    /* ---------- Blue Lock ---------- */
    f_stade:   ()=>P.sky('#060c20','#0e1c46')+P.stands('#0a1230','#9bd',61)+P.flood(60,40,'#cdf')+P.flood(340,40,'#cdf')+P.pitch('#116a3a','#0e5a30',150)+P.vignette(.45),
    f_vestiaire:()=>P.sky('#0a0f1c','#18233a')+P.hex('#2e7de0',.25)+`<rect x="30" y="70" width="340" height="12" fill="#111a2c"/>${[0,1,2,3,4].map(i=>`<rect x="${50+i*66}" y="30" width="44" height="60" fill="#1c2a44" stroke="#2e7de0" stroke-opacity=".5"/>`).join('')}`+P.ground('#080c16',180)+P.vignette(.5),
    f_tunnel:  ()=>P.sky('#02050c','#0a1430')+P.hex('#e8562e',.2)+`<path d="M0 0 L120 60 L120 180 L0 240Z M400 0 L280 60 L280 180 L400 240Z" fill="#050912"/><rect x="120" y="60" width="160" height="120" fill="#cfe6ff" opacity=".85"/>`+P.vignette(.6),
    f_cage:    ()=>P.sky('#0a0e1a','#142040')+P.hex('#2e7de0',.3)+P.beams('#6cf',8,62)+P.pitch('#0e4a8a','#0c4078',160)+`<g stroke="#9cf" stroke-opacity=".5">${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="${i*50}" y1="0" x2="${i*50}" y2="160"/>`).join('')}</g>`+P.vignette(.55),
    f_finale:  ()=>P.sky('#12041a','#3a0c3a','#8a1c46')+P.stands('#1a0620','#fbd',63)+P.flood(70,36,'#ffd')+P.flood(330,36,'#ffd')+P.pitch('#0e7a42','#0c6a38',150)+P.orb(200,60,10,'#fff','#f9c')+P.vignette(.5),
    f_pluie:   ()=>P.sky('#08101c','#1c2a40')+P.towers(64,'#0a1220',175,40,110,'#ffd66a',10)+P.pitch('#0c4a2c','#0a3e26',185)+Array.from({length:60},(_,i)=>`<line x1="${(i*37)%400}" y1="${(i*53)%200}" x2="${(i*37)%400-6}" y2="${(i*53)%200+16}" stroke="#bcd" stroke-opacity=".35"/>`).join('')+P.vignette(.55)
  };

  const bg = id => svg((BG[id]||BG.k_foret)());

  /* ---------- Portraits (v2 : ombrages, yeux détaillés, tenues par univers) ---------- */
  const hex2 = h => { h=(h||'#888').replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join(''); return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]; };
  const shade = (h,a) => { const [r,g,b]=hex2(h); const f=v=>Math.max(0,Math.min(255,Math.round(a>=0? v+(255-v)*a : v*(1+a)))); return `rgb(${f(r)},${f(g)},${f(b)})`; };
  function portraitSvg(spec){
    const s = Object.assign({s:'#f2cfa8',h:'#222',hs:'short',e:'#6a3a2a',o:'#3a4a6a',x:[],ex:'calm'}, spec||{});
    const k = ++uid, id = n => n+k;
    const has = q => s.x.includes(q);
    let fit = s.fit || Portrait.fit || 'plain';
    if(has('horns')||has('fangs')) fit = 'demon'; if(has('hollowmask')) fit = 'hollow';
    const aura = s.aura || Portrait.aura || s.accent || '#fff';
    const skin = s.s, hair = s.h, dark = shade(hair,-.55), hi = shade(hair,.38), skinD = shade(skin,-.18), skinL = shade(skin,.22);
    const outL = shade(s.o,.22), outD = shade(s.o,-.35), acc = s.accent || '#e8e0d0';
    /* ----- défs ----- */
    let o = `<defs>
      <radialGradient id="${id('au')}" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="${aura}" stop-opacity=".55"/><stop offset="1" stop-color="${aura}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id('sk')}" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="${skinL}"/><stop offset=".6" stop-color="${skin}"/><stop offset="1" stop-color="${skinD}"/></radialGradient>
      <linearGradient id="${id('hr')}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".45" stop-color="${hair}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="${id('ou')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${outL}"/><stop offset="1" stop-color="${outD}"/></linearGradient>
      <radialGradient id="${id('ir')}" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${shade(s.e,.5)}"/><stop offset=".55" stop-color="${s.e}"/><stop offset="1" stop-color="${shade(s.e,-.5)}"/></radialGradient>
      <pattern id="${id('ck')}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${acc}" opacity=".55"/><rect x="6" y="6" width="6" height="6" fill="${acc}" opacity=".55"/></pattern>
      <clipPath id="${id('fc')}"><path d="M24 47 C24 24 37 15 50 15 C63 15 76 24 76 47 C76 66 65 83 50 85 C35 83 24 66 24 47Z"/></clipPath>
    </defs>`;
    o += `<circle cx="50" cy="58" r="52" fill="url(#${id('au')})"/>`;
    /* ----- cheveux arrière ----- */
    const HF = `fill="url(#${id('hr')})" stroke="${dark}" stroke-width=".8" stroke-linejoin="round"`;
    const back = {
      long:`<path d="M17 52 C12 6 88 6 83 52 L92 118 L8 118Z" ${HF}/>`,
      bob:`<path d="M19 48 C16 8 84 8 81 48 L84 88 C70 94 30 94 16 88Z" ${HF}/>`,
      pony:`<path d="M68 20 C100 16 104 66 84 92 C92 62 84 42 68 34Z" ${HF}/>`,
      hood:`<path d="M6 120 L10 40 C18 2 82 2 90 40 L94 120Z" fill="url(#${id('ou')})" stroke="${outD}" stroke-width=".8"/>`
    }[s.hs]||'';
    o += back;
    /* ----- tenue ----- */
    const body = `<path d="M4 120 C6 94 26 86 40 84 L50 96 L60 84 C74 86 94 94 96 120Z" fill="url(#${id('ou')})" stroke="${outD}" stroke-width=".8"/>`;
    let outfit = body;
    if(fit==='haori'){
      outfit += `<path d="M4 120 C6 94 26 86 40 84 L50 96 L60 84 C74 86 94 94 96 120Z" fill="url(#${id('ck')})"/>`+
        `<path d="M40 84 L50 100 L60 84 L56 82 L50 90 L44 82Z" fill="#f3efe4"/><path d="M42 84 L50 110 L58 84" stroke="${outD}" stroke-width="1.2" fill="none"/><path d="M36 86 L44 118 M64 86 L56 118" stroke="#f3efe4" stroke-width="2.2" opacity=".9"/>`;
    } else if(fit==='shihakusho'){
      outfit += `<path d="M40 84 L50 100 L60 84 L55 82 L50 90 L45 82Z" fill="#f4f4f4"/><path d="M38 85 L52 112 M62 85 L48 112" stroke="#f4f4f4" stroke-width="2.4"/><path d="M30 104 L70 104" stroke="${acc}" stroke-width="3" opacity=".8"/>`;
    } else if(fit==='robe'){
      outfit += `<path d="M4 120 C6 94 26 86 40 84 L36 120Z M96 120 C94 94 74 86 60 84 L64 120Z" fill="${outL}" opacity=".35"/><path d="M40 84 L50 98 L60 84 L56 82 L50 88 L44 82Z" fill="#efe6c8"/><path d="M4 120 C6 94 26 86 40 84 M96 120 C94 94 74 86 60 84" stroke="${acc}" stroke-width="2.2" fill="none"/>`+
        `<circle cx="50" cy="98" r="4" fill="${acc}" stroke="${outD}" stroke-width=".8"/><g transform="translate(50 98)" fill="#2a6a3a"><circle cx="-1.4" cy="-1.4" r="1.4"/><circle cx="1.4" cy="-1.4" r="1.4"/><circle cx="-1.4" cy="1.4" r="1.4"/><circle cx="1.4" cy="1.4" r="1.4"/></g>`;
    } else if(fit==='jersey'){
      outfit += `<path d="M4 120 C6 94 26 86 40 84 L50 94 L60 84 C74 86 94 94 96 120" fill="none"/><path d="M38 84 Q50 100 62 84" fill="${acc}" opacity=".9"/><path d="M10 100 C14 94 22 90 28 88 M90 100 C86 94 78 90 72 88" stroke="${acc}" stroke-width="3" fill="none"/><text x="50" y="116" font-family="Orbitron,Arial,sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="#fff" opacity=".85">${s.num||'9'}</text>`;
    } else if(fit==='demon'){
      outfit += `<path d="M30 90 L26 120 M44 94 L42 120 M58 94 L60 120 M72 90 L76 120" stroke="${outD}" stroke-width="2"/><path d="M36 86 C40 100 44 108 50 120 M64 86 C60 100 56 108 50 120" stroke="${s.e}" stroke-width="1" opacity=".7" fill="none"/>`;
    } else if(fit==='hollow'){
      outfit = `<path d="M4 120 C6 94 26 86 40 84 L50 96 L60 84 C74 86 94 94 96 120Z" fill="#f4f4f6" stroke="#bbb" stroke-width=".8"/><path d="M40 90 L44 120 M60 90 L56 120 M50 96 L50 120" stroke="#111" stroke-width="1.2"/><circle cx="50" cy="106" r="4" fill="#111"/>`;
    }
    o += outfit;
    /* ----- cou & oreilles ----- */
    o += `<path d="M42 72 L42 88 Q50 96 58 88 L58 72Z" fill="${skinD}"/><path d="M42 80 Q50 88 58 80 L58 72 L42 72Z" fill="#00000030"/>`;
    o += `<ellipse cx="24" cy="54" rx="3.4" ry="5.2" fill="${skin}" stroke="${skinD}" stroke-width=".6"/><ellipse cx="76" cy="54" rx="3.4" ry="5.2" fill="${skin}" stroke="${skinD}" stroke-width=".6"/>`;
    /* ----- visage ----- */
    o += `<path d="M24 47 C24 24 37 15 50 15 C63 15 76 24 76 47 C76 66 65 83 50 85 C35 83 24 66 24 47Z" fill="url(#${id('sk')})" stroke="${skinD}" stroke-width=".7"/>`;
    o += `<g clip-path="url(#${id('fc')})"><ellipse cx="50" cy="26" rx="34" ry="12" fill="#00000026"/><path d="M60 40 C72 50 70 70 52 86 L80 86 L80 40Z" fill="#00000012"/></g>`;
    o += `<ellipse cx="33" cy="64" rx="6" ry="3.6" fill="#ff7a8a" opacity=".28"/><ellipse cx="67" cy="64" rx="6" ry="3.6" fill="#ff7a8a" opacity=".28"/>`;
    /* ----- yeux ----- */
    const eyes = (cx) => {
      const ex=s.ex;
      if(ex==='happy') return `<path d="M${cx-6} 54 Q${cx} 46 ${cx+6} 54" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      let e = `<ellipse cx="${cx}" cy="53" rx="6.4" ry="7.4" fill="#fff"/><ellipse cx="${cx}" cy="53" rx="6.4" ry="7.4" fill="#00000010"/>
        <circle cx="${cx}" cy="54" r="5" fill="url(#${id('ir')})"/><circle cx="${cx}" cy="54" r="5" fill="none" stroke="${shade(s.e,-.6)}" stroke-width=".8"/>
        <circle cx="${cx}" cy="54.4" r="2.3" fill="#0b0b10"/><circle cx="${cx-1.8}" cy="51.6" r="1.8" fill="#fff"/><circle cx="${cx+1.9}" cy="56.6" r=".9" fill="#fff" opacity=".9"/>`;
      if(has('slit')) e = `<ellipse cx="${cx}" cy="53" rx="6.4" ry="7.4" fill="${shade(s.e,.7)}"/><ellipse cx="${cx}" cy="53.5" rx="1.6" ry="6.4" fill="#0b0b10"/><circle cx="${cx-2}" cy="51" r="1.3" fill="#fff"/>`;
      const lidTop = `<path d="M${cx-7} 51 Q${cx} 44.4 ${cx+7} 51" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      let lid='';
      if(ex==='angry') lid = `<path d="M${cx-8} ${cx<50?44:50} L${cx+8} ${cx<50?50:44} L${cx+8} 44 L${cx-8} 44Z" fill="${skin}"/>`;
      if(ex==='sad') lid = `<path d="M${cx-8} 44 L${cx+8} 44 L${cx+8} ${cx<50?50:46} L${cx-8} ${cx<50?46:50}Z" fill="${skin}"/>`;
      return e + lid + lidTop + `<path d="M${cx-6} 60 Q${cx} 63 ${cx+6} 60" stroke="${skinD}" stroke-width=".7" fill="none"/>`;
    };
    o += eyes(38) + eyes(62);
    const br = {calm:[['M31 44 Q38 40 45 43','M55 43 Q62 40 69 44']],angry:[['M30 41 L46 46','M70 41 L54 46']],happy:[['M31 41 Q38 36 45 40','M55 40 Q62 36 69 41']],sad:[['M31 46 L45 41','M69 46 L55 41']]}[s.ex]||[['M31 44 Q38 40 45 43','M55 43 Q62 40 69 44']];
    o += `<path d="${br[0][0]}" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="${br[0][1]}" stroke="${dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    o += `<path d="M50 60 Q48.6 64.5 51.4 66" stroke="${skinD}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    const mouth = {calm:'M44 72 Q50 74.4 56 72',angry:'M43 74 Q50 69 57 74',happy:'M42 70 Q50 80 58 70 Q50 74 42 70Z',sad:'M44 75 Q50 70.6 56 75'}[s.ex]||'M44 72 Q50 74.4 56 72';
    o += s.ex==='happy' ? `<path d="${mouth}" fill="#8a2a34" stroke="#6a1a26" stroke-width="1" stroke-linejoin="round"/><path d="M45 72 Q50 74 55 72" stroke="#fff" stroke-width="1.3" fill="none"/>` : `<path d="${mouth}" stroke="#7a2a30" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if(has('fangs')) o += `<path d="M44.6 73 l1.6 4.4 l1.8 -4 M52 73.6 l1.6 4 l1.8 -4.4" fill="#fff" stroke="#ddd" stroke-width=".5"/>`;
    /* ----- cheveux avant ----- */
    const front = {
      short:`<path d="M22 52 C18 16 40 6 54 8 C76 10 84 30 78 52 C76 38 68 30 58 32 C52 38 44 30 36 34 C28 38 24 44 22 52Z" ${HF}/><path d="M34 30 C40 20 50 16 60 18 M46 34 C52 28 60 28 66 32" stroke="${hi}" stroke-width="1.6" fill="none" opacity=".6"/>`,
      spiky:`<path d="M20 54 L10 26 L28 34 L24 6 L40 24 L48 0 L58 24 L72 4 L72 30 L90 24 L80 54 C74 38 64 34 54 38 C46 32 34 36 28 46Z" ${HF}/><path d="M26 30 L30 18 M50 12 L52 24 M68 14 L66 26" stroke="${hi}" stroke-width="1.6" fill="none" opacity=".6"/>`,
      long:`<path d="M20 54 C16 14 40 6 50 8 C60 6 84 14 80 54 C74 38 62 28 50 36 C38 28 26 38 20 54Z" ${HF}/><path d="M50 36 C46 24 40 18 34 16 M50 36 C54 24 60 18 66 16" stroke="${hi}" stroke-width="1.6" fill="none" opacity=".6"/>`,
      bob:`<path d="M20 50 C18 10 82 10 80 50 L74 42 L68 48 L60 38 L50 48 L40 38 L32 48 L26 42Z" ${HF}/><path d="M32 22 C40 14 60 14 68 22" stroke="${hi}" stroke-width="1.8" fill="none" opacity=".6"/>`,
      pony:`<path d="M22 52 C18 16 40 6 52 8 C74 10 84 30 78 52 C74 38 64 30 54 32 C48 38 40 30 34 34 C28 38 24 44 22 52Z" ${HF}/><path d="M34 30 C42 20 52 16 62 18" stroke="${hi}" stroke-width="1.6" fill="none" opacity=".6"/>`,
      hood:`<path d="M26 52 C22 24 38 14 50 14 C62 14 78 24 74 52 C70 40 62 34 50 36 C38 34 30 40 26 52Z" fill="url(#${id('hr')})" stroke="${dark}" stroke-width=".8"/>`,
      mohawk:`<path d="M42 40 L36 2 C46 -4 54 -4 64 2 L58 40Z" ${HF}/><ellipse cx="50" cy="22" rx="22" ry="8" fill="#ffffff" opacity=".07"/>`,
      none:`<ellipse cx="44" cy="20" rx="10" ry="4" fill="#fff" opacity=".18"/>`
    }[s.hs]||'';
    o += front;
    /* ----- accessoires ----- */
    if(has('horns')) o += `<path d="M30 26 C24 18 24 8 28 2 C32 12 36 18 40 22Z M70 26 C76 18 76 8 72 2 C68 12 64 18 60 22Z" fill="#efe6d2" stroke="#a89a80" stroke-width=".8"/>`;
    if(has('band')) o += `<path d="M22 32 Q50 24 78 32 L78 38 Q50 30 22 38Z" fill="${acc}" stroke="${shade(acc,-.4)}" stroke-width=".7"/>`;
    if(has('scar')) o += `<path d="M62 38 L70 62" stroke="#b04a3a" stroke-width="2" stroke-linecap="round"/><path d="M60 46 L66 44 M64 54 L70 52" stroke="#b04a3a" stroke-width="1"/>`;
    if(has('glasses')) o += `<circle cx="38" cy="53" r="9" fill="#cfe8ff" fill-opacity=".18" stroke="#222" stroke-width="1.6"/><circle cx="62" cy="53" r="9" fill="#cfe8ff" fill-opacity=".18" stroke="#222" stroke-width="1.6"/><path d="M47 52 h6 M29 52 L24 50 M71 52 L76 50" stroke="#222" stroke-width="1.6"/><path d="M32 48 L36 46" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
    if(has('mask')) o += `<path d="M26 56 Q50 46 74 56 Q74 82 50 88 Q26 82 26 56Z" fill="#f4f0e8" stroke="#a22" stroke-width="2"/><path d="M36 68 Q50 76 64 68" stroke="#a22" stroke-width="2" fill="none"/>`;
    if(has('hollowmask')) o += `<path d="M28 32 L44 22 L56 22 L72 32 L74 62 Q50 90 26 62Z" fill="#f7f7f7" stroke="#111" stroke-width="2"/><path d="M36 48 l10 8 M64 48 l-10 8" stroke="#111" stroke-width="3"/><path d="M38 68 l4 9 l4 -9 l4 9 l4 -9 l4 9 l4 -9" stroke="#111" stroke-width="2" fill="none"/><circle cx="40" cy="52" r="2.2" fill="${s.e||'#f33'}"/><circle cx="60" cy="52" r="2.2" fill="${s.e||'#f33'}"/>`;
    if(has('earring')) o += `<circle cx="23.6" cy="61" r="2.2" fill="#ffd35a" stroke="#a87a1a" stroke-width=".6"/>`;
    if(has('cheek')) o += `<path d="M28 62 l4 0 M30 60 l0 4 M68 62 l4 0 M70 60 l0 4" stroke="#e66" stroke-width=".8" opacity=".5"/>`;
    if(has('clover')) o += `<g transform="translate(80 100)" fill="#4aa86a"><circle cx="-3" cy="-3" r="3"/><circle cx="3" cy="-3" r="3"/><circle cx="-3" cy="3" r="3"/><circle cx="3" cy="3" r="3"/></g>`;
    return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
  }
  const Portrait = {fit:null, aura:null, uni:'', base:''};
  /* ---------- Portraits MANGA : traits d'encre, ombres en aplat, trames, grands yeux brillants ---------- */
  function portraitManga(spec){
    const s = Object.assign({s:'#f2cfa8',h:'#222',hs:'short',e:'#6a3a2a',o:'#3a4a6a',x:[],ex:'calm'}, spec||{});
    const k = ++uid, id = n => n+k, has = q => s.x.includes(q);
    let fit = s.fit || Portrait.fit || 'plain';
    if(has('horns')||has('fangs')) fit = 'demon'; if(has('hollowmask')) fit = 'hollow';
    const aura = s.aura || Portrait.aura || s.accent || '#ffffff';
    const INK = '#1b1322', skin = s.s, skinD = shade(skin,-.17), skinDD = shade(skin,-.32), skinL = shade(skin,.28);
    const hair = s.h, hairD = shade(hair,-.45), hairL = shade(hair,.5), hairM = shade(hair,-.2);
    const outf = s.o, outL = shade(outf,.2), outD = shade(outf,-.38), acc = s.accent || '#e8e0d0';
    const eyeC = s.e, eyeD = shade(eyeC,-.55), eyeL = shade(eyeC,.5);
    const ET = s.eyes || (s.ex==='angry' ? 'sharp' : (s.ex==='sad'||s.ex==='happy' ? 'soft' : 'round'));
    const HS = s.hs;
    const st = (c,w,extra)=>`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra||''}`;
    const FACE = 'M24 47 C24 27 36 16 50 16 C64 16 76 27 76 47 C76 60 70 71 62 78 C57 83 53 86 50 86 C47 86 43 83 38 78 C30 71 24 60 24 47Z';
    let o = `<defs>
      <radialGradient id="${id('au')}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${aura}" stop-opacity=".6"/><stop offset=".6" stop-color="${aura}" stop-opacity=".18"/><stop offset="1" stop-color="${aura}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id('hr')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hairL}"/><stop offset=".28" stop-color="${hair}"/><stop offset="1" stop-color="${hairD}"/></linearGradient>
      <linearGradient id="${id('hb')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hairM}"/><stop offset="1" stop-color="${hairD}"/></linearGradient>
      <linearGradient id="${id('ou')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${outL}"/><stop offset="1" stop-color="${outD}"/></linearGradient>
      <linearGradient id="${id('ir')}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${eyeD}"/><stop offset=".5" stop-color="${eyeC}"/><stop offset="1" stop-color="${eyeL}"/></linearGradient>
      <pattern id="${id('tn')}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="1.3" cy="1.3" r=".62" fill="${INK}" opacity=".5"/></pattern>
      <pattern id="${id('ck')}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="4.5" height="4.5" fill="#000" opacity=".5"/><rect x="4.5" y="4.5" width="4.5" height="4.5" fill="#000" opacity=".5"/></pattern>
      <clipPath id="${id('fc')}"><path d="${FACE}"/></clipPath>
      <clipPath id="${id('bd')}"><path d="M2 120 C4 96 24 88 40 84 L50 98 L60 84 C76 88 96 96 98 120Z"/></clipPath>
    </defs>`;
    /* ----- aura + rayons ----- */
    o += `<circle cx="50" cy="58" r="54" fill="url(#${id('au')})"/>`;
    let rays=''; for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, r1=40, r2=58+((i*7)%5)*2; rays+=`<path d="M${50+Math.cos(a)*r1} ${58+Math.sin(a)*r1} L${50+Math.cos(a+.05)*r2} ${58+Math.sin(a+.05)*r2} L${50+Math.cos(a-.05)*r2} ${58+Math.sin(a-.05)*r2}Z"/>`; }
    o += `<g fill="${aura}" opacity=".16">${rays}</g>`;

    /* ----- éléments derrière : cape, arme ----- */
    if(has('cape')) o += `<path d="M-2 120 L4 80 Q50 68 96 80 L102 120Z" fill="${shade(acc,-.45)}" ${st(INK,1.3)}/><path d="M14 84 L10 120 M86 84 L90 120" stroke="${INK}" stroke-width=".7" opacity=".5"/>`;
    if(has('katana')) o += `<g transform="rotate(-16 80 92)"><rect x="76.5" y="56" width="7" height="36" rx="1.6" fill="#2a2432" ${st(INK,1.1)}/><path d="M77 61 L83 66 M77 68 L83 73 M77 75 L83 80 M77 82 L83 87 M83 61 L77 66 M83 68 L77 73 M83 75 L77 80 M83 82 L77 87" stroke="#d8d0c0" stroke-width=".8" opacity=".75"/><ellipse cx="80" cy="93" rx="8.6" ry="2.6" fill="#caa648" ${st(INK,1)}/><rect x="77" y="52" width="6" height="5" rx="1.4" fill="#caa648" ${st(INK,.9)}/></g>`;
    if(has('grimoire')) o += `<g transform="rotate(14 20 82)"><rect x="3" y="62" width="24" height="31" rx="2.4" fill="${shade(acc,-.35)}" ${st(INK,1.2)}/><rect x="25" y="64" width="3" height="27" fill="#efe6c8" ${st(INK,.7)}/><circle cx="14" cy="77" r="6" fill="none" stroke="${acc}" stroke-width="1.2"/><g transform="translate(14 77)" fill="#4aa86a"><circle cx="-1.8" cy="-1.8" r="1.8"/><circle cx="1.8" cy="-1.8" r="1.8"/><circle cx="-1.8" cy="1.8" r="1.8"/><circle cx="1.8" cy="1.8" r="1.8"/></g></g>`;

    /* ----- cheveux arrière ----- */
    const HF = `fill="url(#${id('hr')})" ${st(INK,1.2)}`, HB = `fill="url(#${id('hb')})" ${st(INK,1.2)}`;
    const strands = (d,n)=> `<path d="${d}" fill="none" stroke="${hairD}" stroke-width=".6" opacity=".55"/>`;
    if(HS==='long')  o += `<path d="M18 54 C10 8 90 8 82 54 L94 118 C80 112 70 116 62 120 L38 120 C30 116 20 112 6 118Z" ${HB}/>` + strands('M22 60 L14 112 M30 70 L24 116 M78 60 L86 112 M70 70 L76 116');
    if(HS==='bob')   o += `<path d="M18 52 C14 6 86 6 82 52 L86 90 C74 98 62 90 50 94 C38 90 26 98 14 90Z" ${HB}/>` + strands('M22 60 L18 88 M78 60 L82 88');
    if(HS==='pony')  o += `<path d="M66 18 C98 8 108 62 86 96 C94 64 86 44 68 36Z" ${HB}/><path d="M72 24 C92 26 98 56 88 84" fill="none" stroke="${hairL}" stroke-width="1.6" opacity=".55"/>`;
    if(HS==='hood')  o += `<path d="M4 120 L8 44 C14 0 86 0 92 44 L96 120Z" fill="url(#${id('ou')})" ${st(INK,1.3)}/>`;

    /* ----- corps / tenue ----- */
    const BODY = 'M2 120 C4 96 24 88 40 84 L50 98 L60 84 C76 88 96 96 98 120Z';
    o += `<path d="${BODY}" fill="url(#${id('ou')})" ${st(INK,1.4)}/>`;
    o += `<g clip-path="url(#${id('bd')})"><path d="M60 84 C80 90 96 98 98 120 L72 120 C76 104 72 92 60 84Z" fill="${INK}" opacity=".22"/><path d="M60 84 C80 90 96 98 98 120 L72 120 C76 104 72 92 60 84Z" fill="url(#${id('tn')})" opacity=".5"/>`;
    if(fit==='haori') o += `<rect x="0" y="80" width="100" height="40" fill="url(#${id('ck')})"/>`;
    o += `</g>`;
    if(fit==='haori') o += `<path d="M40 84 L50 104 L60 84 L55 81 L50 90 L45 81Z" fill="#f4efe4" ${st(INK,1)}/><path d="M44 86 L50 100 L56 86Z" fill="#241c2a"/><path d="M34 88 L42 120 M66 88 L58 120" stroke="#f4efe4" stroke-width="2.4"/><path d="M34 88 L42 120 M66 88 L58 120" stroke="${INK}" stroke-width=".6" fill="none" opacity=".6"/>`;
    if(fit==='shihakusho') o += `<path d="M40 84 L50 102 L60 84 L55 81 L50 90 L45 81Z" fill="#f6f4f0" ${st(INK,1)}/><path d="M38 86 L53 114 M62 86 L47 114" stroke="#f6f4f0" stroke-width="2.6"/><path d="M38 86 L53 114 M62 86 L47 114" stroke="${INK}" stroke-width=".6" opacity=".6"/><g clip-path="url(#${id('bd')})"><path d="M0 106 Q50 112 100 106 L100 114 Q50 120 0 114Z" fill="${acc}" ${st(INK,.9)} opacity=".95"/></g>`;
    if(fit==='robe') o += `<path d="M34 86 L50 98 L66 86 L72 94 L50 110 L28 94Z" fill="#efe6c8" ${st(INK,1)}/><path d="M4 118 C6 96 24 88 40 84 M96 118 C94 96 76 88 60 84" stroke="${acc}" stroke-width="2.4" fill="none"/><circle cx="50" cy="99" r="4.6" fill="${acc}" ${st(INK,.9)}/><g transform="translate(50 99)" fill="#2a8a4a"><circle cx="-1.5" cy="-1.5" r="1.5"/><circle cx="1.5" cy="-1.5" r="1.5"/><circle cx="-1.5" cy="1.5" r="1.5"/><circle cx="1.5" cy="1.5" r="1.5"/></g>`;
    if(fit==='jersey') o += `<path d="M38 84 Q50 104 62 84 L58 83 Q50 94 42 83Z" fill="${acc}" ${st(INK,.9)}/><path d="M6 108 C10 98 22 92 30 89 L32 94 C24 97 14 102 10 110Z M94 108 C90 98 78 92 70 89 L68 94 C76 97 86 102 90 110Z" fill="${acc}" opacity=".95"/><text x="50" y="116" font-family="Orbitron,Arial,sans-serif" font-weight="900" font-size="15" text-anchor="middle" fill="#fff" stroke="${INK}" stroke-width=".5" opacity=".95">${s.num||'9'}</text>`;
    if(fit==='demon') o += `<path d="M30 92 L26 120 M44 96 L42 120 M58 96 L60 120 M72 92 L76 120" stroke="${INK}" stroke-width="1.4"/><path d="M36 86 C40 100 44 108 50 120 M64 86 C60 100 56 108 50 120" stroke="${eyeC}" stroke-width="1.2" opacity=".85" fill="none"/>`;
    if(fit==='hollow') o = o.replace(`fill="url(#${id('ou')})" ${st(INK,1.4)}/>`,`fill="#f4f4f7" ${st(INK,1.4)}/>`) + `<path d="M40 90 L44 120 M60 90 L56 120 M50 98 L50 120" stroke="${INK}" stroke-width="1.4"/><circle cx="50" cy="108" r="4.4" fill="${INK}"/>`;
    if(has('scarf')) o += `<path d="M34 78 Q50 94 66 78 L69 87 Q50 104 31 87Z" fill="${acc}" ${st(INK,1.2)}/><path d="M36 92 L30 116 L42 110Z" fill="${shade(acc,-.2)}" ${st(INK,1)}/>`;

    /* ----- cou, oreilles ----- */
    o += `<path d="M42 72 L42 88 Q50 97 58 88 L58 72Z" fill="${skin}" ${st(INK,1.1)}/><path d="M42 72 L42 82 Q50 90 58 82 L58 72Z" fill="${skinDD}" opacity=".85"/>`;
    o += `<path d="M24.5 51 C19 49 19 60 25 62Z" fill="${skin}" ${st(INK,1)}/><path d="M75.5 51 C81 49 81 60 75 62Z" fill="${skin}" ${st(INK,1)}/><path d="M22.5 53 Q21.5 56 24 58 M77.5 53 Q78.5 56 76 58" fill="none" stroke="${skinDD}" stroke-width=".8"/>`;
    /* ----- visage + ombres ----- */
    o += `<path d="${FACE}" fill="${skin}" ${st(INK,1.5)}/>`;
    o += `<g clip-path="url(#${id('fc')})">
      <path d="M66 36 C74 46 72 66 54 86 L80 90 L82 30Z" fill="${skinD}"/>
      <path d="M66 36 C74 46 72 66 54 86 L80 90 L82 30Z" fill="url(#${id('tn')})" opacity=".55"/>
      <path d="M24 70 C34 82 44 82 50 80 L50 90 L20 90Z" fill="${skinD}" opacity=".6"/>
      <ellipse cx="38" cy="30" rx="9" ry="3.2" fill="#fff" opacity=".12"/>
    </g>`;
    /* joues + hachures de rougeur manga */
    if(!has('hollowmask')){
      o += `<ellipse cx="32" cy="65" rx="6.4" ry="3.6" fill="#ff6f86" opacity=".3"/><ellipse cx="68" cy="65" rx="6.4" ry="3.6" fill="#ff6f86" opacity=".3"/>`;
      if(s.ex==='happy'||has('cheek')) o += `<path d="M28 62 l2 3 M31 61.5 l2 3 M34 61 l2 3 M64 61 l2 3 M67 61.5 l2 3 M70 62 l2 3" stroke="#e8506a" stroke-width=".7" stroke-linecap="round" opacity=".8"/>`;
    }
    /* ----- yeux ----- */
    const eye = sd => {
      const cx = 50+sd*12, cy = 54, inn = cx-sd*7.4, out = cx+sd*8.2;
      const oy = ET==='sharp' ? -5.2 : (ET==='soft' ? .6 : -2.6);
      const up = ET==='sharp' ? [-6.2,-7.2] : [-8.2,-8.8];
      const upper = `M${inn} ${cy+1} C${cx-sd*3.5} ${cy+up[0]} ${cx+sd*3.5} ${cy+up[1]} ${out} ${cy+oy}`;
      const shape = upper + ` C${cx+sd*4} ${cy+8} ${cx-sd*3} ${cy+8.4} ${inn} ${cy+1}Z`;
      if(s.ex==='happy') return `<path d="M${inn+sd*0.5} ${cy+3} Q${cx} ${cy-6.4} ${out} ${cy+2.6}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M${out} ${cy+2.6} Q${out+sd*2} ${cy+1} ${out+sd*3.4} ${cy-1.2}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>`;
      const slit = has('slit');
      let e = `<clipPath id="${id('e'+sd)}"><path d="${shape}"/></clipPath><path d="${shape}" fill="#fbfbff"/>`;
      e += `<g clip-path="url(#${id('e'+sd)})"><path d="${shape}" fill="${skinDD}" opacity=".25"/>`;
      e += `<ellipse cx="${cx+sd*.4}" cy="${cy+.6}" rx="${slit?5.8:5.5}" ry="7.2" fill="url(#${id('ir')})" stroke="${eyeD}" stroke-width=".7"/>`;
      e += slit ? `<ellipse cx="${cx+sd*.4}" cy="${cy+.6}" rx="1.1" ry="6.4" fill="#0c0912"/>` : `<ellipse cx="${cx+sd*.4}" cy="${cy+.8}" rx="2.5" ry="3.9" fill="#0c0912"/>`;
      e += `<ellipse cx="${cx-1.6}" cy="${cy-2.6}" rx="2" ry="2.3" fill="#fff"/><circle cx="${cx+2}" cy="${cy+3.6}" r=".95" fill="#fff" opacity=".9"/><path d="M${cx-4} ${cy+5.6} Q${cx} ${cy+7.6} ${cx+4} ${cy+5.6}" fill="none" stroke="${eyeL}" stroke-width=".8" opacity=".8"/>`;
      e += `<path d="M${inn-sd} ${cy-6} Q${cx} ${cy-5} ${out+sd} ${cy-6} L${out+sd} ${cy-9} L${inn-sd} ${cy-9}Z" fill="#000" opacity=".16"/></g>`;
      /* paupière selon l'expression */
      let lid = upper;
      if(s.ex==='angry'){ e += `<path d="M${cx-sd*10} ${cy-1} L${cx+sd*10} ${cy-9.5} L${cx+sd*10} ${cy-13} L${cx-sd*10} ${cy-13}Z" fill="${skin}"/>`; lid = `M${cx-sd*8} ${cy-.4} L${out} ${cy-6.6}`; }
      if(s.ex==='sad'){ e += `<path d="M${cx-sd*10} ${cy-8.5} L${cx+sd*10} ${cy-.8} L${cx+sd*10} ${cy-13} L${cx-sd*10} ${cy-13}Z" fill="${skin}"/>`; lid = `M${cx-sd*8} ${cy-6.8} L${out} ${cy-.4}`; }
      e += `<path d="${lid}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
      e += `<path d="M${out} ${cy+oy-(s.ex==='angry'?6:0)} Q${out+sd*2.4} ${cy+oy-.6-(s.ex==='angry'?6:0)} ${out+sd*4} ${cy+oy-3.2-(s.ex==='angry'?5:0)}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>`;
      e += `<path d="M${inn+sd*1.5} ${cy+4} C${cx-sd*2} ${cy+8} ${cx+sd*3} ${cy+8} ${cx+sd*6} ${cy+4.6}" fill="none" stroke="${INK}" stroke-width=".55" opacity=".55"/>`;
      e += `<path d="M${inn+sd*1.5} ${cy-9.6} Q${cx} ${cy-12} ${out-sd} ${cy-8}" fill="none" stroke="${skinDD}" stroke-width=".7" opacity=".6"/>`;
      return e;
    };
    if(!has('hollowmask')){
      o += eye(-1)+eye(1);
      /* sourcils effilés */
      const br = {calm:['M29 44.4 Q38 40 46.5 43.4 Q38 42 29 45.2Z','M71 44.4 Q62 40 53.5 43.4 Q62 42 71 45.2Z'],
                  angry:['M29 40.4 L46.5 46.6 L46 44.6 L29 41.8Z','M71 40.4 L53.5 46.6 L54 44.6 L71 41.8Z'],
                  happy:['M29 42.4 Q38 36 46.5 41 Q38 39.6 29 43.6Z','M71 42.4 Q62 36 53.5 41 Q62 39.6 71 43.6Z'],
                  sad:['M29 46.6 L46.5 40.6 L46 42.8 L29 47.6Z','M71 46.6 L53.5 40.6 L54 42.8 L71 47.6Z']}[s.ex]||[];
      br.forEach(d=> o += `<path d="${d}" fill="${hairD}" stroke="${hairD}" stroke-width=".6" stroke-linejoin="round"/>`);
      o += `<path d="M50.6 61.6 Q49 65.4 52 66.6" fill="none" stroke="${skinDD}" stroke-width="1.3" stroke-linecap="round"/>`;
      const M = {calm:`<path d="M45 72.6 Q50 75 55 72.6" fill="none" stroke="#7a2a34" stroke-width="1.5" stroke-linecap="round"/>`,
        angry:`<path d="M43.6 75 Q50 70.4 56.4 75" fill="none" stroke="#7a2a34" stroke-width="1.6" stroke-linecap="round"/><path d="M46.4 73 L47.4 74.4 M49 72.2 L49.4 73.8 M53.6 73 L52.6 74.4" stroke="#fff" stroke-width=".9"/>`,
        happy:`<path d="M42.6 69.6 Q50 80 57.4 69.6 Q50 72.8 42.6 69.6Z" fill="#8a2a38" ${st(INK,1)}/><path d="M44.4 70.2 Q50 72.6 55.6 70.2 L55 71.8 Q50 74 45 71.8Z" fill="#fff"/><path d="M46 76 Q50 73.6 54 76" fill="#e8607a"/>`,
        sad:`<path d="M45 75.6 Q50 71.6 55 75.6" fill="none" stroke="#7a2a34" stroke-width="1.5" stroke-linecap="round"/>`}[s.ex]||'';
      o += M;
      if(has('fangs')) o += `<path d="M45.2 73.4 l1.7 4.6 l1.9 -4.2 M52.2 73.6 l1.7 4.2 l1.9 -4.6" fill="#fff" ${st(INK,.8)}/>`;
    }

    /* ----- cheveux avant ----- */
    const FRONT = {
      short:`<path d="M20 55 C16 18 40 4 54 6 C78 9 86 30 80 55 C79 44 74 36 68 32 L65 42 L59 30 L53 43 L46 30 L41 41 L35 32 C27 37 22 45 20 55Z" ${HF}/>`,
      spiky:`<path d="M18 57 L9 33 L24 38 L14 12 L33 27 L33 0 L46 22 L55 -3 L62 22 L77 3 L75 28 L92 19 L82 57 C78 43 71 34 63 36 L59 48 L53 33 L48 48 L43 34 C34 37 26 43 18 57Z" ${HF}/>`,
      long:`<path d="M18 58 C12 14 38 4 50 6 C62 4 88 14 82 58 C78 42 68 31 54 30 C50 40 44 48 38 52 C32 36 26 40 18 58Z" ${HF}/>`,
      bob:`<path d="M19 54 C15 8 85 8 81 54 L76 46 L70 53 L63 40 L56 52 L50 41 L44 52 L37 40 L30 53 L24 46Z" ${HF}/>`,
      pony:`<path d="M20 55 C16 18 40 4 52 6 C76 8 86 30 80 55 C79 44 73 36 66 32 L62 42 L56 30 L50 43 L43 30 L38 41 L32 32 C26 37 22 45 20 55Z" ${HF}/>`,
      mohawk:`<path d="M38 40 L34 8 Q50 -4 66 8 L62 40 Q50 30 38 40Z" ${HF}/><path d="M22 34 C26 22 38 18 38 18 L38 40 C30 42 24 40 22 34Z M78 34 C74 22 62 18 62 18 L62 40 C70 42 76 40 78 34Z" fill="url(#${id('tn')})" opacity=".55"/>`,
      hood:`<path d="M24 56 C18 20 38 10 50 10 C62 10 82 20 76 56 C72 42 64 36 50 38 C36 36 28 42 24 56Z" fill="url(#${id('ou')})" ${st(INK,1.3)}/>`,
      none:''
    }[HS]||'';
    o += FRONT;
    /* mèches latérales qui encadrent le visage */
    if(HS==='long') o += `<path d="M18 58 C16 80 12 100 8 116 C22 104 26 84 27 62 Z M82 58 C84 80 88 100 92 116 C78 104 74 84 73 62Z" ${HF}/>`;
    if(HS==='bob')  o += `<path d="M19 52 L17 86 C22 90 26 88 27 84 L26 56Z M81 52 L83 86 C78 90 74 88 73 84 L74 56Z" ${HF}/>`;
    if(HS==='short'||HS==='pony') o += `<path d="M21 52 L20 70 L28 56Z M79 52 L80 70 L72 56Z" fill="${hairM}" ${st(INK,1)}/>`;
    if(HS==='spiky') o += `<path d="M20 52 L18 68 L27 55Z M80 52 L82 68 L73 55Z" fill="${hairM}" ${st(INK,1)}/>`;
    /* reflets (anneau d'ange) + mèches */
    if(HS!=='none' && HS!=='hood'){
      const cx0 = HS==='spiky'?24:28;
      o += `<path d="M${cx0} 26 C36 14 58 10 70 20" fill="none" stroke="${hairL}" stroke-width="3.2" stroke-linecap="round" opacity=".85"/><path d="M${cx0+6} 32 C40 24 52 22 60 26" fill="none" stroke="${hairL}" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>`;
      if(HS==='short'||HS==='pony'||HS==='long'||HS==='bob') o += strands('M50 8 C46 20 40 28 36 36 M50 8 C54 20 58 26 62 34 M50 8 C40 14 30 24 24 40 M50 8 C60 12 72 22 78 40');
    }
    if(HS==='none') o += `<ellipse cx="42" cy="24" rx="11" ry="4" fill="#fff" opacity=".3" transform="rotate(-14 42 24)"/>`;
    if(has('ahoge')) o += `<path d="M50 10 C46 0 54 -4 58 2 C54 -1 50 3 52 10Z" ${HF}/>`;
    if(has('ribbon')) o += `<g transform="translate(70 24)"><path d="M0 0 L-9 -6 L-9 7Z M0 0 L9 -6 L9 7Z" fill="${acc}" ${st(INK,1)}/><circle r="2.3" fill="${shade(acc,-.3)}" ${st(INK,.8)}/></g>`;
    if(HS==='hood') o += '';

    /* ----- accessoires ----- */
    if(has('horns')) o += `<path d="M30 28 C22 18 22 8 27 1 C31 12 36 19 41 24Z M70 28 C78 18 78 8 73 1 C69 12 64 19 59 24Z" fill="#f1e8d2" ${st(INK,1.2)}/><path d="M27 3 C26 12 30 19 34 22 M73 3 C74 12 70 19 66 22" fill="none" stroke="#b8a888" stroke-width="1"/>`;
    if(has('band'))  o += `<path d="M21 34 Q50 24 79 34 L79 41 Q50 31 21 41Z" fill="${acc}" ${st(INK,1.2)}/><path d="M79 36 L93 40 L88 48Z" fill="${shade(acc,-.2)}" ${st(INK,1)}/>`;
    if(has('scar'))  o += `<path d="M62 37 L70 63" stroke="#b04a3a" stroke-width="2.2" stroke-linecap="round"/><path d="M59.4 46 L65.6 43.6 M63.6 55 L69.6 52.6" stroke="#b04a3a" stroke-width="1.1" stroke-linecap="round"/>`;
    if(has('bandage')) o += `<path d="M64 62 L72 58 L74 64 L66 68Z" fill="#f4efe4" ${st(INK,.9)}/><path d="M68 60 L70 66" stroke="#c9c0ae" stroke-width=".7"/>`;
    if(has('glasses')) o += `<rect x="28.5" y="46.4" width="17.4" height="15" rx="6" fill="#cfe8ff" fill-opacity=".2" ${st(INK,1.6)}/><rect x="54.1" y="46.4" width="17.4" height="15" rx="6" fill="#cfe8ff" fill-opacity=".2" ${st(INK,1.6)}/><path d="M45.9 52 Q50 50 54.1 52 M28.5 52 L24 50 M71.5 52 L76 50" fill="none" ${st(INK,1.5)}/><path d="M32 50 L36 48 M58 50 L62 48" stroke="#fff" stroke-width="1.3" opacity=".8" stroke-linecap="round"/>`;
    if(has('mask'))  o += `<path d="M26 58 Q50 48 74 58 Q74 82 50 88 Q26 82 26 58Z" fill="#f4f0e8" ${st('#a22',2)}/><path d="M36 70 Q50 78 64 70" fill="none" stroke="#a22" stroke-width="2"/>`;
    if(has('hollowmask')) o += `<path d="M27 34 L44 22 L56 22 L73 34 L75 64 Q50 94 25 64Z" fill="#f8f8fb" ${st(INK,2)}/><path d="M64 36 L74 36 L75 64 Q66 80 58 86 Q70 64 64 36Z" fill="${INK}" opacity=".16"/><path d="M50 24 L48 38 L52 44" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M33 52 Q40 47 47 55 Q40 60 33 52Z M67 52 Q60 47 53 55 Q60 60 67 52Z" fill="${INK}"/><circle cx="41" cy="54" r="2.5" fill="${eyeC}"/><circle cx="59" cy="54" r="2.5" fill="${eyeC}"/><path d="M37 70 l4 9 l4 -9 l4 9 l4 -9 l4 9 l4 -9" fill="none" stroke="${INK}" stroke-width="2"/><path d="M44 22 L50 1 L56 22Z" fill="#f8f8fb" ${st(INK,1.4)}/>`;
    if(has('earring')) o += `<circle cx="22.6" cy="62" r="2.3" fill="#ffd35a" ${st('#a87a1a',.8)}/>`;
    if(has('clover')) o += `<g transform="translate(80 102)" fill="#4aa86a" ${st(INK,.7)}><circle cx="-3" cy="-3" r="3"/><circle cx="3" cy="-3" r="3"/><circle cx="-3" cy="3" r="3"/><circle cx="3" cy="3" r="3"/></g>`;
    return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
  }

  /* ---------- Portraits en PIXEL ART (sprite 50×60 généré par code, affiché en pixels nets) ---------- */
  const PX = (()=>{
    const W = 50, H = 60;
    const hx = h => { h=(h||'#888').replace('#',''); if(h.length===3) h=h.split('').map(c=>c+c).join(''); return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]; };
    const mix = (a,b,t) => a.map((v,i)=>Math.round(v+(b[i]-v)*t));
    const sh  = (c,t) => mix(c,[34,18,66],t);       /* ombre teintée violet (esprit pixel art) */
    const hi  = (c,t) => mix(c,[255,244,214],t);    /* lumière chaude */
    const OUT = [22,14,30];
    const BAYER = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
    const DIG = {0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'};
    const cache = new Map();

    function render(spec, cfg){
      const s = Object.assign({s:'#f2cfa8',h:'#222',hs:'short',e:'#6a3a2a',o:'#3a4a6a',x:[],ex:'calm'}, spec||{});
      const has = q => s.x.includes(q);
      let fit = s.fit || cfg.fit || 'plain';
      if(has('horns')||has('fangs')) fit='demon'; if(has('hollowmask')) fit='hollow';
      const aura = hx(s.aura || cfg.aura || s.accent || '#ffffff');
      const skin = hx(s.s), hair = hx(s.h), eye = hx(s.e), outf = hx(s.o), acc = hx(s.accent||'#e8e0d0');
      const skinD = sh(skin,.28), skinL = hi(skin,.3), skinDD = sh(skin,.5);
      const B = new Array(W*H).fill(null);
      const inb = (x,y)=> x>=0&&y>=0&&x<W&&y<H;
      const set = (x,y,c)=>{ x=Math.round(x); y=Math.round(y); if(inb(x,y)) B[y*W+x]=c; };
      const get = (x,y)=> inb(x,y)?B[y*W+x]:null;
      const each = (x0,y0,x1,y1,fn)=>{ for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const c=fn(x,y); if(c) set(x,y,c); } };
      const tri = (p,q,r,c)=>{ const xs=[p[0],q[0],r[0]], ys=[p[1],q[1],r[1]]; each(Math.floor(Math.min(...xs)),Math.floor(Math.min(...ys)),Math.ceil(Math.max(...xs)),Math.ceil(Math.max(...ys),),(x,y)=>{
        const d=(q[1]-r[1])*(p[0]-r[0])+(r[0]-q[0])*(p[1]-r[1]); const a=((q[1]-r[1])*(x-r[0])+(r[0]-q[0])*(y-r[1]))/d, b=((r[1]-p[1])*(x-r[0])+(p[0]-r[0])*(y-r[1]))/d, g=1-a-b; return (a>=-.02&&b>=-.02&&g>=-.02)? (typeof c==='function'?c(x,y):c):null; }); };
      const line = (x0,y0,x1,y1,c)=>{ const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0)); for(let i=0;i<=n;i++){ const t=n?i/n:0; set(x0+(x1-x0)*t,y0+(y1-y0)*t,c); } };

      /* ---- géométrie du visage ---- */
      const CX = 25;
      const faceHW = y => { if(y<8||y>43) return -1; if(y<=26){ const t=(26-y)/18; return 13*Math.sqrt(Math.max(0,1-t*t)); } const t=(y-26)/17; return 13*Math.sqrt(Math.max(0,1-t*t))*(1-.2*t); };
      const inFace = (x,y)=> Math.abs(x-CX+.0)<=faceHW(y);
      const inCap = (x,y)=>{ const dx=(x-CX)/16.2, dy=(y-18)/14.4; return dx*dx+dy*dy<=1; };

      /* ---- cheveux : profils de frange ---- */
      const HS = s.hs;
      const hairline = x=>{
        const d=Math.abs(x-CX);
        switch(HS){
          case 'spiky': { const k=((x+3)%6+6)%6; const tooth=Math.abs(k-3)/3; return 12+tooth*8+(d>10?3:0); }
          case 'long': case 'pony': return 14+(x<CX?(CX-x)*.42:(x-CX)*.34)+((x>=22&&x<=27)?2.5:0);
          case 'bob': return 17+((x*5)%3===0?1:0)+(d>11?3:0);
          case 'mohawk': return 10;
          case 'hood': return 15+d*.3;
          default: return 15+(x<CX?(CX-x)*.38:(x-CX)*.3)+((x>=21&&x<=26)?3:0)+(d>11?4:0);
        }
      };
      const hairTone = (x,y,hl,back)=>{
        let c = hair;
        if(back) return sh(hair,.28);
        if(((x*2+y)%7)===0) c = sh(c,.16);
        if(y>=hl-1.2) c = sh(c,.34);
        else if(x>34) c = sh(c,.22);
        if(Math.abs(y-(8.5+.3*Math.abs(x-18)))<1.1 && x<33 && y<hl-2) c = hi(hair,.5);
        else if(((x*3+y*2)%11)===0 && y<hl-3 && x<30) c = hi(hair,.28);
        return c;
      };

      /* ---- aura (fond) : plus tard dans les cases vides ---- */

      /* ---- cheveux arrière ---- */
      if(HS==='long') each(8,12,42,58,(x,y)=>{ const hw = 17-Math.max(0,(y-40))*.15; if(Math.abs(x-CX)<=hw && !(inFace(x,y)) ) return hairTone(x,y,0,true); if(y<=16 && inCap(x,y)) return hairTone(x,y,0,true); return null; });
      if(HS==='bob')  each(8,12,42,42,(x,y)=>{ const hw=16.5-Math.max(0,(y-36))*.9; if(Math.abs(x-CX)<=hw && !inFace(x,y)) return hairTone(x,y,0,true); if(y<=16&&inCap(x,y)) return hairTone(x,y,0,true); return null; });
      if(HS==='pony'){ each(34,10,48,46,(x,y)=>{ const cx=42+Math.sin((y-10)/36*Math.PI)*3, rx=3.6+Math.sin((y-10)/36*Math.PI)*2.4; return (Math.abs(x-cx)<=rx && !inFace(x,y))? hairTone(x,y,0,true):null; }); }
      if(HS==='hood') each(6,8,44,58,(x,y)=>{ const dx=(x-CX)/19.5, dy=(y-24)/20; if(dx*dx+dy*dy<=1 || (y>24&&Math.abs(x-CX)<=19.5-(y-24)*.05)) return (x>31)?sh(outf,.32):hi(outf,.08); return null; });

      /* ---- corps / tenue ---- */
      const bodyHW = y => Math.min(23.5, 5+Math.pow(Math.max(0,y-42),.9)*2.25);
      const inBody = (x,y)=> y>=43 && Math.abs(x-CX)<=bodyHW(y);
      each(0,43,W-1,H-1,(x,y)=>{
        if(!inBody(x,y)) return null;
        let c = outf;
        const sideShade = x>CX+6, light = x<CX-8;
        if(fit==='haori'){ const chk=(((x>>1)+(y>>1))&1); c = chk? sh(outf,.5) : outf; }
        if(fit==='hollow') c=[236,236,240];
        if(fit==='demon') c = sh(outf,.2);
        if(sideShade) c = sh(c,.22); else if(light) c = hi(c,.1);
        return c; });
      /* ouverture du col + détails */
      const vOpen = (y)=> y>=44 && y<=50 ? Math.max(0,(51-y)*.55) : -1;
      if(fit==='haori'||fit==='shihakusho'||fit==='demon'){
        each(18,43,32,52,(x,y)=>{ const v=vOpen(y); if(v<0) return null; const d=Math.abs(x-CX); if(d<=v) return (fit==='demon')?sh(skin,.1):skinD; if(d<=v+1.6 && fit!=='demon') return [244,240,230]; return null; });
        if(fit==='shihakusho') each(10,54,40,56,(x,y)=> inBody(x,y)? (y===55?sh(acc,.1):acc):null);
        if(fit==='haori') { each(12,44,38,59,(x,y)=>{ const d=Math.abs(x-CX); if(!inBody(x,y)) return null; if(y>=51 && Math.abs(d-(5+(y-51)*.55))<.7) return [236,232,220]; return null; }); }
        if(fit==='demon') { line(19,52,17,59,sh(eye,.1)); line(31,52,33,59,sh(eye,.1)); line(25,52,25,59,sh(eye,.35)); }
      }
      if(fit==='robe'){
        each(10,43,40,59,(x,y)=>{ if(!inBody(x,y)) return null; const d=Math.abs(x-CX); const edge=bodyHW(y)-d; if(edge<1.1) return acc; if(d<=Math.max(0,(52-y))*.5+1.2 && y<53) return [239,230,200]; return null; });
        each(23,48,27,52,(x,y)=>{ const dx=x-25,dy=y-50; if(dx*dx+dy*dy<=5.2) return acc; return null; });
        set(24,49,[60,170,90]);set(26,49,[60,170,90]);set(24,51,[60,170,90]);set(26,51,[60,170,90]);set(25,50,[40,120,60]);
      }
      if(fit==='jersey'){
        each(10,43,40,59,(x,y)=>{ if(!inBody(x,y)) return null; const d=Math.abs(x-CX); if(y<=48 && d<=Math.max(0,(49-y))*.6+1 ) return skinD; if(y<=48 && d<=Math.max(0,(49-y))*.6+2.4) return acc; if(d>=12 && y>=48 && y<=49) return acc; if(d>=12 && y>=51 && y<=51) return acc; return null; });
        const n = String(((s.num||9)%100)); const ds=n.split(''); const wTot=ds.length*4-1; const x0=Math.round(CX-wTot/2);
        ds.forEach((dg,i)=>{ const pat=DIG[dg]; for(let r=0;r<5;r++) for(let q=0;q<3;q++) if(pat[r*3+q]==='1') set(x0+i*4+q,53+r,[246,246,250]); });
      }
      if(fit==='hollow'){ each(18,46,32,59,(x,y)=>{ if(!inBody(x,y)) return null; if(x===CX-4||x===CX+4) return [20,20,26]; if(y===47&&Math.abs(x-CX)<=3) return [20,20,26]; return null; }); each(23,54,27,58,(x,y)=>{ const dx=x-25,dy=y-56; return dx*dx+dy*dy<=4.5?[18,18,24]:null; }); }

      /* ---- cou ---- */
      each(21,39,29,46,(x,y)=>{ if(!(Math.abs(x-CX)<=3.6)) return null; if(get(x,y) && y>=44 && fit!=='plain' && inBody(x,y) && y>=45) return null; return y<=42? skinDD : (x>CX+1? skinD:skin); });

      /* ---- oreilles ---- */
      [[11,29],[38,29]].forEach(([x,y])=>{ for(let i=0;i<4;i++){ set(x,y+i,i===0?skinL:skin); set(x+(x<25?-1:1),y+1+(i%2),skinD); } });

      /* ---- visage ---- */
      each(10,7,40,44,(x,y)=>{ if(!inFace(x,y)) return null; const hw=faceHW(y), u=(x-CX)/Math.max(1,hw);
        let c = skin;
        if(u>.6 || (y>38 && u>.1)) c = skinD;
        if(y>=40 && Math.abs(u)<.5) c = skinD;
        if(u<-.5 && y>14 && y<33 && ((x+y)%2===0)) c = skinL;
        return c; });
      /* joues */
      const bl = mix(skin,[255,96,120],.42);
      [[14,31],[15,31],[34,31],[35,31],[14,32],[35,32]].forEach(([x,y])=>{ if(!has('hollowmask')) set(x,y,bl); });

      /* ---- yeux ---- */
      const DK = [26,20,34];
      const drawEye = (ex,ey,side)=>{
        if(s.ex==='happy'){ set(ex,ey+2,DK);set(ex+1,ey+1,DK);set(ex+2,ey+1,DK);set(ex+3,ey+1,DK);set(ex+4,ey+2,DK); set(ex+1,ey+2,sh(skin,.35));set(ex+3,ey+2,sh(skin,.35)); return; }
        for(let i=0;i<5;i++) set(ex+i,ey,DK);                     /* paupière */
        set(side<0?ex-1:ex+5,ey+1,DK);                            /* cil externe */
        const slit = has('slit'), irL=hi(eye,.42), irM=eye, irD=sh(eye,.4);
        for(let r=1;r<=4;r++) for(let q=0;q<5;q++){
          const edge=(q===0||q===4); let c = edge? [238,238,244] : (r===1?irL:(r===4?irD:irM));
          if(slit && !edge) c = r===1?hi(eye,.7):hi(eye,.55);
          set(ex+q,ey+r,c); }
        if(slit){ for(let r=1;r<=4;r++) set(ex+2,ey+r,[10,8,14]); }
        else { set(ex+2,ey+2,[10,8,14]); set(ex+2,ey+3,[10,8,14]); set(ex+1,ey+1,[255,255,255]); set(ex+3,ey+4,hi(eye,.6)); }
        if(s.ex==='angry'){ const inner = side<0? 4:0; for(let q=0;q<5;q++){ const dd = side<0? q : 4-q; if(dd>=2) set(ex+q,ey+1,skin); if(dd>=3) set(ex+q,ey+2,sh(skin,.1)); } set(ex+(side<0?4:0),ey+1,skin); set(ex+(side<0?4:0),ey,skinD); set(ex+(side<0?3:1),ey,DK); }
        if(s.ex==='sad'){ for(let q=0;q<5;q++){ const dd = side<0? 4-q : q; if(dd>=3) set(ex+q,ey+1,skin); } }
      };
      if(!has('hollowmask')){
        drawEye(16,24,-1); drawEye(30,24,1);
        /* sourcils */
        const bc = sh(hair,.1);
        if(s.ex==='angry'){ line(15,20,20,22,bc); line(35,20,30,22,bc); line(15,21,20,23,bc); line(35,21,30,23,bc); }
        else if(s.ex==='sad'){ line(15,22,20,20,bc); line(35,22,30,20,bc); }
        else if(s.ex==='happy'){ line(15,21,20,19,bc); line(35,21,30,19,bc); }
        else { line(15,21,20,20,bc); line(35,21,30,20,bc); }
        /* nez + bouche */
        set(25,30,skinD); set(25,31,skinDD); set(24,31,skinD);
        const mc=[122,40,52];
        if(s.ex==='happy'){ line(21,35,29,35,mc); set(22,36,mc);set(23,37,mc);set(24,37,[240,240,240]);set(25,37,[240,240,240]);set(26,37,[240,240,240]);set(27,36,mc);set(28,36,mc); set(21,36,mc);set(23,36,[170,50,64]);set(24,36,[170,50,64]);set(25,36,[170,50,64]);set(26,36,[170,50,64]); set(27,35,mc); }
        else if(s.ex==='angry'){ line(22,36,28,36,mc); set(21,37,mc); set(29,37,mc); }
        else if(s.ex==='sad'){ line(22,36,28,36,mc); set(21,37,mc); set(29,37,mc); set(21,36,skin); set(29,36,skin); line(22,37,28,37,sh(skin,.35)); set(21,37,skin);set(29,37,skin); }
        else { line(22,36,28,36,mc); set(21,35,skinD); set(29,35,skinD); }
        if(has('fangs')){ set(23,37,[250,250,250]); set(23,38,[250,250,250]); set(27,37,[250,250,250]); set(27,38,[250,250,250]); }
      }

      /* ---- cheveux avant ---- */
      if(HS!=='none' && HS!=='mohawk'){
        each(8,0,42,34,(x,y)=>{
          if(!inCap(x,y)) return null;
          const hl = hairline(x);
          if(y>hl) return null;
          return hairTone(x,y,hl,false); });
      }
      if(HS==='spiky'){
        const T=[[[10,15],[15,12],[7,4]],[[13,12],[20,10],[14,-1]],[[19,10],[27,10],[24,-3]],[[26,10],[33,12],[35,-1]],[[32,12],[38,15],[43,4]]];
        T.forEach(([p,q,r])=> tri(p,q,r,(x,y)=> (x>=r[0]+1 && x>CX-2) ? sh(hair,.32) : (((x*2+y)%6===0)?hi(hair,.42):hair)));
        each(11,6,39,16,(x,y)=>{ const hl=hairline(x); if(inCap(x,y) && y<=hl) return hairTone(x,y,hl,false); return null; });
      }
      if(HS==='long'||HS==='bob'||HS==='pony'){ /* mèches latérales devant */
        const yMax = HS==='long'?52:(HS==='bob'?40:30);
        each(8,16,42,yMax,(x,y)=>{ const d=Math.abs(x-CX); if(d>=12.4 && d<=16.6 && y>=17 && !(HS==='long'&&y>30&&d<13.5)) { if(inFace(x,y) && d<12.4) return null; return hairTone(x,y,y,false); } return null; });
      }
      if(HS==='mohawk'){
        each(18,0,32,22,(x,y)=>{ const hw=2.6+Math.max(0,y)*.18; if(Math.abs(x-CX)<=hw && y<=hairline(x)+5) return hairTone(x,y,60,false); return null; });
      }
      if(HS==='hood'){ each(8,8,42,34,(x,y)=>{ if(!inCap(x,y)) return null; if(y>hairline(x)) return null; return (x>31)?sh(outf,.3):hi(outf,.1); }); }
      if(HS==='none'){ each(15,8,22,12,(x,y)=>{ if(inFace(x,y) && ((x+y)%2===0)) return skinL; return null; }); }

      /* ---- accessoires ---- */
      if(has('horns')){
        [[ [14,13],[10,1],[19,9] ],[ [36,13],[40,1],[31,9] ]].forEach(([p,q,r],i)=> tri(p,q,r,(x,y)=> (i===0? x<=p[0]-1 : x>=p[0]) ? [242,234,212] : [190,176,150]));
      }
      if(has('band')){ each(10,15,40,17,(x,y)=>{ const top=15+ (Math.abs(x-CX)>12?1:0); if(y<top||y>17) return null; if(!(inCap(x,y)||inFace(x,y))) return null; return y===17? sh(acc,.35):acc; }); line(40,16,44,19,acc); line(40,17,43,21,sh(acc,.3)); }
      if(has('scar')){ line(31,19,35,29,[176,70,58]); set(30,22,[176,70,58]); set(33,21,[176,70,58]); set(33,26,[176,70,58]);set(36,27,[176,70,58]); }
      if(has('glasses')){ [[15,23],[29,23]].forEach(([gx,gy])=>{ for(let i=0;i<7;i++){ set(gx+i,gy,DK); set(gx+i,gy+6,DK); } for(let j=0;j<7;j++){ set(gx,gy+j,DK); set(gx+6,gy+j,DK); } set(gx+1,gy+1,[200,230,255]); set(gx+2,gy+1,[200,230,255]); }); line(22,26,28,26,DK); line(11,26,15,25,DK); line(41,26,35,25,DK); }
      if(has('earring')){ set(11,33,[255,214,90]); set(11,34,[190,140,40]); }
      if(has('cheek')){ set(14,33,[230,100,100]); set(36,33,[230,100,100]); }
      if(has('clover')){ [[41,52],[43,52],[41,54],[43,54]].forEach(([x,y])=>{ set(x,y,[74,168,106]); set(x+1,y,[74,168,106]); set(x,y+1,[40,120,70]); }); }
      if(has('mask')){ each(12,31,38,43,(x,y)=>{ if(!inFace(x,y)) return null; return y===31||Math.abs(x-CX)>=faceHW(y)-1 ? [170,40,40] : [244,240,232]; }); line(18,37,32,37,[170,40,40]); }
      if(has('hollowmask')){
        each(11,12,39,44,(x,y)=>{ if(!inFace(x,y)&&!(y<22&&inCap(x,y))) return null; if(y<14) return null; const u=(x-CX)/13; return u>.55? [200,200,208]:[248,248,252]; });
        each(15,23,21,29,(x,y)=>{ const dx=(x-18)/3.4, dy=(y-26)/3.4; return dx*dx+dy*dy<=1.1? [12,10,16]:null; });
        each(29,23,35,29,(x,y)=>{ const dx=(x-32)/3.4, dy=(y-26)/3.4; return dx*dx+dy*dy<=1.1? [12,10,16]:null; });
        set(18,26,eye); set(32,26,eye); set(18,25,hi(eye,.5)); set(32,25,hi(eye,.5));
        line(25,14,24,22,[30,26,36]); line(24,22,26,24,[30,26,36]);
        for(let i=0;i<8;i++){ set(18+i*2,36+(i%2),[18,16,24]); set(18+i*2,38-(i%2),[18,16,24]); }
        tri([22,14],[28,14],[25,1],(x,y)=> x>=25?[200,200,208]:[248,248,252]);
      }

      /* ---- contour ---- */
      const filled = B.map(c=>!!c);
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){ if(filled[y*W+x]) continue;
        const n = (inb(x-1,y)&&filled[y*W+x-1])||(inb(x+1,y)&&filled[y*W+x+1])||(inb(x,y-1)&&filled[(y-1)*W+x])||(inb(x,y+1)&&filled[(y+1)*W+x]);
        if(n) B[y*W+x]=OUT; }
      /* contour interne cheveux / visage (1px plus sombre sous la frange) */
      for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++){ const c=B[y*W+x]; if(!c||c===OUT) continue; }

      /* ---- halo tramé ---- */
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){ if(B[y*W+x]) continue; const dx=(x-CX)/25, dy=(y-30)/31, t=1-Math.sqrt(dx*dx+dy*dy); if(t<=0) continue;
        const th = BAYER[y&3][x&3]/16; if(t*1.15 > th+.18) B[y*W+x] = t>.55? mix(aura,[8,6,14],.35) : mix(aura,[8,6,14],.6); }

      /* ---- sortie ---- */
      const cv = document.createElement('canvas'); cv.width=W; cv.height=H; const cx = cv.getContext('2d'); const id = cx.createImageData(W,H);
      for(let i=0;i<W*H;i++){ const c=B[i]; if(!c) continue; id.data[i*4]=c[0]; id.data[i*4+1]=c[1]; id.data[i*4+2]=c[2]; id.data[i*4+3]=255; }
      cx.putImageData(id,0,0); return cv.toDataURL('image/png');
    }
    function img(spec, cfg){ const key = JSON.stringify([spec,cfg.fit,cfg.aura]); let u = cache.get(key); if(!u){ u = render(spec,cfg); cache.set(key,u); } return `<img class="pxp" alt="" src="${u}" style="display:block;width:100%;image-rendering:pixelated;image-rendering:crisp-edges">`; }
    return {img, render};
  })();

  /* ---------- Portrait : image (Grok…) posée par-dessus le dessin, repli automatique sur le SVG ---------- */
  const getStyle = () => { try{ const m=/[?&]style=(pixel|vector|bw|manga)/.exec(location.search); return m?m[1]:'manga'; }catch(e){ return 'manga'; } };
  const EXTS = ['webp','png','jpg','jpeg'];
  const ss = { get(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} } };
  function portrait(spec){
    const style = getStyle();
    let svg = style==='pixel' ? PX.img(spec, Portrait) : (style==='vector' ? portraitSvg(spec) : portraitManga(spec));
    if(style==='bw') svg = svg.replace('<svg ','<svg style="filter:grayscale(1) contrast(1.35) brightness(1.05)" ');
    const img = spec && spec.img; if(!img) return svg;
    const uni = spec.uni || Portrait.uni || '';
    const url = (Portrait.base||'') + 'assets/portraits/' + (uni?uni+'/':'') + img;
    const st = ss.get('pimg:'+url);
    if(st==='no') return svg;
    const i0 = st ? Math.max(0, EXTS.indexOf(st)) : 0;
    return `<span class="pimg" style="position:relative;display:block">${svg}<img alt="" data-u="${url}" data-i="${i0}" src="${url}.${EXTS[i0]}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 10%;opacity:0;transition:opacity .35s;border-radius:14px;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)" onload="Art.imgOk(this)" onerror="Art.imgErr(this)"></span>`;
  }
  function imgOk(el){ ss.set('pimg:'+el.dataset.u, EXTS[+el.dataset.i]); el.style.opacity = 1; const sv = el.previousElementSibling; if(sv) sv.style.visibility='hidden'; }
  function imgErr(el){ const i = +el.dataset.i + 1; if(i < EXTS.length){ el.dataset.i = i; el.src = el.dataset.u + '.' + EXTS[i]; } else { ss.set('pimg:'+el.dataset.u,'no'); el.remove(); } }


  /* ---------- Effets canvas ---------- */
  const Fx = {
    start(cv, kind){
      const ctx = cv.getContext('2d'); let W=0,H=0,raf=0,t=0, parts=[];
      const R = Math.random;
      function size(){ const r=cv.getBoundingClientRect(); W=cv.width=Math.max(10,r.width|0); H=cv.height=Math.max(10,r.height|0); }
      size(); addEventListener('resize', size);
      const make = {
        petal:()=>({x:R()*W,y:-10,vx:-.3+R()*.6,vy:.5+R()*.9,r:2+R()*3,rot:R()*6,c:R()<.7?'#ffb7c5':'#fff'}),
        fire:()=>({x:R()*W,y:H*(.4+R()*.6),vx:(R()-.5)*.4,vy:-.2-R()*.4,r:1+R()*2,ph:R()*6,c:'#ffd070'}),
        soul:()=>({x:R()*W,y:H+10,vx:(R()-.5)*.3,vy:-.4-R()*.8,r:1+R()*2.4,ph:R()*6,c:R()<.5?'#bfe3ff':'#ffffff'}),
        mana:()=>({x:R()*W,y:H+10,vx:(R()-.5)*.5,vy:-.3-R()*.6,r:1.5+R()*2.5,ph:R()*6,c:R()<.5?'#9be36a':'#f3d86a'}),
        spark:()=>({x:R()*W,y:H*R(),vx:(R()-.5)*1.6,vy:(R()-.5)*1.6,r:1+R()*2,life:60+R()*60,c:R()<.5?'#6fc3ff':'#ff7a4a'}),
        ash:()=>({x:R()*W,y:-10,vx:-.2+R()*.4,vy:.3+R()*.5,r:1+R()*1.6,c:'#cfc8e8'}),
        rain:()=>({x:R()*W,y:-10,vx:-1,vy:6+R()*4,r:1,c:'#bcd'})
      };
      const cfg = {
        petal:{pk:'petal',n:40,pk2:'fire',n2:14}, soul:{pk:'soul',n:46,pk2:'ash',n2:12}, mana:{pk:'mana',n:50,pk2:'fire',n2:6},
        spark:{pk:'spark',n:44,pk2:'ash',n2:6}, rain:{pk:'rain',n:70}
      }[kind] || {pk:'ash',n:30};
      function spawn(){ while(parts.filter(p=>p.k===cfg.pk).length<cfg.n){ const p=make[cfg.pk](); p.k=cfg.pk; if(R()<.7) p.y=R()*H; parts.push(p);} if(cfg.pk2) while(parts.filter(p=>p.k===cfg.pk2).length<cfg.n2){ const p=make[cfg.pk2](); p.k=cfg.pk2; p.y=R()*H; parts.push(p);} }
      spawn();
      function frame(){
        t++; ctx.clearRect(0,0,W,H);
        for(const p of parts){
          p.x+=p.vx; p.y+=p.vy;
          if(p.k==='petal'){ p.rot+=.04; p.x+=Math.sin(t/40+p.rot)*.5; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot); ctx.fillStyle=p.c; ctx.globalAlpha=.8; ctx.beginPath(); ctx.ellipse(0,0,p.r,p.r*.55,0,0,6.3); ctx.fill(); ctx.restore(); }
          else if(p.k==='rain'){ ctx.strokeStyle='rgba(180,200,220,.45)'; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p.x+p.vx*2,p.y-p.vy*1.6); ctx.stroke(); }
          else if(p.k==='spark'){ p.life--; ctx.globalAlpha=Math.max(0,p.life/100); ctx.fillStyle=p.c; ctx.fillRect(p.x,p.y,p.r,p.r); ctx.globalAlpha=1; if(p.life<=0){ p.dead=1; } }
          else { const a=.45+.45*Math.sin(t/20+(p.ph||0)); ctx.globalAlpha=Math.max(0,a); ctx.fillStyle=p.c; ctx.shadowColor=p.c; ctx.shadowBlur=8; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,6.3); ctx.fill(); ctx.shadowBlur=0; ctx.globalAlpha=1; if(p.k==='ash'||p.k==='fire') { /* wrap */ } }
          if(p.y>H+14||p.y<-20||p.x<-20||p.x>W+20) p.dead=1;
        }
        parts=parts.filter(p=>!p.dead); spawn();
        raf=requestAnimationFrame(frame);
      }
      frame();
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',size); };
    }
  };
  return {bg, portrait, portraitSvg, imgOk, imgErr, Fx, ids:Object.keys(BG), cfg:Portrait};
})();
