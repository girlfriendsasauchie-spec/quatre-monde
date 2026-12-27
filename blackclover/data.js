/* QUÊTES DU ROYAUME — structure : monde ouvert, carte, compte à rebours de jours, sorts à gagner */
const SPELLS = [
  {n:'Étincelle',el:'neutre',cost:1,dmg:8},
  {n:'Boule de feu',el:'feu',cost:2,dmg:15},
  {n:'Lame de bourrasque',el:'vent',cost:2,dmg:15,flag:'sp_vent'},
  {n:'Poing de pierre',el:'terre',cost:2,dmg:15,flag:'sp_terre'},
  {n:'Vague scellante',el:'eau',cost:3,dmg:22,flag:'sp_eau'},
  {n:'Chaîne d\'ombre',el:'ombre',cost:3,dmg:22,flag:'sp_ombre'},
  {n:'Rayon sacré',el:'lumiere',cost:3,dmg:22,flag:'sp_lumiere'},
  {n:'Anti-magie ultime',el:'neutre',cost:5,dmg:40,flag:'sp_anti'}
];
window.DATA = {
  fit:'robe', aura:'#9be36a',
  id:'blackclover', fx:'mana', cover:'c_citadelle', kicker:'Chronique · Royaume du Trèfle', title:'Quêtes<br>du Royaume',
  tagline:'Un royaume, douze jours, cinq quêtes. Ce que tu apprends en chemin décidera de ce que tu peux invoquer à la fin.',
  defaultName:'Asta', start:'ouverture', res0:{jour:1},
  chars:{
    me:{name:'Toi',o:'#2a5a3a',accent:'#e3c26a',x:['clover','grimoire'],color:'#9be36a'},
    tomas:{name:'Frère Tomas',x:['grimoire'],s:'#f2d4b4',h:'#222',hs:'short',o:'#e8e8e8',accent:'#e3c26a',color:'#e8e8e8',ex:'happy'},
    lyra:{name:'Lyra',s:'#f2d4b4',h:'#6a2aaa',hs:'bob',x:['cheek','grimoire'],o:'#2a3a8a',accent:'#fff',color:'#b88aff',ex:'happy'},
    gorm:{name:'Capitaine Gorm',s:'#c68e62',h:'#222',hs:'short',x:['scar','cape'],o:'#6a1a1a',accent:'#e3c26a',color:'#ff8a6a',ex:'angry'},
    vesper:{name:'Vesper',s:'#e8d4c8',h:'#111',hs:'spiky',x:['slit'],e:'#aa44ff',o:'#1a0a2a',accent:'#a6f',color:'#c070ff',ex:'angry'},
    skarn:{name:'Skarn le Renégat',s:'#caa888',h:'#1a1a1a',hs:'long',x:['scar','slit','cape'],e:'#ff4040',o:'#2a1a1a',accent:'#e33',color:'#ff5050',ex:'angry'},
    esprit:{name:'Esprit de la forêt',s:'#a8d8a0',h:'#2a6a3a',hs:'long',x:['slit'],e:'#fff',o:'#2a6a3a',ex:'calm',color:'#b8ffb0'}
  },
  combats:{
    golem:{name:'Golem de Kharn',el:'terre',hp:55,atk:9,portrait:{s:'#a8906a',h:'#4a3a2a',hs:'none',x:['slit'],e:'#ffa030',o:'#6a5a3a',ex:'angry'},spells:SPELLS,winLine:'Le golem s\'effondre en poussière. Du minerai magique brille à ses pieds : la mine est libre.',loseLine:'Le golem te projette contre une paroi. Le chef de mine t\'emmène à l\'écart.'},
    serpent:{name:'Serpent du Lac Noir',el:'eau',hp:65,atk:10,portrait:{s:'#6a9aa8',h:'#1a3a5a',hs:'mohawk',x:['slit','fangs'],e:'#4ff',o:'#2a4a6a',ex:'angry'},spells:SPELLS,winLine:'Le lac s\'apaise d\'un coup. Une carpe d\'argent bondit hors de l\'eau, comme pour te saluer.',loseLine:'Une vague t\'emporte sur la berge. Tu craches de l\'eau noire.'},
    vesper:{name:'Vesper',el:'ombre',hp:70,atk:11,portrait:{s:'#e8d4c8',h:'#111',hs:'spiky',x:['slit'],e:'#aa44ff',o:'#1a0a2a',ex:'angry'},spells:SPELLS,winLine:'Vesper s\'incline à contrecœur : « Tu as gagné ce duel. Ne le prends pas pour une amitié. »',loseLine:'Vesper s\'éloigne : « Reviens avec un meilleur grimoire. »'},
    skarn:{name:'Skarn le Renégat',el:'feu',hp:100,atk:13,portrait:{s:'#caa888',h:'#1a1a1a',hs:'long',x:['scar','slit'],e:'#ff4040',o:'#2a1a1a',ex:'angry'},spells:SPELLS,winLine:'Skarn s\'agenouille, sa magie rouge se délite en braises. Le Royaume du Trèfle respire.',loseLine:'Skarn te toise : « Pas assez. Pas encore. »'},
    skarn_fort:{name:'Skarn le Renégat (déchaîné)',el:'feu',hp:130,atk:16,portrait:{s:'#caa888',h:'#1a1a1a',hs:'long',x:['scar','slit'],e:'#ff2020',o:'#3a1a1a',ex:'angry'},spells:SPELLS,winLine:'Même déchaîné, Skarn plie sous ta détermination. Le Royaume t\'applaudit.',loseLine:'Le temps t\'a manqué : Skarn a eu tous les jours pour grandir.'}
  },
  hud:S=>{
    const nodes=[['port','#7ad',[40,50]],['foret','#7c5',[110,28]],['mine','#c95',[110,78]],['lac','#5ad',[180,50]],['ruine','#a6c',[250,30]],['citadelle','#fc5',[250,80]]];
    const links=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,5]];
    const done = k=>S.flags['q_'+k];
    let svg=`<svg viewBox="0 0 290 100" width="150" height="52" style="display:block">`;
    links.forEach(([a,b])=>{ svg+=`<line x1="${nodes[a][2][0]}" y1="${nodes[a][2][1]}" x2="${nodes[b][2][0]}" y2="${nodes[b][2][1]}" stroke="#e3c26a" stroke-opacity=".5" stroke-dasharray="3 3"/>`; });
    nodes.forEach(([k,c,[x,y]])=>{ svg+=`<circle cx="${x}" cy="${y}" r="${done(k)?7:5}" fill="${done(k)?c:'#000a'}" stroke="${c}" stroke-width="2"/>`; });
    svg+='</svg>';
    const urgent = (S.res.jour||1)>=9;
    return `<div style="display:flex;gap:10px;align-items:center"><div style="background:#000a;border:1px solid var(--line);padding:3px 5px;border-radius:4px">${svg}</div><div style="background:#000a;padding:5px 8px;border:1px solid var(--line);border-radius:4px"><b style="font-family:var(--fh);letter-spacing:2px;color:${urgent?'#ff6a6a':'inherit'}">JOUR ${S.res.jour}/12</b><div style="color:var(--dim);font-size:11px">sorts : ${SPELLS.filter(s=>!s.flag||S.flags[s.flag]).length}/${SPELLS.length}</div></div></div>`;
  },
  recap:S=>`<p class="tag">${SPELLS.filter(s=>!s.flag||S.flags[s.flag]).map(s=>s.n).join(' · ')}</p>`,
  scenes:{
    ouverture:{bg:'c_port',lines:[
      [null,'Port-Gaël. Une odeur de sel et de pain chaud. Les cloches du royaume sonnent midi pendant qu\'un bateau accoste, la coque couverte de coups de griffes.'],
      ['tomas','Mon enfant ! Tu as dix-sept ans et pas un grimoire ? Ne fais pas cette tête : Dieu ne distribue pas les magies à l\'heure. Il les laisse mûrir.','happy'],
      ['me','Je n\'ai pas de grimoire. Mais j\'ai un entêtement colossal. Ça compte ?'],
      ['tomas','Ça compte énormément. Un renégat nommé Skarn rôde à l\'ouest. Le Capitaine Gorm t\'attend à la citadelle dans douze jours pour une audition. D\'ici là, apprends tout ce que tu peux.'],
      ['tomas','Regarde la carte. Cinq quêtes, cinq sorts. À toi de choisir l\'ordre. Fais attention aux jours : ils filent.']],
      next:'carte',nextLabel:'Ouvrir la carte ▸'},
    carte:S=>({bg:'c_citadelle',lines:[[null,S.res.jour<=12?`Jour ${S.res.jour} sur 12. Où te rends-tu ?`:'Le délai est dépassé : Skarn n\'attend plus, la Citadelle est en danger.']],
      choices:[
        {t:'⚓ Port-Gaël — le marchand en danger',sub:S.flags.q_port?'Accompli':'1 jour · sort de vent',go:'q_port1',if:S=>!S.flags.q_port},
        {t:'🌲 Forêt des Murmures — l\'énigme de l\'esprit',sub:S.flags.q_foret?'Accompli':'2 jours · sort de terre',go:'q_foret1',if:S=>!S.flags.q_foret},
        {t:'⛏️ Mine de Kharn — le golem',sub:S.flags.q_mine?'Accompli':'2 jours · combat',go:'q_mine1',if:S=>!S.flags.q_mine},
        {t:'🌊 Lac Noir — le serpent',sub:S.flags.q_lac?'Accompli':'2 jours · combat · sort d\'eau',go:'q_lac1',if:S=>!S.flags.q_lac},
        {t:'🏚️ Ruines d\'Ombre — Vesper',sub:S.flags.q_ruine?'Accompli':'2 jours · duel · sort d\'ombre ou de lumière',go:'q_ruine1',if:S=>!S.flags.q_ruine},
        {t:'🏰 Citadelle d\'Argent — affronter Skarn',sub:S.res.jour>=9?'⚠️ Skarn est déchaîné':'Boss final',go:'boss1',if:S=>(S.flags.q_port?1:0)+(S.flags.q_foret?1:0)+(S.flags.q_mine?1:0)+(S.flags.q_lac?1:0)+(S.flags.q_ruine?1:0)>=3||S.res.jour>=11}]}),
    /* ----- Port-Gaël ----- */
    q_port1:{bg:'c_port',onEnter:S=>{S.res.jour+=1;},lines:[
      [null,'Un marchand pleure sur le quai : des pillards ont emporté sa cargaison. Sur la jetée, trois bandits comptent leur butin en riant.'],
      ['lyra','Pssst ! Toi ! Je suis Lyra. Si on les attaque ensemble, on les écrase. Si tu fais le malin tout seul, tu seras un héros mort. Ton choix.','happy']],
      choices:[
        {t:'Passer par les pontons avec Lyra',go:'q_port2',aff:{lyra:2},set:{port_ruse:1}},
        {t:'Foncer sur les pillards',go:'q_port2',set:{port_front:1}},
        {t:'Appeler la garde du port',go:'q_port2',aff:{tomas:1}}]},
    q_port2:{bg:'c_port',lines:[
      [null,'Les bandits s\'écroulent, la cargaison est sauvée. Le marchand te serre les mains en pleurant.'],
      ['lyra','Je te dois un duel et un thé. Dans cet ordre.','happy'],
      [null,'Une rafale de vent s\'engouffre dans ton grimoire de fortune. Une page s\'illumine : *Lame de bourrasque*.']],
      next:'carte',onEnter:S=>{S.flags.q_port=1;S.flags.sp_vent=1;}},
    /* ----- Forêt ----- */
    q_foret1:{bg:'c_foret',onEnter:S=>{S.res.jour+=2;},lines:[
      [null,'La forêt des Murmures est silencieuse, sauf pour une voix qui répète ton prénom, très bas, depuis les troncs.'],
      ['esprit','Je suis ce qui reste des arbres coupés. Trois questions. Une erreur, et tu t\'égares.','calm'],
      ['esprit','Première : qui, dans ce royaume, n\'a pas de magie, mais fait trembler ceux qui en ont ?','calm']],
      choices:[{t:'« Celui qui n\'abandonne jamais. »',go:'q_foret2',set:{r1:1}},{t:'« Le roi. »',go:'q_foret2'},{t:'« Le renégat. »',go:'q_foret2'}]},
    q_foret2:{bg:'c_foret',lines:[
      ['esprit','Deuxième : qu\'est-ce qui pousse sans racines, sans lumière, et fait pourtant tomber les montagnes ?','calm']],
      choices:[{t:'« La persévérance. »',go:'q_foret3',set:{r2:1}},{t:'« La mer. »',go:'q_foret3'},{t:'« Le doute. »',go:'q_foret3'}]},
    q_foret3:{bg:'c_foret',lines:[
      ['esprit','Dernière : que dois-tu à ceux qui sont tombés avant toi ?','calm']],
      choices:[{t:'« Mon nom, porté plus haut. »',go:'q_foret4',set:{r3:1}},{t:'« Rien. »',go:'q_foret4'},{t:'« Une vengeance. »',go:'q_foret4'}]},
    q_foret4:S=>({bg:'c_foret',lines:S.flags.r1&&S.flags.r2&&S.flags.r3
      ? [['esprit','Trois réponses. Trois racines. Prends ce que la forêt t\'offre, enfant sans magie.','calm'],[null,'Le sol vibre. Une page de ton grimoire se tapisse de mousse : *Poing de pierre*.']]
      : [['esprit','Tu t\'es égaré… mais pas longtemps. Je te laisse un fragment.','calm'],[null,'Une page se couvre de mousse : *Poing de pierre*. Mais ton pouvoir manque d\'assurance : tu y laisses un jour de plus.']],
      next:'carte',onEnter:S=>{S.flags.q_foret=1;S.flags.sp_terre=1; if(!(S.flags.r1&&S.flags.r2&&S.flags.r3)) S.res.jour+=1;}}),
    /* ----- Mine ----- */
    q_mine1:{bg:'c_mine',onEnter:S=>{S.res.jour+=2;},lines:[
      [null,'La mine de Kharn s\'est effondrée sur elle-même. Un gigantesque golem de pierre s\'est levé du minerai, et bloque tout le puits.'],
      ['gorm','Cela fait deux jours que mes chevaliers s\'y cassent les dents. Tu veux t\'y essayer ? Tu es en retard, j\'aime ça.','angry'],
      ['gorm','Une chose : pas de héros. Un chevalier est un mur, pas une flèche.','angry']],
      combat:'golem',win:'q_mine2',lose:'q_mine_lose'},
    q_mine_lose:{bg:'c_mine',lines:[[null,'Tu rampes hors de la galerie. Le chef de mine te tend une gourde.'],['gorm','Respire. Tu as encore des jours devant toi. Pas beaucoup.','angry']],choices:[{t:'Retourner au combat (+1 jour)',go:'q_mine1_retry'}]},
    q_mine1_retry:{bg:'c_mine',onEnter:S=>{S.res.jour+=1;},lines:[[null,'Le golem t\'attend, immobile.']],combat:'golem',win:'q_mine2',lose:'q_mine_lose'},
    q_mine2:{bg:'c_mine',lines:[
      [null,'Du minerai magique scintille dans les débris du golem. Ton grimoire en absorbe une pépite d\'un orange fondu.'],
      ['gorm','Bon. Tu as de la poigne. La citadelle t\'attend, gamin. Et n\'oublie pas : douze jours.','angry']],
      next:'carte',onEnter:S=>{S.flags.q_mine=1;S.flags.sp_feu=1;S.aff.gorm=(S.aff.gorm||0)+1;}},
    /* ----- Lac ----- */
    q_lac1:{bg:'c_lac',onEnter:S=>{S.res.jour+=2;},lines:[
      [null,'Le Lac Noir est un miroir sans fond. Un pêcheur raconte, d\'une voix blanche, qu\'un serpent aussi gros qu\'un navire y réside depuis trois semaines.'],
      ['tomas','Si tu y vas, ne le regarde pas dans les yeux. Il s\'en nourrit.','happy']],
      combat:'serpent',win:'q_lac2',lose:'q_lac_lose'},
    q_lac_lose:{bg:'c_lac',lines:[[null,'Tu reprends pied sur la berge. Le pêcheur te frotte le dos avec un linge.']],choices:[{t:'Retenter (+1 jour)',go:'q_lac1_retry'}]},
    q_lac1_retry:{bg:'c_lac',onEnter:S=>{S.res.jour+=1;},lines:[[null,'Le lac frémit de nouveau.']],combat:'serpent',win:'q_lac2',lose:'q_lac_lose'},
    q_lac2:{bg:'c_lac',lines:[[null,'Une carpe d\'argent bondit hors de l\'eau, un sourire dans ses écailles. Une page de ton grimoire se tend vers elle : *Vague scellante*.']],
      next:'carte',onEnter:S=>{S.flags.q_lac=1;S.flags.sp_eau=1;}},
    /* ----- Ruines ----- */
    q_ruine1:{bg:'c_ruines',onEnter:S=>{S.res.jour+=2;},lines:[
      [null,'Les ruines d\'Ombre. Un cercle magique, gravé dans la pierre noire, vibre d\'une énergie qui n\'est pas à toi.'],
      ['vesper','Encore un chasseur de grimoires. Je suis Vesper, et ce sanctuaire est à moi. Si tu veux la magie des ténèbres, bats-moi. Si tu veux celle de la lumière, supplie-moi.','angry']],
      choices:[
        {t:'« Je ne supplie personne. À toi de me convaincre. »',go:'q_ruine2'},
        {t:'« Pourquoi gardes-tu ces ruines ? »',go:'q_ruine2',aff:{lyra:1},set:{vesper_parle:1}}]},
    q_ruine2:{bg:'c_ruines',lines:[['vesper','Assez parlé.','angry','shake']],combat:'vesper',win:'q_ruine3',lose:'q_ruine_lose'},
    q_ruine_lose:{bg:'c_ruines',lines:[['vesper','Pitoyable. Mais tu t\'es relevé trois fois. Reviens.','angry']],choices:[{t:'Retenter (+1 jour)',go:'q_ruine2_retry'}]},
    q_ruine2_retry:{bg:'c_ruines',onEnter:S=>{S.res.jour+=1;},lines:[['vesper','Encore ?','angry']],combat:'vesper',win:'q_ruine3',lose:'q_ruine_lose'},
    q_ruine3:{bg:'c_ruines',lines:[
      [null,'Vesper abaisse sa main. Derrière lui, le cercle magique s\'ouvre à deux pages : l\'une d\'ombre, l\'autre de lumière.'],
      ['vesper','Une seule. Choisis.','calm']],
      choices:[
        {t:'Prendre l\'ombre : *Chaîne d\'ombre*',go:'carte',fn:S=>{S.flags.q_ruine=1;S.flags.sp_ombre=1;}},
        {t:'Prendre la lumière : *Rayon sacré*',go:'carte',fn:S=>{S.flags.q_ruine=1;S.flags.sp_lumiere=1;}},
        {t:'Refuser les deux, demander à Vesper de t\'entraîner',go:'carte',fn:S=>{S.flags.q_ruine=1;S.flags.sp_anti=1;S.res.jour+=1;},sub:'Débloque l\'Anti-magie ultime · +1 jour',aff:{vesper:1}}]},
    /* ----- Boss ----- */
    boss1:{bg:'c_citadelle',title:'La Citadelle',kicker:'Dernière quête',lines:[
      [null,'La Citadelle d\'Argent. Quelque chose a fendu ses murs en deux. À l\'intérieur, un homme blessé, couvert de braises, rit comme un enfant.'],
      ['skarn','Un enfant sans magie ? Voilà qui est amusant. Je suis venu prendre ce royaume. Je repartirai avec une couronne ou avec un nom.','angry'],
      ['gorm','Il a battu mes trois meilleurs chevaliers ! Fais ce que tu peux !','angry'],
      ...(false?[]:[]),
      ['me','Je n\'ai pas besoin d\'être le plus fort. Je dois juste être celui qui reste debout.','angry']],
      next:'boss2'},
    boss2:S=>({bg:'c_citadelle',lines:[
      ...(S.aff.lyra>=2?[['lyra','Tu croyais que je te laisserais seul ? Prends mon mana. Je te le prête !','happy','flash']]:[]),
      ...(S.aff.vesper>=1?[['vesper','Ne le prends pas pour de l\'amitié. Je prête mon ombre, c\'est tout.','angry','flash']]:[]),
      ['skarn','Alors, montre-moi ce que tu as appris.','angry','shake']],
      combat:S.res.jour>=9?'skarn_fort':'skarn',win:'fin',lose:'boss_lose'}),
    boss_lose:{bg:'c_citadelle',lines:[[null,'Tu tombes à genoux. Une main t\'attrape : Frère Tomas, haletant, lance un sort de soin.'],['tomas','Encore un instant, mon enfant. Il y a toujours un instant de plus.','happy']],choices:[{t:'Reprendre le combat',go:'boss2'}]},
    fin:S=>({bg:'c_citadelle',end:1,endKicker:'Épilogue',
      endTitle:S.flags.sp_anti?'Chevalier de la Magie Nulle':(S.flags.sp_lumiere?'Chevalier de la Lumière':S.flags.sp_ombre?'Chevalier de l\'Ombre':'Chevalier du Trèfle'),
      endText:S.res.jour>=9?'Tu as gagné de justesse : le royaume te doit beaucoup, et ton retard aussi.':'Tu as été à l\'heure et au bout. Gorm te décerne la capote du Trèfle sans cérémonie, avec un grognement approbateur.',lines:[]})
  }
};
