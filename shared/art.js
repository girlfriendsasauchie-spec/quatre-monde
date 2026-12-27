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

  /* ---------- Portraits ---------- */
  function portrait(s){
    s = Object.assign({s:'#f2cfa8',h:'#222',hs:'short',e:'#6a3a2a',o:'#3a4a6a',x:[],ex:'calm'},s||{});
    const hairBack = {
      long:`<path d="M20 52 Q20 10 50 10 Q80 10 80 52 L84 112 L16 112Z" fill="${s.h}"/>`,
      bob:`<path d="M22 50 Q22 12 50 12 Q78 12 78 50 L78 78 L22 78Z" fill="${s.h}"/>`,
      pony:`<path d="M50 14 Q92 10 88 64 Q84 40 74 30Z" fill="${s.h}"/>`,
      hood:`<path d="M12 112 L14 40 Q50 -6 86 40 L88 112Z" fill="${s.o}"/>`
    }[s.hs]||'';
    const hairFront = {
      spiky:`<path d="M24 48 L18 24 L32 32 L34 10 L46 26 L56 6 L62 26 L76 14 L74 34 L82 38 L78 52 Q50 30 24 48Z" fill="${s.h}"/>`,
      short:`<path d="M24 50 Q22 14 50 14 Q78 14 76 50 Q64 30 50 34 Q36 30 24 50Z" fill="${s.h}"/>`,
      long:`<path d="M24 52 Q24 16 50 16 Q76 16 76 52 Q64 32 50 34 Q36 32 24 52Z" fill="${s.h}"/>`,
      bob:`<path d="M22 54 Q22 14 50 14 Q78 14 78 54 L70 40 Q50 24 30 40Z" fill="${s.h}"/>`,
      pony:`<path d="M24 52 Q24 16 50 16 Q76 16 76 52 Q62 32 50 34 Q38 32 24 52Z" fill="${s.h}"/>`,
      hood:`<path d="M26 54 Q26 22 50 22 Q74 22 74 54 Q62 34 50 36 Q38 34 26 54Z" fill="${s.h}"/>`,
      mohawk:`<path d="M44 44 L40 6 L50 0 L60 6 L56 44Z" fill="${s.h}"/>`,
      none:''
    }[s.hs]||'';
    const brow = {calm:['M34 42 q6 -2 12 0','M54 42 q6 -2 12 0'],angry:['M33 38 l14 5','M67 38 l-14 5'],happy:['M34 41 q6 -5 12 0','M54 41 q6 -5 12 0'],sad:['M33 43 l14 -4','M67 43 l-14 -4']}[s.ex]||['M34 42 q6 -2 12 0','M54 42 q6 -2 12 0'];
    const mouth = {calm:'M44 68 q6 2 12 0',angry:'M42 70 q8 -5 16 0',happy:'M42 66 q8 8 16 0',sad:'M43 70 q7 -4 14 0'}[s.ex]||'M44 68 q6 2 12 0';
    const has = k => s.x.includes(k);
    return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
      ${hairBack}
      <path d="M10 120 Q12 88 36 82 L50 92 L64 82 Q88 88 90 120Z" fill="${s.o}"/>
      <path d="M42 80 L50 92 L58 80Z" fill="${s.accent||'#eee'}" opacity=".9"/>
      <rect x="43" y="70" width="14" height="14" fill="${s.s}"/>
      <ellipse cx="50" cy="52" rx="26" ry="29" fill="${s.s}"/>
      ${hairFront}
      ${has('horns')?`<path d="M30 24 L24 6 L38 20Z M70 24 L76 6 L62 20Z" fill="#e8e0d0"/>`:''}
      ${has('band')?`<rect x="24" y="30" width="52" height="6" fill="${s.accent||'#c22'}"/>`:''}
      <path d="${brow[0]}" stroke="${s.h}" stroke-width="2.4" fill="none"/><path d="${brow[1]}" stroke="${s.h}" stroke-width="2.4" fill="none"/>
      <ellipse cx="40" cy="52" rx="5.5" ry="6.5" fill="#fff"/><ellipse cx="60" cy="52" rx="5.5" ry="6.5" fill="#fff"/>
      <circle cx="40.5" cy="53" r="3.6" fill="${s.e}"/><circle cx="59.5" cy="53" r="3.6" fill="${s.e}"/>
      <circle cx="40.5" cy="53" r="1.6" fill="#111"/><circle cx="59.5" cy="53" r="1.6" fill="#111"/>
      <circle cx="42" cy="51" r="1.1" fill="#fff"/><circle cx="61" cy="51" r="1.1" fill="#fff"/>
      ${has('slit')?`<rect x="36" y="49" width="8" height="8" fill="none"/><path d="M35 53 h10 M55 53 h10" stroke="${s.e}" stroke-width="2.6"/>`:''}
      <path d="M50 56 q-2 6 1 8" stroke="#00000030" stroke-width="1.4" fill="none"/>
      <path d="${mouth}" stroke="#7a2a2a" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${has('fangs')?`<path d="M44 68 l2 5 l2 -5 M52 68 l2 5 l2 -5" fill="#fff" stroke="#fff"/>`:''}
      ${has('scar')?`<path d="M62 40 L70 62" stroke="#a43" stroke-width="2"/>`:''}
      ${has('glasses')?`<circle cx="40" cy="52" r="8" fill="none" stroke="#222" stroke-width="1.6"/><circle cx="60" cy="52" r="8" fill="none" stroke="#222" stroke-width="1.6"/><path d="M48 52 h4" stroke="#222" stroke-width="1.6"/>`:''}
      ${has('mask')?`<path d="M24 56 Q50 46 76 56 Q76 84 50 90 Q24 84 24 56Z" fill="#f4f0e8" stroke="#a22" stroke-width="2"/><path d="M36 66 q14 8 28 0" stroke="#a22" stroke-width="2" fill="none"/>`:''}
      ${has('hollowmask')?`<path d="M30 38 L44 30 L56 30 L70 38 L72 62 Q50 82 28 62Z" fill="#f4f4f4" stroke="#111" stroke-width="2"/><path d="M38 48 l8 6 M62 48 l-8 6 M40 66 l4 8 l4 -8 l4 8 l4 -8 l4 8" stroke="#111" stroke-width="2" fill="none"/>`:''}
      ${has('cheek')?`<circle cx="32" cy="62" r="4" fill="#e66" opacity=".35"/><circle cx="68" cy="62" r="4" fill="#e66" opacity=".35"/>`:''}
      ${has('earring')?`<circle cx="24" cy="62" r="2.4" fill="#fc4"/>`:''}
      ${has('clover')?`<g transform="translate(78 96)" fill="#4a8"><circle cx="-3" cy="-3" r="3"/><circle cx="3" cy="-3" r="3"/><circle cx="-3" cy="3" r="3"/><circle cx="3" cy="3" r="3"/></g>`:''}
    </svg>`;
  }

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
  return {bg, portrait, Fx, ids:Object.keys(BG)};
})();
