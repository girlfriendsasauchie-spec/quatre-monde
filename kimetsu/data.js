/* NUITS DE KIMETSU — structure : 3 arcs linéaires, chacun une nuit à tenir jusqu'à l'aube */
window.DATA = {
  fit:'haori', aura:'#E8803A',
  id:'kimetsu', fx:'petal', cover:'k_torii', kicker:'Chronique · Ère Taishō', title:'Nuits<br>de Kimetsu',
  tagline:'Trois nuits. Trois démons. Chaque heure compte : quand l\'aube se lève, ce qui n\'est pas réglé se règle sans toi.',
  defaultName:'Ren', start:'intro', res0:{nuit:0,indices:0,arc:1},
  chars:{
    me:{name:'Toi',o:'#1f3a2e',accent:'#d33',x:['band','katana'],color:'#ffd35a'},
    aoyagi:{name:'Maître Aoyagi',s:'#e8cfa8',h:'#ddd',hs:'none',o:'#e8e0d0',accent:'#a22',color:'#e8e0d0'},
    hoshino:{name:'Hoshino Gen',s:'#d8b088',h:'#555',hs:'short',x:['scar','band','katana'],o:'#2a2a3a',accent:'#a22',color:'#e8a050',ex:'calm'},
    sayo:{name:'Sayo',s:'#f6d9bc',h:'#3a1a2a',hs:'pony',x:['cheek','ribbon'],o:'#8a2a4a',accent:'#fff',color:'#ff9ab8',ex:'happy'},
    kaito:{name:'Kaito',s:'#f0cfa8',h:'#d8b040',hs:'spiky',x:['earring','scarf','katana'],o:'#2a4a6a',accent:'#9cf',color:'#7ac0ff',ex:'angry'},
    rin:{name:'Rin Kazahaya',x:['katana'],s:'#f4dcc0',h:'#3a8a7a',hs:'long',o:'#2a7a6a',accent:'#fff',color:'#7be0c8'},
    ogre:{name:'Ogre des glycines',s:'#8aa070',h:'#222',hs:'mohawk',x:['horns','fangs','slit'],e:'#ff3030',o:'#3a2a1a',ex:'angry',color:'#c86060'},
    lanterne:{name:'Mère-Lanterne',s:'#d8c0c8',h:'#e8e0d0',hs:'long',x:['horns','slit','fangs'],e:'#ffb030',o:'#8a2a1a',ex:'happy',color:'#ffb030'},
    peintre:{name:'Le Peintre',s:'#c8c8d8',h:'#111',hs:'bob',x:['slit','glasses'],e:'#a060ff',o:'#222244',ex:'calm',color:'#b090ff'}
  },
  combats_note:'forms par défaut',
  combats:{
    ogre:{name:'Ogre des glycines',hp:70,dmg:16,portrait:{s:'#8aa070',h:'#222',hs:'mohawk',x:['horns','fangs','slit'],e:'#ff3030',o:'#3a2a1a',ex:'angry'},taunts:['L\'ogre rugit, la mâchoire de travers.','Il recule d\'un pas, surpris.'],deathLine:'Le corps se défait en cendres, emporté par le vent du mont.'},
    ogre_fort:{name:'Ogre des glycines (repu)',hp:105,dmg:20,portrait:{s:'#7a9060',h:'#222',hs:'mohawk',x:['horns','fangs','slit'],e:'#ff2020',o:'#3a2a1a',ex:'angry'},taunts:['Il a dévoré toute la nuit : il encaisse.'],deathLine:'Même gorgé de sang, il ne résiste pas à ta lame.'},
    lanterne:{name:'Mère-Lanterne',hp:95,dmg:18,portrait:{s:'#d8c0c8',h:'#e8e0d0',hs:'long',x:['horns','slit','fangs'],e:'#ffb030',o:'#8a2a1a',ex:'happy'},teles:['Des lanternes filent bas, au ras du sol, en gerbes de feu !','Elle fait pleuvoir des lanternes depuis le ciel !','Un mur de flammes oranges se referme sur toi !'],taunts:['Les lanternes vacillent, hésitantes.','Elle siffle, un fil de fumée s\'échappe de sa bouche.'],deathLine:'Les lanternes s\'éteignent une à une. Le village respire.'},
    lanterne_faible:{name:'Mère-Lanterne (affaiblie)',hp:70,dmg:15,portrait:{s:'#d8c0c8',h:'#e8e0d0',hs:'long',x:['horns','slit','fangs'],e:'#ffb030',o:'#8a2a1a',ex:'sad'},teles:['Des lanternes filent bas, au ras du sol !','Elle fait pleuvoir des lanternes depuis le ciel !','Un mur de flammes se referme sur toi !'],taunts:['Tes indices portent : elle connaît chacune de ses faiblesses.'],deathLine:'Sans ses lanternes-sentinelles, elle n\'avait plus rien.'},
    peintre:{name:'Le Peintre (Lune Inférieure)',hp:130,dmg:22,portrait:{s:'#c8c8d8',h:'#111',hs:'bob',x:['slit','glasses'],e:'#a060ff',o:'#222244',ex:'calm'},teles:['Un trait d\'encre noire file à ras du sol !','Une vague d\'encre s\'abat d\'en haut !','Il peint un mur, et le mur avance vers toi !'],taunts:['Il lève un sourcil : le trait n\'était pas fini.','Son pinceau tremble.'],deathLine:'Son dernier tableau se dissout en une tache grise qui s\'étire jusqu\'au ciel.'},
    peintre_aide:{name:'Le Peintre (Lune Inférieure)',hp:100,dmg:19,portrait:{s:'#c8c8d8',h:'#111',hs:'bob',x:['slit','glasses'],e:'#a060ff',o:'#222244',ex:'angry'},teles:['Un trait d\'encre noire file à ras du sol !','Une vague d\'encre s\'abat d\'en haut !','Il peint un mur, et le mur avance vers toi !'],taunts:['L\'aide de tes alliés le déstabilise.'],deathLine:'Ensemble, vous avez effacé son dernier tableau.'}
  },
  hud:S=>{
    const n=S.res.nuit||0, slots=6; let m='';
    for(let i=0;i<slots;i++) m+= i<n ? '<span style="opacity:.25">🌑</span>' : (i===n?'<span>🌙</span>':'<span style="opacity:.6">·</span>');
    return `<div style="display:flex;gap:8px;align-items:center;background:#000a;padding:5px 9px;border:1px solid var(--line);border-left:3px solid var(--accent)"><b style="font-family:var(--fh);letter-spacing:2px">NUIT ${S.res.arc||1}</b><span style="letter-spacing:3px">🌆 ${m} 🌅</span><span style="margin-left:auto;color:var(--dim)">indices ${S.res.indices||0}</span></div>`;
  },
  recap:S=>`<p class="tag">Sayo ${S.aff.sayo||0} · Kaito ${S.aff.kaito||0} · Hoshino ${S.aff.hoshino||0}</p>`,
  scenes:{
    /* ---------- ARC 1 : LA SÉLECTION ---------- */
    intro:{bg:'k_torii',title:'Première nuit',kicker:'La Sélection finale',lines:[
      [null,'Mont Aoba. Des glycines en fleur serpentent le long de la montée, pâles dans le crépuscule. Au pied du torii, une quinzaine de candidats attendent.'],
      ['aoyagi','Vous avez sept nuits d\'entraînement derrière vous. Ce soir, il n\'y en a qu\'une. Les démons du mont sont enfermés par les glycines… mais ils ont faim depuis très longtemps.'],
      ['aoyagi','Tenez jusqu\'à l\'aube. Pas un geste héroïque : tenir. Les héros meurent en premier, ici.','calm'],
      ['me','{name}. Mon nom. Retenez-le, au cas où.','calm'],
      ['aoyagi','Je préfère retenir ceux qui reviennent. Allez.']],
      next:'s1_pied',nextLabel:'Gravir la montagne ▸'},
    s1_pied:{bg:'k_foret',lines:[
      [null,'Dans la forêt, les torches s\'éteignent l\'une après l\'autre. Deux silhouettes se détachent des arbres.'],
      ['sayo','Hé ! Toi aussi tu viens d\'arriver ? Moi c\'est Sayo ! Mon père forge des lames, alors je sais exactement ce que vaut la mienne : pas grand-chose ! Ha !','happy'],
      ['kaito','Tais-toi, tu vas attirer tout ce qui rampe. *Kaito.* Je compte tuer le plus gros démon du mont. Je prends les volontaires comme appâts.','angry'],
      ['sayo','Il plaisante. Il plaisante pas ?','sad']],
      choices:[
        {t:'Proposer à Sayo de rester ensemble, dos à dos',sub:'Prudent · +2 heures',go:'s1_camp',aff:{sayo:1},set:{sayo_pair:1},res:{nuit:2}},
        {t:'Relever le défi de Kaito : « Le premier à en abattre un. »',sub:'Audacieux · +2 heures',go:'s1_camp',aff:{kaito:1},set:{kaito_duel:1},res:{nuit:2}},
        {t:'Les laisser et filer seul dans les fourrés',sub:'Solitaire · +0 heure',go:'s1_camp',set:{lone:1}}]},
    s1_camp:{bg:'k_foret',lines:[
      [null,'Un feu de camp improvisé craque au creux d\'un tronc. Un homme y est déjà assis, balafré, un haori élimé sur les épaules. Il n\'a rien d\'un candidat.'],
      ['hoshino','Ne sors pas ta lame comme ça, gamin. Je suis du mauvais côté de la retraite, pas du mauvais côté de la montagne.'],
      ['hoshino','Un conseil gratuit : le cou. Toujours le cou. Et quand un démon télégraphie son coup… il t\'offre déjà ta réponse.','calm'],
      ['hoshino','Je peux aussi t\'apprendre à respirer correctement. Ça prend deux heures. Deux heures de nuit, ça se paie cher.']],
      choices:[
        {t:'Accepter la leçon de respiration',sub:'+2 heures · Concentration de départ',go:'s1_fight',res:{nuit:2},aff:{hoshino:1},set:{focus:1}},
        {t:'Remercier, mais continuer sans perdre de temps',sub:'+0 heure',go:'s1_fight',aff:{hoshino:0}}]},
    s1_fight:S=>({bg:'k_foret',lines:S.res.nuit>=4
      ? [[null,'La nuit est déjà bien avancée. Une odeur de sang et de fer remplit la forêt : l\'ogre a eu tout le temps de se nourrir.'],['ogre','Encore un petit… Mon ventre est encore plus gros que ton courage.','angry','shake']]
      : [[null,'Un craquement de branches. Quelque chose de très grand descend la pente.'],['ogre','Vous sentez la peur. C\'est sucré. *Sucré.*','angry','shake']],
      combat: S.res.nuit>=4?'ogre_fort':'ogre', win:'s1_aube', lose:'s1_lose',
      onWin:S=>{ S.flags.ogre=1; }}),
    s1_lose:{bg:'k_foret',lines:[[null,'Tout devient noir. Une voix, loin : « Pas encore. Pas pour toi. » Quand tu rouvres les yeux, c\'est le matin et Hoshino te couvre de son haori.'],['hoshino','Tu es en vie. C\'est une victoire plus grosse que tu ne le crois. Mais l\'examen est perdu. Recommence la nuit.','calm']],
      choices:[{t:'Retenter la nuit',go:'intro',fn:S=>{S.res.nuit=0;}}]},
    s1_aube:{bg:'k_aube',title:'Aube',kicker:'Fin de la première nuit',lines:[
      [null,'Le soleil se lève sur le mont Aoba. Les glycines frémissent. L\'ogre n\'est plus qu\'une trace de cendres entre les racines.'],
      ['sayo','On a tenu… On a tenu ! Regarde ça, ma lame a une ébréchure en forme de sourire !','happy'],
      ['kaito','Tch. Tu m\'as devancé. Ne t\'y habitue pas.','angry'],
      ['aoyagi','Quatorze sur quinze. Les lames changent de couleur dans la main de ceux qui ont l\'étoffe. Tendez-les.'],
      [null,'La lame de {name} pâlit, vire au vert profond, puis s\'emplit d\'un éclat doré.'],
      ['aoyagi','Une première mission vous attend. Un village à l\'est. Les gens y disparaissent à la tombée de la nuit.']],
      next:'a2_intro'},
    /* ---------- ARC 2 : LE VILLAGE AUX LANTERNES ---------- */
    a2_intro:{bg:'k_village',title:'Deuxième nuit',kicker:'Le Village aux Lanternes',onEnter:S=>{S.res.nuit=0;S.res.arc=2;},lines:[
      [null,'Mukugawa. Une centaine de lanternes de papier pendent aux avant-toits, allumées en plein jour. Les rues sont vides.'],
      ['sayo','Mon père dit que si une ville allume ses lanternes avant la nuit, c\'est qu\'elle a peur de ce qui est dans l\'ombre.','sad'],
      ['kaito','Ça sent le piège à plein nez. Ça me plaît.','angry'],
      [null,'Une vieille femme entrouvre sa porte, regarde la lame de {name}, et chuchote : « Elle prend les enfants. La nuit. Les lanternes… »']],
      next:'a2_enquete'},
    a2_enquete:{bg:'k_village',lines:[
      [null,'Quelques heures avant le crépuscule. Trois pistes. Chacune coûtera du temps.']],
      choices:[
        {t:'Interroger l\'aubergiste du village',sub:'+1 heure',go:'a2_aub',if:S=>!S.flags.aub},
        {t:'Descendre au puits où les enfants jouaient',sub:'+1 heure',go:'a2_puits',if:S=>!S.flags.puits},
        {t:'Fouiller l\'ancienne maison des lanternes',sub:'+2 heures',go:'a2_maison',if:S=>!S.flags.maison},
        {t:'En savoir assez. Attendre la nuit.',sub:'Passer à l\'affrontement',go:'a2_nuit'}]},
    a2_aub:{bg:'k_village',lines:[
      ['sayo','L\'aubergiste n\'a pas fait un seul bruit en nous servant le thé. Ses mains tremblent.','sad'],
      [null,'Il finit par parler, les yeux fixés sur la flamme d\'une lanterne : « Elles s\'allument toutes seules, au coucher. Et leur lumière… elle ne fait pas d\'ombre. »']],
      next:'a2_enquete',nextLabel:'Retour ▸',onEnter:S=>{S.flags.aub=1;S.res.indices++;S.res.nuit+=1;}},
    a2_puits:{bg:'k_village',lines:[
      [null,'Au fond du puits, une mince corde de soie tombe d\'un ancien oratoire. Au bout de la corde, une minuscule lanterne rouge. Elle bat comme un cœur.'],
      ['kaito','C\'est son cœur de rechange. Si on le casse en premier, elle ne se régénère plus.','calm'],
      ['kaito','…Quoi ? Je suis seulement nerveux, pas idiot.','angry']],
      next:'a2_enquete',nextLabel:'Retour ▸',onEnter:S=>{S.flags.puits=1;S.res.indices++;S.res.nuit+=1;S.aff.kaito=(S.aff.kaito||0)+1;}},
    a2_maison:{bg:'k_manoir',lines:[
      [null,'La maison est plus vieille que le village. Sur les murs, des centaines de dessins d\'enfants, tous représentant la même femme tenant une lanterne.'],
      ['sayo','Elle a été gardienne d\'un orphelinat. Regarde les dates : elle a disparu la nuit où l\'incendie a eu lieu…','sad'],
      [null,'Sous le plancher, un carnet : « Les lanternes ne s\'éteignent que si l\'on fait pleurer celle qui les tient. »']],
      next:'a2_enquete',nextLabel:'Retour ▸',onEnter:S=>{S.flags.maison=1;S.res.indices+=2;S.res.nuit+=2;S.aff.sayo=(S.aff.sayo||0)+1;}},
    a2_nuit:S=>({bg:'k_village',lines:[
      [null,'Le soleil plonge derrière le toit de l\'auberge. Les lanternes s\'embrasent d\'un orange malade, toutes ensemble.'],
      ['lanterne','Mes enfants… vous voulez jouer avec mes enfants ?','happy','dark'],
      ['me','Elle les a tous pris, ici. Ce soir, elle n\'en prendra aucun.','angry']],
      combat:(S.res.indices>=2?'lanterne_faible':'lanterne'),win:'a2_aube',lose:'a2_lose'}),
    a2_lose:{bg:'k_village',lines:[[null,'Les lanternes se resserrent en cercle autour de toi. Puis, tout à coup, un coup de lame fait voler le papier : Sayo, haletante, te traîne hors du cercle.'],['sayo','Pas aujourd\'hui, d\'accord ? Reprends ton souffle et recommence !','happy']],
      choices:[{t:'Reprendre le combat',go:'a2_nuit'}]},
    a2_aube:{bg:'k_aube',lines:[
      [null,'À l\'aube, les enfants reviennent, un par un, depuis les ruelles. Certains sont blessés, tous sont vivants. Les lanternes sont éteintes.'],
      ['sayo','Ils pleurent de joie, je crois. Ou de faim. Les deux, sûrement !','happy'],
      ['rin','Beau travail pour une première mission. Rin Kazahaya, Pilier du Vent. Je passais par là.','calm'],
      ['rin','Une Lune Inférieure a été vue près du manoir des Aizawa. Elle peint, dit-on. Des tableaux qui avalent ceux qui les regardent trop longtemps.'],
      ['rin','Je pars cette nuit. Tu viens, ou tu attends qu\'on t\'envoie ?']],
      choices:[
        {t:'« J\'y vais. Tout de suite. »',go:'a3_intro',aff:{rin:1}},
        {t:'« J\'ai besoin d\'une nuit de repos avant. »',go:'a3_intro',aff:{hoshino:1},set:{repos:1}}]},
    /* ---------- ARC 3 : L'ENCRE ET LA LUNE ---------- */
    a3_intro:{bg:'k_manoir',title:'Troisième nuit',kicker:'L\'Encre et la Lune',onEnter:S=>{S.res.nuit=0;S.res.arc=3;},lines:[
      [null,'Le manoir Aizawa. Aucune lumière, aucun bruit. Sur la grille d\'entrée, une silhouette à l\'encre noire d\'un homme qui hurle.'],
      ['rin','Les portes sont des tableaux. Toutes. Ne les ouvre pas sans réfléchir.'],
      ['kaito','Pas d\'autre piste ? Un manoir qui peint des pièges. Magnifique. Je vote qu\'on casse tout.','angry'],
      ['sayo','Et moi, je vote qu\'on garde les murs debout !','happy']],
      choices:[
        {t:'Suivre le plan de Rin : avancer à plusieurs, salle par salle',sub:'Prudent · +2 heures',go:'a3_salle',aff:{rin:1},res:{nuit:2},set:{plan_rin:1}},
        {t:'Foncer vers l\'étage avec Kaito, sans détour',sub:'Audacieux · +0 heure',go:'a3_salle',aff:{kaito:1},set:{plan_kaito:1}}]},
    a3_salle:S=>({bg:'k_manoir',lines:S.flags.plan_rin
      ? [[null,'Salle après salle, vous traversez un salon de thé figé, une salle de bal peinte à fresque. Rin désigne un détail : une signature écaillée.'],['rin','Il signe toujours dans l\'angle. Quand la signature disparaît, il est dans la pièce.']]
      : [[null,'Vous gravissez l\'escalier d\'un bond. Un tableau vous aspire d\'un coup. Vous retombez, indemnes, dans un atelier gigantesque.'],['kaito','Aucune porte. Évidemment.','angry']],
      choices:[
        {t:'Déchiffrer la salle : un tableau a un détail qui cloche',sub:'+1 heure',go:'a3_atelier',res:{nuit:1},aff:{rin:1}},
        {t:'Demander à Hoshino, caché derrière un rideau de toile — s\'il est là',sub:'Seulement si tu t\'es lié à lui',go:'a3_atelier',if:S=>(S.aff.hoshino||0)>=1,aff:{hoshino:1},set:{hoshino_help:1}},
        {t:'Tout brûler. Une toile de plus ou de moins…',sub:'Risqué',go:'a3_atelier',set:{brule:1}}]}),
    a3_atelier:{bg:'k_encre',lines:[
      [null,'L\'atelier s\'ouvre sur un ciel à l\'encre. Le démon est là, assis sur un tabouret, un pinceau en main. Il ne se retourne pas.'],
      ['peintre','Vous êtes en retard. Le tableau ne vous attendait que pour la dernière touche.','calm'],
      ['peintre','Je suis Lune Inférieure Quatre. Mais mon nom importe peu. Ce qui compte, c\'est le noir. Le noir qui reste quand tout est peint.','calm'],
      ['me','Pose ton pinceau. Pose-le, et je t\'accorde une mort rapide.','angry']],
      next:'a3_fight'},
    a3_fight:S=>({bg:'k_encre',lines:[
      [null,S.flags.hoshino_help?'Un sifflement : la lame d\'Hoshino traverse la toile, tranche le tabouret, et le démon hurle.':'Le Peintre se lève, laisse tomber un pinceau et en saisit un autre. Les murs se mettent à couler.'],
      ['peintre','Vous êtes la dernière couleur qui me manquait.','happy','shake']],
      combat:(S.aff.kaito||0)+(S.aff.sayo||0)>=3?'peintre_aide':'peintre',win:'a3_fin',lose:'a3_lose'}),
    a3_lose:{bg:'k_manoir',lines:[[null,'L\'encre t\'engloutit… puis se retire. Rin t\'a arraché au tableau d\'un coup de vent tranchant.'],['rin','Debout. Pas de mort aujourd\'hui. Reprends.']],choices:[{t:'Reprendre le combat',go:'a3_fight'}]},
    a3_fin:{bg:'k_aube',title:'Aube',kicker:'Dernière nuit',lines:[
      [null,'Le premier rayon traverse la verrière brisée. Les toiles s\'effritent, rendent leurs captifs un à un, hébétés, vivants.'],
      ['sayo','On a… on l\'a fait, hein ? Dis-moi qu\'on l\'a fait !','happy'],
      ['kaito','…Pas mal. Disons que tu as mérité mon respect. Un tout petit peu.','calm'],
      ['rin','Le Corps te recommandera comme Hashira candidat. Les Piliers ont une place libre, à l\'automne.'],
      [null,'Au loin, sur la crête, une silhouette : Hoshino, adossé à un arbre, lève une main en guise d\'adieu.']],
      next:'fin'},
    fin:S=>({bg:'k_torii',end:1,endKicker:'Épilogue',
      endTitle:(S.aff.kaito||0)>(S.aff.sayo||0)?'Le Souffle rival':(S.aff.sayo||0)>(S.aff.kaito||0)?'La Lame forgée':'La Voie du Pilier',
      endText:(S.aff.kaito||0)>(S.aff.sayo||0)?'Tu progresses dans la rivalité : Kaito te pousse plus loin que tu ne l\'aurais fait seul. Vous serez Piliers côte à côte, ou face à face.':(S.aff.sayo||0)>(S.aff.kaito||0)?'Sayo forgera ta lame de Pilier, un jour. Elle l\'a promis, entre deux éclats de rire.':'Seul parmi tous, ou au centre de tous : peu importe, la voie est la tienne.',lines:[]})
  }
};
