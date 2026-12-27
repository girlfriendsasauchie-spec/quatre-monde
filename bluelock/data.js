/* ÉPREUVES DU BLUE LOCK — structure : tournoi en 4 manches (bracket), vestiaire entre chaque match, repêchage unique */
window.DATA = {
  fit:'jersey', aura:'#ff7a4a',
  id:'bluelock', fx:'spark', cover:'f_stade', kicker:'Chronique · Cinq ans après', title:'Épreuves<br>du Blue Lock',
  tagline:'Le Blue Lock existe depuis cinq ans. Aujourd\'hui, la sélection du onze national : quatre manches, une seule chance de repêchage. Ton ego sera ton arme ou ta perte.',
  defaultName:'Kai', start:'ouverture', res0:{round:1,ego:0,team:0,repechage:1},
  chars:{
    me:{name:'Toi',o:'#1b4c8c',accent:'#e8562e',color:'#6fc3ff',x:[]},
    kuze:{name:'Coach Kuze',s:'#e8cfa8',h:'#222',hs:'short',x:['glasses'],o:'#101a2a',accent:'#6fc3ff',color:'#cfe',ex:'calm'},
    kuroha:{name:'Raiden Kuroha',s:'#f0cfa8',h:'#e8562e',hs:'spiky',x:['earring','scar'],o:'#7a1a1a',accent:'#fff',color:'#ff8a5a',ex:'angry'},
    haru:{name:'Haru Minase',s:'#f6dcc0',h:'#5a8ae0',hs:'bob',x:['cheek'],o:'#1a3a6a',accent:'#fff',color:'#8ac0ff',ex:'sad'},
    omura:{name:'Teppei Ōmura',s:'#c68e62',h:'#222',hs:'mohawk',x:[],o:'#2a6a2a',accent:'#fd4',color:'#8f8',ex:'happy'},
    mizuno:{name:'Daigo Mizuno',s:'#e8c8a8',h:'#d8d8e0',hs:'short',x:['scar'],o:'#e8e8f0',accent:'#e00',color:'#fff',ex:'calm'}
  },
  combats:{
    kuroha:{name:'Kuroha',keeper:'Pre-sélection',portrait:{s:'#f0cfa8',h:'#e8562e',hs:'spiky',x:['earring','scar'],o:'#7a1a1a',ex:'angry'},style:{tacle:3,bloc:1,recul:1},
      tells:{tacle:'Il fait un pas en avant, déjà prêt à tacler.',bloc:'Il se plante, jambes écartées : un mur.',recul:'Il glisse un pied en arrière, il laisse l\'espace.'},
      beaten:['Il tombe sur un genou.','Il pivote dans le vide.'],wins:['il te chipe le ballon d\'un seul geste.','te le reprend aussitôt.'],winLine:'Les tribunes explosent. Kuroha frappe le sol du poing.',loseLine:'« Trop lent, Numéro 9. »'},
    duo:{name:'Le duo d\'élite',keeper:'Okamoto',portrait:{s:'#f2d4b4',h:'#222',hs:'short',x:['glasses'],o:'#2a2a4a',ex:'calm'},style:{tacle:1,bloc:2,recul:2},
      tells:{tacle:'L\'un des deux se détache, plein d\'agressivité.',bloc:'Ils se resserrent, épaule contre épaule.',recul:'Ils reculent en bloc, ouvrant un couloir.'},
      beaten:['Le duo se désunit un instant.','Une passe ratée.'],wins:['ils ferment l\'angle à deux.','te coupent la route.'],winLine:'Haru lève le poing, le visage inondé de larmes. « On l\'a fait… on l\'a fait ! »',loseLine:'Ils se sourient : « Trop prévisible. »'},
    equipeb:{name:'Équipe B',keeper:'Daido',portrait:{s:'#e8c4a0',h:'#111',hs:'spiky',x:['scar'],o:'#1a4a2a',ex:'angry'},style:{tacle:1,bloc:3,recul:1},
      tells:{tacle:'Un défenseur sort sur toi, la jambe armée.',bloc:'Cinq joueurs en ligne : un mur humain.',recul:'La ligne recule, tout le monde se replie.'},
      beaten:['La ligne se déchire.','Un défenseur trébuche sur sa propre jambe.'],wins:['le mur te repousse.','ils te prennent le ballon à cinq.'],winLine:'Un cri unanime : ton équipe vient de passer le troisième tour.',loseLine:'Le mur de l\'Équipe B se referme.'},
    u20:{name:'Équipe U-20',keeper:'Mizuno',portrait:{s:'#e8c8a8',h:'#d8d8e0',hs:'short',x:['scar'],o:'#e8e8f0',ex:'calm'},style:{tacle:2,bloc:2,recul:2},
      tells:{tacle:'Le capitaine avance, tendu comme un arc.',bloc:'Deux défenseurs se rapprochent pour te couvrir.',recul:'La ligne recule d\'un pas, une invitation à frapper.'},
      beaten:['Le capitaine s\'incline d\'un cheveu.','La défense nationale bouge enfin.'],wins:['le capitaine te lit comme un livre.','ils jouent la perfection.'],winLine:'Le stade tout entier retient son souffle, puis s\'embrase. « Mizuno est battu ! »',loseLine:'« C\'était bien. Pas assez. »'}
  },
  hud:S=>{
    const labels=['1v1','2v2','5v5','FINALE'];
    const r=S.res.round||1;
    return `<div style="display:flex;gap:5px;align-items:center;font-family:var(--fh);letter-spacing:1px;font-size:11px">${labels.map((l,i)=>`<span style="padding:4px 8px;border:1px solid ${i+1===r?'var(--accent)':'var(--line)'};background:${i+1<r?'#2a7a4a':i+1===r?'var(--accent)':'#0008'};color:${i+1===r?'#000':'#fff'};clip-path:polygon(8% 0,100% 0,92% 100%,0 100%)">${l}</span>`).join('')}<span style="margin-left:auto;background:#0008;padding:4px 8px;border:1px solid var(--line)">🔥 ${S.res.ego||0} · 🤝 ${S.res.team||0}</span></div>`;
  },
  recap:S=>`<p class="tag">Ego ${S.res.ego||0} · Esprit d'équipe ${S.res.team||0}</p>`,
  scenes:{
    ouverture:{bg:'f_tunnel',lines:[
      [null,'Cinq ans. Cinq ans que le Blue Lock existe, que la meilleure équipe du monde se forge dans ses couloirs. Ce soir, la sélection finale du onze qui représentera le pays.'],
      ['kuze','Je te résume : quatre manches. Tu perds une manche, tu as droit à un seul repêchage. Tu perds deux fois, tu rentres chez toi. Compris ?','calm'],
      ['kuze','Un dernier point : l\'équipe ne se compose pas de onze égoïstes. Mais elle ne se compose pas non plus de onze obéissants. À toi de trouver le point d\'équilibre.','calm'],
      ['me','Compris. Je suis…']],
      choices:[
        {t:'Attaquant — je marque, point.',sub:'Départ : Ego +1',go:'r1_vest',set:{pos:'attaquant'},res:{ego:1}},
        {t:'Ailier — je crée l\'espace et je le brûle.',sub:'Ballons : équilibre',go:'r1_vest',set:{pos:'ailier'}},
        {t:'Milieu — je lis le jeu, je tisse les passes.',sub:'Départ : +1 ballon',go:'r1_vest',set:{pos:'milieu'},res:{team:1}}]},
    r1_vest:{bg:'f_vestiaire',title:'Manche 1',kicker:'Le 1 contre 1',lines:[
      [null,'Le vestiaire sent le gazon, le désinfectant et l\'angoisse. Un joueur tape sa cheville contre un casier, sans s\'arrêter.'],
      ['kuroha','Numéro quel ? Peu importe. Je vais t\'écraser en trois touches, alors épargne-moi tes discours.','angry'],
      ['haru','…Ne l\'écoute pas. Il fait ça à tout le monde. Je suis Haru. Je suis… nerveux, d\'habitude.','sad'],
      ['omura','Moi, c\'est Ōmura ! Je suis gardien. Si tu cherches quelqu\'un pour arrêter tes pénos à l\'entraînement, je suis là !','happy']],
      choices:[
        {t:'Défier Kuroha ouvertement : « Trois touches, mais pour toi. »',go:'r1_match',res:{ego:1},set:{defi:1}},
        {t:'Rassurer Haru : « On gagnera ensemble. »',go:'r1_match',res:{team:1},aff:{haru:1}},
        {t:'Ne pas répondre. Te concentrer sur ton échauffement.',go:'r1_match'}]},
    r1_match:{bg:'f_cage',lines:[
      [null,'La cage grillagée se referme derrière toi. Les projecteurs s\'allument, l\'horloge affiche cinq minutes. Kuroha crache dans ses mains.'],
      ['kuroha','Première touche : mon ballon !','angry','shake']],
      combat:'kuroha',win:'r1_fin',lose:'r_lose'},
    r1_fin:{bg:'f_vestiaire',onEnter:S=>{S.res.round=2;},lines:[
      [null,'Le sifflet retentit. Kuroha, assis sur le sol, regarde ses mains, comme s\'il y cherchait quelque chose de perdu.'],
      ['kuroha','…Ça m\'énerve. Mais ça m\'énerve bien. Je veux la revanche en finale.','angry'],
      ['kuze','Premier tour validé. Il reste trois manches. Tu auras un partenaire pour la suivante.','calm']],
      next:'r2_vest'},
    r2_vest:{bg:'f_vestiaire',title:'Manche 2',kicker:'Le 2 contre 2',lines:[
      ['kuze','Seconde épreuve : 2 contre 2. Tu choisis ton partenaire. Il ne peut pas refuser.','calm']],
      choices:[
        {t:'Choisir Haru, le milieu timide',sub:'+1 ballon, lien',go:'r2_haru',aff:{haru:2},res:{team:1}},
        {t:'Choisir Kuroha, ton rival',sub:'Ego +1, tension',go:'r2_kuroha',res:{ego:1},set:{p_kuroha:1}},
        {t:'Choisir Ōmura, le gardien (pour changer)',sub:'Stratégie du pas de côté',go:'r2_omura',res:{team:1},set:{p_omura:1}}]},
    r2_haru:{bg:'f_vestiaire',lines:[['haru','Tu… tu m\'as choisi ? Pourquoi ?','sad'],['me','Parce que tu vois des choses que je ne vois pas.'],['haru','…Je ferai de mon mieux. Non. Je ferai plus que ça.','happy']],next:'r2_match'},
    r2_kuroha:{bg:'f_vestiaire',lines:[['kuroha','Moi ? Avec toi ? Hmph. Tant que tu ne vises pas mes ballons.','angry'],['me','Je ne partage pas ce qui est à moi. Mais les passes, je les offre.'],['kuroha','…Tu es étrange.','calm']],next:'r2_match'},
    r2_omura:{bg:'f_vestiaire',lines:[['omura','Moi ? Mais je suis gardien !','happy'],['me','Justement. Les attaquants adverses regardent toujours ailleurs que dans le but vide.']],next:'r2_match'},
    r2_match:{bg:'f_cage',lines:[['kuze','Début du match. Dix minutes.','calm']],combat:'duo',win:'r2_fin',lose:'r_lose'},
    r2_fin:{bg:'f_vestiaire',onEnter:S=>{S.res.round=3;},lines:[
      [null,'Un but, un autre, et la cage s\'illumine d\'un bleu électrique. Le tableau affiche : *Qualifiés*.'],
      ['kuze','Bien. Troisième manche : 5 contre 5, en conditions réelles. Je veux que tu me montres comment tu fais jouer les autres.','calm']],
      next:'r3_vest'},
    r3_vest:{bg:'f_pluie',title:'Manche 3',kicker:'Le 5 contre 5',lines:[
      [null,'Sous une pluie battante, les cinq joueurs de ton équipe se tiennent en cercle. Le capitaine, c\'est toi, par défaut.'],
      ['haru','Quel plan ? On joue serré, ou on attaque ?','sad'],
      ['omura','Moi, je tiens ma cage. Mais si ça vous va, je me sens l\'âme d\'un sauveur !','happy']],
      choices:[
        {t:'Jouer collectif : « On passe, on construit, on avance ensemble. »',go:'r3_match',res:{team:2},set:{collectif:1}},
        {t:'Jouer percutant : « Donnez-moi le ballon, je m\'occupe du reste. »',go:'r3_match',res:{ego:2},set:{egoiste:1}},
        {t:'Alterner : « Au feeling. »',go:'r3_match',res:{ego:1,team:1}}]},
    r3_match:{bg:'f_pluie',lines:[['kuze','Coup d\'envoi.','calm']],combat:'equipeb',win:'r3_fin',lose:'r_lose'},
    r3_fin:{bg:'f_vestiaire',onEnter:S=>{S.res.round=4;},lines:[
      [null,'Boue, sueur, larmes de rage. Ton équipe tient bon jusqu\'au bout.'],
      ['kuze','Finale. Équipe U-20 nationale. Leur gardien, Mizuno, n\'a pas encaissé depuis quarante matchs.','calm'],
      ['kuze','C\'est à toi, maintenant. Dis-moi ce que tu veux être.','calm']],
      choices:[
        {t:'« Le meilleur buteur du monde. »',go:'r4_tunnel',res:{ego:2},set:{fin_ego:1}},
        {t:'« Le meilleur coéquipier du meilleur onze. »',go:'r4_tunnel',res:{team:2},set:{fin_team:1}},
        {t:'« Les deux. Il faut juste choisir le bon moment. »',go:'r4_tunnel',res:{ego:1,team:1},set:{fin_deux:1}}]},
    r4_tunnel:{bg:'f_tunnel',title:'Finale',kicker:'Le Onze National',lines:[
      [null,'Le tunnel menant à la pelouse est bordé de lumières bleues. Au bout, le rugissement d\'un stade de soixante mille personnes.'],
      ['mizuno','Alors c\'est toi, le Numéro 9 de la sélection. Je suis Mizuno. Je ne dis jamais « bonne chance », c\'est une insulte.','calm'],
      ['mizuno','Je dis : fais-moi plaisir.','calm']],
      next:'r4_match'},
    r4_match:S=>({bg:'f_finale',lines:[
      ...(S.res.team>=3?[['haru','Je suis là. À ta droite. Toujours.','happy','flash']]:[]),
      ...(S.res.ego>=3?[['kuroha','N\'oublie pas : tu me dois une revanche.','angry','flash']]:[]),
      [null,'Le sifflet retentit. Mizuno ajuste ses gants, calme comme un lac.']],
      combat:'u20',win:'fin',lose:'r_lose'}),
    r_lose:S=>({bg:'f_vestiaire',lines:S.res.repechage>0
      ? [['kuze','Tu as perdu cette manche. Tu as un repêchage. Un seul. Utilise-le comme il se doit.','calm']]
      : [['kuze','Deux défaites. Ton parcours s\'arrête là. Je suis désolé.','calm'],[null,'Le Blue Lock ne garde que ceux qui reviennent, mais ne rappelle jamais ceux qui sont éliminés deux fois. La porte du couloir se referme.']],
      choices: S.res.repechage>0
        ? [{t:'Utiliser le repêchage et rejouer cette manche',go:S=>['','r1_match','r2_match','r3_match','r4_match'][S.res.round],fn:S=>{S.res.repechage--;}}]
        : [{t:'Recommencer le tournoi depuis le début',go:'ouverture',fn:S=>{S.res={round:1,ego:0,team:0,repechage:1};}}]}),
    fin:S=>({bg:'f_finale',lines:[
      [null,'Le ballon file, effleure la barre, retombe… dans le filet. Mizuno, à genoux, ne bouge pas pendant trois secondes.'],
      ['mizuno','…Quarante et un matchs. Je t\'en dois une.','calm'],
      ['kuze','Voilà. Le onze est complet.','calm'],
      ['omura','On l\'a fait ! Je pleure pas, c\'est la pluie !','happy']],
      next:'epilogue'}),
    epilogue:S=>({bg:'f_stade',end:1,endKicker:'Épilogue',
      endTitle:S.res.ego>S.res.team+1?'Le Prédateur':S.res.team>S.res.ego+1?'Le Chef d\'orchestre':'Le Numéro 9 complet',
      endText:S.res.ego>S.res.team+1?'Tu as brûlé chaque défense, et marqué plus que tous. Les équipes adverses redoutent désormais ton nom.':S.res.team>S.res.ego+1?'Sans toi, les passes ne trouvaient personne. Avec toi, le onze joue comme un seul organisme.':'Tu as su être égoïste quand il le fallait, généreux le reste du temps. La seule vraie recette.',lines:[]})
  }
};
