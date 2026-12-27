/* CHRONIQUES DES ÂMES — structure : carte de sagas, ordre libre, finale ouverte par les 4 lieux */
window.DATA = {
  fit:'shihakusho', aura:'#7fb8ff',
  id:'bleach', fx:'soul', cover:'b_hueco', kicker:'Chronique · Soul Society', title:'Chroniques<br>des Âmes',
  tagline:'Quatre lieux, un seul chemin : tu choisis l\'ordre des rencontres. Ce que les autres pensent de toi décidera de la dernière bataille.',
  defaultName:'Ichi', start:'prologue', res0:{},
  chars:{
    me:{name:'Toi',o:'#111',accent:'#fff',color:'#9fd2ff',x:['katana']},
    eiji:{name:'Eiji',s:'#e8c8a0',h:'#8a5a2a',hs:'short',x:['cheek','katana','ahoge'],o:'#5a4a3a',accent:'#ddd',color:'#ffb870',ex:'happy'},
    rindo:{name:'Capitaine Rindō',x:['cape'],s:'#f2dcc4',h:'#e4e4ec',hs:'long',o:'#e8e8f0',accent:'#3E7CB1',color:'#9fd2ff',ex:'calm'},
    maki:{name:'Lieutenante Maki',s:'#f2d4b4',h:'#222',hs:'pony',x:['glasses'],o:'#1a1a22',accent:'#fff',color:'#c0c8ff',ex:'angry'},
    hayate:{name:'Hayate',s:'#e8c4a0',h:'#b42a2a',hs:'spiky',x:['scar','band','katana'],o:'#22283a',accent:'#f55',color:'#ff7070',ex:'angry'},
    gill:{name:'Hollow errant',s:'#e8e8e8',h:'#222',hs:'none',x:['hollowmask'],e:'#f33',o:'#111',ex:'angry',color:'#ccc'},
    valkan:{name:'Valkan',s:'#e4e4ea',h:'#e8e8f0',hs:'mohawk',x:['hollowmask','scar'],e:'#6ff',o:'#f4f4f8',accent:'#222',ex:'calm',color:'#8ff'}
  },
  combats:{
    hollow:{name:'Hollow errant',portrait:{s:'#e8e8e8',h:'#222',hs:'none',x:['hollowmask'],e:'#f33',o:'#111',ex:'angry'},style:{frappe:2,garde:1,charge:1},adapt:0,power:0,
      tells:{frappe:'Il balance le bras comme pour un coup bas.',garde:'Il se replie, les bras croisés devant son masque.',charge:'Son corps tremble : une énergie noire monte dans sa gueule.'},
      hurt:['Le masque se fêle.','Il recule dans un cri rauque.'],taunt:['Il rit — d\'un rire de verre brisé.','Il t\'écrase au sol.'],winLine:'Le masque se brise. Une âme blanche s\'élève dans la nuit, libérée.',loseLine:'Tu t\'effondres… mais Eiji lance un caillou au visage du Hollow. Il fuit.'},
    hayate:{name:'Hayate',portrait:{s:'#e8c4a0',h:'#b42a2a',hs:'spiky',x:['scar','band'],o:'#22283a',accent:'#f55',ex:'angry'},style:{frappe:3,garde:1,charge:1},adapt:1,power:1,
      tells:{frappe:'Il fait craquer ses poings : il veut te frapper de face.',garde:'Il se plante comme un mur, épaules basses.',charge:'Il ferme les yeux, une aura rouge se resserre.'},
      hurt:['Il crache du sang et sourit.','Hayate encaisse sans broncher.'],taunt:['« C\'est tout ? »','« Même mon ombre frappe plus fort. »'],winLine:'« Pas mal, {name}. Je n\'oublie pas. Ce n\'est que la première manche. »',loseLine:'« Reviens quand tu auras appris à encaisser. »',releaseText:'reiatsu'},
    rindo:{name:'Capitaine Rindō',portrait:{s:'#f2dcc4',h:'#e4e4ec',hs:'long',o:'#e8e8f0',accent:'#3E7CB1',ex:'calm'},style:{frappe:1,garde:2,charge:2},adapt:3,power:5,
      tells:{frappe:'Il ne bouge pas, mais son thé a cessé de fumer.',garde:'Sa main repose sur la garde, sans la serrer.',charge:'L\'air se fait lourd, comme avant une pluie.'},
      hurt:['Rindō sourit : « Intéressant. »','Un pas en arrière. Un seul.'],taunt:['« Trop direct. »','« Tu respires comme quelqu\'un qui compte les coups. »'],winLine:'« …Tu m\'as fait reculer d\'un pas. Personne ne l\'avait fait depuis longtemps. »',loseLine:'« Pas encore. Mais tu as tenu quatre minutes. Beaucoup tiennent quarante secondes. »'},
    ville:{name:'Hollow des toits',portrait:{s:'#e8e8e8',h:'#222',hs:'none',x:['hollowmask'],e:'#fa3',o:'#222',ex:'angry'},style:{frappe:1,garde:1,charge:3},adapt:2,power:1,
      tells:{frappe:'Il s\'accroupit sur le toit, prêt à bondir.',garde:'Il s\'enroule sur lui-même, plaqué contre une cheminée.',charge:'Ses crocs s\'illuminent : il charge une énergie.'},
      hurt:['Des fissures s\'ouvrent sur son masque.','Il tombe d\'un toit à l\'autre.'],taunt:['Il disparaît puis réapparaît derrière toi.','Il crache un cri qui fait trembler les vitres.'],winLine:'Maki essuie sa lame : « Propre. Mais tu as trop attendu au troisième échange. »',loseLine:'Maki intervient en un éclair : « Reste derrière moi. »'},
    valkan:{name:'Valkan',portrait:{s:'#e4e4ea',h:'#e8e8f0',hs:'mohawk',x:['hollowmask','scar'],e:'#6ff',o:'#f4f4f8',accent:'#222',ex:'calm'},style:{frappe:2,garde:2,charge:2},adapt:4,power:4,release:'ton zanpakuto',releaseText:'reiatsu pur',
      tells:{frappe:'Valkan lève un doigt : une lance de lumière se forme.',garde:'Il croise les bras, le sable se soulève autour de lui.',charge:'Le ciel de Hueco Mundo se fend : il lève la main.'},
      hurt:['Son sourire s\'efface : « Enfin. »','Il recule de vingt mètres, en glissant sur le sable.'],taunt:['« Tu es drôle. Tu es drôle. »','« Mon dernier adversaire a tenu une seconde. »'],winLine:'Valkan s\'agenouille, un fin sourire aux lèvres : « Alors c\'est ça… la lumière qu\'on ne peut pas dévorer. »',loseLine:'Le monde devient blanc. Quelqu\'un hurle ton nom.'}
  },
  hud:S=>{
    const n=(k,l)=>`<span style="padding:3px 7px;border:1px solid var(--line);background:${S.flags[k]?'var(--accent)':'#0008'};color:${S.flags[k]?'#000':'#fff'}">${l}</span>`;
    return `<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;font-family:var(--fh);letter-spacing:1px;font-size:11px">${n('v_ruk','RUKONGAI')}${n('v_aca','ACADÉMIE')}${n('v_sei','SEIREITEI')}${n('v_viv','MONDE VIVANT')}<span style="color:var(--dim)">→</span>${n('v_fin','HUECO MUNDO')}</div>`;
  },
  recap:S=>`<p class="tag">Eiji ${S.aff.eiji||0} · Maki ${S.aff.maki||0} · Rindō ${S.aff.rindo||0}</p>`,
  scenes:{
    prologue:{bg:'b_rukongai',lines:[
      [null,'Tu ne te souviens pas être mort. Seulement du bruit, puis d\'un silence très blanc. Quand tu rouvres les yeux, tu es allongé dans une ruelle du Rukongai. Il pleut des cendres.'],
      ['eiji','Hé ! Il est vivant. *Façon de parler.* Bienvenue au Rukongai. Ici, on est tous des âmes. Et toi, tu as un drôle de poids. C\'est toi, la pression dans l\'air ?','happy'],
      ['me','Je… m\'appelle {name}. Je ne sais pas où je suis.','sad'],
      ['eiji','Moi, c\'est Eiji. Je te donne un conseil : ceux qui rêvent d\'être Shinigami finissent à l\'Académie ou dévorés. Les deux, c\'est du boulot.'],
      [null,'Au-dessus de la ville, une fissure noire dans le ciel. Un cri glacé tombe sur le quartier.'],
      ['eiji','Un Hollow ! Cours ! Non, attends — tu ne cours pas, toi…','sad','shake']],
      next:'hub',nextLabel:'Choisir où aller ▸'},
    hub:S=>({bg:'b_seireitei',lines:S.done&&0?[]:[[null,S.flags.v_ruk||S.flags.v_aca||S.flags.v_sei||S.flags.v_viv?'Tu inspires. Les quatre pressions spirituelles que tu as ressenties dessinent une carte dans ta tête. Où maintenant ?':'Le monde s\'ouvre devant toi : quatre endroits où ta pression spirituelle semble t\'appeler.']],
      choices:[
        {t:'🏚️ Le Rukongai — protéger le quartier d\'Eiji',sub:S.flags.v_ruk?'Terminé':'Combat · Hollow',go:'ruk1',if:S=>!S.flags.v_ruk},
        {t:'🏫 L\'Académie — l\'épreuve du duel',sub:S.flags.v_aca?'Terminé':'Duel · Hayate',go:'aca1',if:S=>!S.flags.v_aca},
        {t:'🏯 Le Seireitei — audience du Capitaine Rindō',sub:S.flags.v_sei?'Terminé':'Dialogue · Épreuve',go:'sei1',if:S=>!S.flags.v_sei},
        {t:'🌃 Le Monde des Vivants — patrouille avec Maki',sub:S.flags.v_viv?'Terminé':'Mission · Hollow',go:'viv1',if:S=>!S.flags.v_viv},
        {t:'🌑 Franchir la fissure : le Hueco Mundo',sub:'Disponible quand tout le monde t\'a connu',go:'fin1',if:S=>S.flags.v_ruk&&S.flags.v_aca&&S.flags.v_sei&&S.flags.v_viv}]}),
    /* ----- Rukongai ----- */
    ruk1:{bg:'b_rukongai',lines:[
      [null,'Le Hollow entre dans le quartier. Une famille se terre sous un porche, un enfant hurle. Eiji est planté devant eux, les bras écartés, mains vides.'],
      ['eiji','Je ne peux rien faire, mais je ne vais pas courir non plus ! Si c\'est un âne, autant que ce soit un âne têtu !','angry']],
      choices:[
        {t:'Passer devant Eiji et l\'attirer sur un toit',aff:{eiji:1},go:'ruk2',set:{ruk_heros:1}},
        {t:'Attaquer de front, sans plan',go:'ruk2',set:{ruk_front:1}},
        {t:'Crier à Eiji de se mettre à l\'abri, et d\'évacuer les autres',aff:{eiji:2},go:'ruk2',set:{ruk_evac:1}}]},
    ruk2:{bg:'b_duel',lines:[
      ['gill','Âmeeee… Âmeeee… Donne-moi ton âme…','angry','shake'],
      [null,'Quelque chose s\'éveille dans ta paume. Un manche. Un poids.']],
      combat:'hollow',win:'ruk3',lose:'ruk_lose'},
    ruk_lose:{bg:'b_rukongai',lines:[[null,'La douleur te cloue au sol. Le Hollow se dresse… puis recule : Eiji lui lance un seau de pierres. Ridicule, héroïque.'],['eiji','Reprends-toi ! On est deux, ça fait deux fois moins peur !','angry']],choices:[{t:'Relancer le combat',go:'ruk2'}]},
    ruk3:{bg:'b_rukongai',lines:[
      [null,'Le Hollow s\'effondre. Une âme blanche et lumineuse s\'élève dans le ciel, légère.'],
      ['eiji','Tu viens de faire un Konsō sans y penser. Tu sais ce que ça veut dire ? Qu\'on ne t\'a pas jeté ici par hasard.','happy'],
      ['eiji','Je ne suis pas fort, {name}. Mais je serai ton ami le plus bruyant. Va. Je garde le quartier.']],
      next:'hub',onEnter:S=>{S.flags.v_ruk=1;}},
    /* ----- Académie ----- */
    aca1:{bg:'b_academie',lines:[
      [null,'L\'Académie des Arts Spirituels. Dans la cour, un cercle de sable. Un élève au crâne ceint d\'un bandeau rouge te dévisage.'],
      ['hayate','Alors c\'est toi, le nouveau qui a fait trembler le Rukongai. Hayate. Cinquième de la promotion. Enfin, bientôt premier.','angry'],
      ['hayate','Duel d\'évaluation. Si tu perds, tu fais le ménage des dortoirs. Si je perds… je te dois une faveur.','angry']],
      choices:[
        {t:'« Accepté. Mais pas de ménage : si je gagne, tu m\'apprends ta technique. »',go:'aca2',set:{aca_pari:1}},
        {t:'« Pas besoin de pari. Montrons-nous. »',go:'aca2',aff:{rindo:1}},
        {t:'Refuser poliment : « Je ne suis pas là pour t\'écraser. »',go:'aca2_refus'}]},
    aca2_refus:{bg:'b_academie',lines:[['hayate','Refuser ? À l\'Académie ? Tu viens de me traiter de faible devant tout le monde.','angry'],[null,'Il charge sans attendre.','shake']],next:'aca3'},
    aca2:{bg:'b_academie',lines:[[null,'Une foule d\'élèves forme un cercle. Les kimonos blancs flottent comme des banderoles.']],next:'aca3'},
    aca3:{bg:'b_duel',lines:[['hayate','Prépare-toi !','angry','shake']],combat:'hayate',win:'aca4',lose:'aca_lose'},
    aca_lose:{bg:'b_academie',lines:[['hayate','…Ça suffit. Tu tiens plus longtemps que le dernier. Reviens demain.','angry']],choices:[{t:'Demander une revanche immédiate',go:'aca3'}]},
    aca4:{bg:'b_academie',lines:[
      [null,'Hayate s\'essuie la bouche, le regard encore sauvage, puis tend la main d\'un geste maladroit.'],
      ['hayate','{name}. Je ne reconnais pas souvent mes défaites. Une fois. Pas deux.','angry'],
      ['maki','Intéressant duel. Lieutenante Maki, Division 6. Je cherche un élève capable de tenir une patrouille. Cela t\'intéresse ?','angry']],
      next:'hub',onEnter:S=>{S.flags.v_aca=1;}},
    /* ----- Seireitei ----- */
    sei1:{bg:'b_seireitei',lines:[
      [null,'Le Seireitei est trop blanc pour être honnête. Des tours claires sans une ombre. Un garde te conduit dans une salle de thé.'],
      ['rindo','Assieds-toi. Si tu restes debout, tu auras l\'air de quelqu\'un qui compte bientôt partir.','calm'],
      ['rindo','Capitaine Rindō, Division 13. On dit que tu étais Hollow dans une autre vie. Ne t\'en offusque pas : on le dit de tous les gens intéressants.'],
      ['rindo','Dis-moi : pourquoi souhaites-tu devenir Shinigami ?']],
      choices:[
        {t:'« Pour protéger ceux qui ne le peuvent pas. »',aff:{rindo:2},go:'sei2',set:{sei_prot:1}},
        {t:'« Parce que je n\'ai pas le choix. Je suis ce que je suis. »',aff:{rindo:1},go:'sei2',set:{sei_dest:1}},
        {t:'« Pour devenir plus fort que n\'importe quel Capitaine. »',go:'sei2',set:{sei_orgueil:1}}]},
    sei2:{bg:'b_seireitei',lines:[
      ['rindo','Intéressant. Les trois réponses sont vraies à leur façon. Cela dit… une conversation n\'est pas un acte.','calm'],
      [null,'Le thé cesse de fumer. L\'air devient lourd, une pression qui te plaque contre le sol.'],
      ['rindo','Montre-moi ce que tu ferais si je te refusais.','calm','shake']],
      combat:'rindo',win:'sei3',lose:'sei3_lose'},
    sei3_lose:{bg:'b_seireitei',lines:[
      [null,'Tu touches le sol. Rindō repose sa tasse sans une goutte renversée.'],
      ['rindo','Quatre minutes. Beaucoup tombent en quarante secondes. Ce que tu ressens maintenant n\'est pas l\'échec : c\'est l\'appétit.','calm'],
      ['rindo','Tu n\'as pas besoin de me battre. Tu as besoin de revenir.']],
      next:'hub',onEnter:S=>{S.flags.v_sei=1;S.flags.rindo_tiens=1;S.aff.rindo=(S.aff.rindo||0)+1;}},
    sei3:{bg:'b_seireitei',lines:[
      [null,'Rindō recule d\'un pas. Il baisse les yeux sur la tasse brisée à ses pieds. Un silence long.'],
      ['rindo','Je suis à la fois très content et très ennuyé. Tu viens de me coûter une excellente porcelaine. Reviens me voir quand le monde sera moins calme.','calm']],
      next:'hub',onEnter:S=>{S.flags.v_sei=1;S.flags.rindo_gagne=1;S.aff.rindo=(S.aff.rindo||0)+2;}},
    /* ----- Monde des Vivants ----- */
    viv1:{bg:'b_monde',lines:[
      [null,'Karakura-like. Une ville de néons et de pluie. Maki te rejoint sur un toit, les bras croisés.'],
      ['maki','Règle numéro un : ne parle pas pendant la traque. Règle numéro deux : si tu doutes, tu recules. Règle numéro trois : je décide de la règle numéro un.','angry'],
      ['me','Compris. Enfin je crois.'],
      ['maki','Un Hollow s\'est nourri de trois vivants cette semaine. On le prend avant l\'aube.']],
      choices:[
        {t:'Suivre scrupuleusement le plan de Maki',aff:{maki:2},go:'viv2',set:{viv_plan:1}},
        {t:'Proposer une alternative : attirer le Hollow dans un parc vide',aff:{maki:1},go:'viv2',set:{viv_idee:1}},
        {t:'Foncer seul pendant que Maki tarde',go:'viv2',set:{viv_seul:1}}]},
    viv2:{bg:'b_monde',lines:[
      ['gill','Âmeeee… des âmes vivantes… j\'ai si faim…','angry','shake'],
      ['maki','C\'est maintenant. Fais bien attention à son cou.','angry']],
      combat:'ville',win:'viv3',lose:'viv_lose'},
    viv_lose:{bg:'b_monde',lines:[[null,'Tu tombes d\'un toit à l\'autre. Maki te rattrape par le col.'],['maki','Respire. Je t\'ai dit : si tu doutes, tu recules. Recommence.','angry']],choices:[{t:'Retourner au combat',go:'viv2'}]},
    viv3:{bg:'b_monde',lines:[
      [null,'Le Hollow s\'évapore en poussière blanche. Une aube grise éclaire les toits.'],
      ['maki','…Pas mal. Je note : ne laisse jamais tes nerfs conduire ton épée. Toutefois, tu as mon respect.','calm'],
      ['maki','Et si jamais le Seireitei te regarde de travers, la Division 6 te couvrira. C\'est dit.','calm']],
      next:'hub',onEnter:S=>{S.flags.v_viv=1;}},
    /* ----- Finale ----- */
    fin1:{bg:'b_hueco',title:'Hueco Mundo',kicker:'Dernière saga',lines:[
      [null,'La fissure s\'ouvre devant toi comme une bouche. De l\'autre côté, le sable blanc et une lune au croissant fin.'],
      ['valkan','Un Shinigami. Seul. Quelle audace. Quelle bêtise.','calm'],
      ['valkan','Valkan, Arrancar. Je ne veux pas te tuer. Je veux savoir ce que tu portes. Il y a longtemps qu\'on ne m\'a pas apporté un souffle aussi riche.','calm']],
      next:'fin2'},
    fin2:S=>({bg:'b_hueco',lines:[
      ...(S.aff.eiji>=3?[['eiji','Je suis pas fort ! Mais je suis venu !','happy','flash']]:[]),
      ...(S.aff.maki>=3?[['maki','Trois règles. Écoute-les maintenant.','angry']]:[]),
      ...(S.aff.rindo>=3?[['rindo','Je n\'aime pas me déplacer. Aujourd\'hui, je fais une exception.','calm']]:[]),
      ...(!(S.aff.eiji>=3||S.aff.maki>=3||S.aff.rindo>=3)?[[null,'Personne ne répond. Tu es seul, face à un adversaire dont la pression dessine un cercle dans le sable.']]:[]),
      ['valkan','Montre-moi ta lumière.','calm','shake']],
      combat:'valkan',win:'fin3',lose:'fin_lose'}),
    fin_lose:{bg:'b_hueco',lines:[[null,'Le monde devient blanc. Quelqu\'un hurle ton nom. Valkan t\'observe une longue seconde.'],['valkan','Je te laisse une seconde chance, parce que je suis curieux.','calm']],choices:[{t:'Reprendre le combat',go:'fin2'}]},
    fin3:{bg:'b_hueco',lines:[
      [null,'Valkan s\'agenouille. La lune au croissant se reflète dans le sable. Le silence retombe comme de la neige.'],
      ['valkan','Quelqu\'un d\'autre me détruira un jour. Ce ne sera pas toi, car tu es du genre à épargner.','calm'],
      ['valkan','Prends mon masque. Qu\'il serve de preuve… ou de rappel.']],
      next:'end'},
    end:S=>({bg:'b_seireitei',end:1,endKicker:'Épilogue',
      endTitle:S.aff.rindo>=S.aff.maki&&S.aff.rindo>=S.aff.eiji?'Troisième siège de la Division 13':S.aff.maki>=S.aff.eiji?'Lieutenant de la Division 6':'L\'ami des âmes',
      endText:S.aff.rindo>=S.aff.maki&&S.aff.rindo>=S.aff.eiji?'Rindō t\'a offert un siège et une tasse de thé qu\'il refuse de partager. Un accord tacite.':S.aff.maki>=S.aff.eiji?'Maki t\'a pris sous son aile. Elle ne le dira jamais, mais elle est fière.':'Eiji est resté fidèle : quartier, taverne, tempête. Ce sont les gens simples qui tiennent le monde.',lines:[]})
  }
};
