/* ===== GÉNÉRATEUR D'AVENTURES ALÉATOIRES : une graine → une quête, des alliés, des lieux, des épreuves, des combats et une fin ===== */
const Gen = (()=>{
  /* ---------- hasard à graine ---------- */
  function rng(seed){ let a = seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
  const newSeed = ()=> Math.floor(Math.random()*900000)+100000;
  const parseSeed = v => { v=String(v||'').trim(); if(!v) return newSeed(); let h=0; if(/^\d+$/.test(v)) return (+v)>>>0 || newSeed(); for(const c of v) h=(Math.imul(h,31)+c.charCodeAt(0))>>>0; return h||newSeed(); };

  /* ---------- lexique par univers ---------- */
  const LEX = {
    kimetsu:{
      accent:'#E8803A', power:'souffle', enemy:'démon', unit:'nuit',
      names:['Hanae','Tōma','Chiyo','Rokurō','Suzu','Daigo','Mitsuki','Genji','Akane','Shōta','Fuyuko','Jinpachi'],
      mentors:['Maître Ibuki','Maîtresse Seiran','Maître Dōsetsu','Maîtresse Kaoruko'],
      foes:[['Yamimaru','le Tisseur de Brumes'],['Nurebō','le Collectionneur de Voix'],['Onibi','la Mangeuse de Lanternes'],['Kagetsune','l\'Ogre des Glycines noires']],
      minions:['Démon des ruelles','Rôdeur de cyprès','Ombre affamée','Enfant-lanterne','Démon des puits'],
      places:[['k_foret','la forêt de cyprès'],['k_village','un village endormi'],['k_torii','le sentier des torii'],['k_manoir','un manoir aux volets clos'],['k_aube','la crête avant l\'aube'],['k_encre','une galerie tapissée d\'encre']],
      bossBg:'k_encre',
      tiers:[['ogre','lanterne_faible'],['ogre_fort','lanterne'],['peintre_aide','peintre']],
      quests:[
        {title:'La nuit des lanternes', goal:'Atteindre le col avant l\'aube', intro:['Un corbeau tombe à tes pieds, une lettre nouée à la patte : trois villages ont cessé de répondre. Chaque nuit, une lanterne s\'allume dans les montagnes… et quelqu\'un disparaît.','{mentor} te remet la mission : atteindre le col avant l\'aube et savoir qui allume ces lumières.']},
        {title:'Le chant sous la glycine', goal:'Faire taire la voix des glycines', intro:['On raconte qu\'une voix de femme chante sous les glycines noires. Ceux qui la suivent ne reviennent pas — mais on retrouve leurs sandales, bien rangées.','{mentor} fronce les sourcils : « Bouche-toi les oreilles si tu veux, mais va jusqu\'au bout. »']},
        {title:'Le forgeron muet', goal:'Retrouver le forgeron de l\'Ordre', intro:['Le forgeron qui fabrique vos lames n\'a pas rendu sa dernière commande. Sa forge brûle jour et nuit, mais personne n\'y entre.','{mentor} dépose un fourreau vide dans tes mains : « Ramène-le plein. Ou ramène-le, tout court. »']}
      ],
      obstacles:[
        {d:'Un pont de cordes pourri enjambe un ravin. En contrebas, quelque chose respire.', f:'te lances en courant sur les planches', r:'coupes les cordes d\'un côté pour faire balancer le pont', c:'calmes ta respiration et avances planche après planche'},
        {d:'Une brume épaisse avale le sentier. Des voix d\'enfants y rient, très loin.', f:'fonces droit devant, lame au clair', r:'laisses un fil de chanvre derrière toi pour ne pas t\'égarer', c:'t\'immobilises et écoutes laquelle des voix ment'},
        {d:'Des glycines noires se referment sur la porte du manoir, serrées comme des poings.', f:'tranches les lianes à coups de lame', r:'les brûles avec la lanterne que tu as volée', c:'poses la main sur la porte et attends qu\'elles s\'ouvrent'},
        {d:'Un puits sans fond, une corde, et une comptine qui monte des profondeurs.', f:'descends à la force des bras', r:'jettes une pierre pour compter les secondes avant de descendre', c:'chantes la fin de la comptine, doucement'},
        {d:'Un escalier de pierre interminable. À chaque palier, une statue a tourné la tête.', f:'montes quatre à quatre sans les regarder', r:'comptes les marches et repères celle qui ment', c:'salues chaque statue comme on salue des morts'}
      ],
      reveals:['Dans la cendre d\'un foyer, tu trouves un talisman de l\'Ordre déchiré. Quelqu\'un des vôtres est passé ici avant toi — et n\'a pas appelé de renforts.','Sur un mur, une phrase tracée à l\'encre : « Ceux qui chassent finissent par ressembler à ce qu\'ils chassent. » La calligraphie ressemble à celle de {mentor}.','Un corbeau messager, mort depuis des semaines, porte un rapport jamais lu : l\'Ordre savait.','Des empreintes de sandales entrent dans le manoir. Aucune n\'en sort. L\'une est d\'une taille d\'enfant, fraîche encore.'],
      intel:['la porte de l\'ouest n\'est gardée qu\'à la tombée de la nuit','le démon déteste le bruit des clochettes','les lanternes s\'éteignent quand on prononce un nom véritable'],
      ambush:['Une odeur de sang tiède. Quelque chose te suit depuis le dernier carrefour.','Les lanternes s\'éteignent une à une. Dans le noir, des griffes raclent la pierre.','Une silhouette se détache de l\'ombre, trop grande, trop souriante.'],
      camp:['Un feu de camp bas, des braises rouges, le crépitement des branches. Tu peux enfin dénouer tes bandages.','Une grange vide, de la paille, un toit qui ne fuit presque pas. L\'endroit parfait pour souffler.'],
      taunts:['« Tu sens bon, petit chasseur. Tu sens la peur. »','« Je t\'ai vu arriver depuis la lune dernière. »','« Ton Ordre est vieux. Ma faim est plus vieille. »'],
      endings:{ok:['L\'aube se lève sur la montagne. Le démon se défait en cendres légères, et les lanternes s\'éteignent d\'elles-mêmes.','Les villages du nord peuvent rallumer leurs feux sans crainte.'],fall:'Les corbeaux ne trouvent plus ton nom dans le registre. La nuit a gagné — pour cette fois.',rescued:'Tu t\'effondres… et des bras te hissent hors de l\'ombre. Les tiens t\'ont retrouvé à temps. Tu vivras, et la prochaine nuit sera la bonne.'}
    },
    bleach:{
      accent:'#7fb8ff', power:'reiatsu', enemy:'Hollow', unit:'jour',
      names:['Kaede','Rōga','Mizuki','Sōji','Tsubaki','Haruto','Nagisa','Genkai','Fuyu','Ibuki','Shiori','Ryūsei'],
      mentors:['Lieutenant Sōma','Capitaine Aizen-Hare','Lieutenante Yūka','Capitaine Orochi'],
      foes:[['Gorrash','le Dévoreur d\'Âmes'],['Vyrel','l\'Écho du Désert'],['Nokturne','la Reine des Masques'],['Ashkal','le Prince de Cendres']],
      minions:['Hollow rampant','Gillian errant','Âme dévoyée','Hollow aux mille bouches','Adjuchas affamé'],
      places:[['b_rukongai','les ruelles du Rukongai'],['b_academie','la cour de l\'Académie'],['b_seireitei','les toits du Seireitei'],['b_monde','le monde des vivants'],['b_duel','une plaine de gravats'],['b_hueco','les dunes de Hueco Mundo']],
      bossBg:'b_hueco',
      tiers:[['hollow'],['hayate','ville'],['valkan','rindo']],
      quests:[
        {title:'Les âmes silencieuses', goal:'Découvrir qui vole les âmes', intro:['Dans le Rukongai, des âmes disparaissent sans bruit : plus de pas, plus de voix, seulement un peu de poussière blanche au sol.','{mentor} te convoque : « Quelqu\'un se nourrit en secret. Trouve-le avant qu\'il n\'ose le faire en plein jour. »']},
        {title:'La porte qui ne se ferme plus', goal:'Refermer la brèche', intro:['Une fissure s\'est ouverte au-dessus de la ville. Elle crache des Hollows par grappes — et il y a un cri, au fond, qui te rappelle quelqu\'un.','{mentor} serre le poing : « Je ne peux pas quitter mon poste. Toi, si. »']},
        {title:'Le masque sans visage', goal:'Démasquer le Hollow qui parle', intro:['Un Hollow a prononcé ton nom. Pas hurlé : prononcé. Calmement. Comme on salue un vieil ami.','{mentor} baisse la voix : « Ils ne parlent pas. Pas ceux-là. Va voir. Et reviens. »']}
      ],
      obstacles:[
        {d:'Une barrière de reiatsu clôt la ruelle. Elle bourdonne comme un essaim.', f:'la fracasses d\'un coup de ton énergie brute', r:'cherches la faille là où le bourdonnement s\'étrangle', c:'mets ta main contre elle et accordes ton rythme au sien'},
        {d:'Un pont de glace suspendu au-dessus du vide, qui se fissure à chaque pas.', f:'sautes de bloc en bloc sans t\'arrêter', r:'réchauffes un bloc après l\'autre pour y poser le pied', c:'avances très lentement, en retenant ton souffle'},
        {d:'Un labyrinthe de portes coulissantes, toutes identiques. L\'une donne sur le vide.', f:'défonces les parois droit devant toi', r:'marques d\'un trait chaque porte que tu as déjà passée', c:'écoutes laquelle des portes respire'},
        {d:'Un Hollow immobile bloque la route, comme endormi. Son masque n\'est pas tourné vers toi.', f:'le dépasses en courant, avant qu\'il ne s\'éveille', r:'le contournes par les toits, en silence', c:'t\'assieds près de lui et attends qu\'il parle'},
        {d:'Un vent chargé de reiatsu te cloue au sol. Chaque pas pèse dix kilos.', f:'avances en serrant les dents, pas après pas', r:'t\'abrites derrière les décombres et avances par bonds', c:'respires avec le vent au lieu de lutter contre lui'}
      ],
      reveals:['Au fond d\'une ruelle, un manteau de capitaine, déchiré et taché. Le numéro de division a été arraché à la main.','Une âme égarée te murmure : « Il a des yeux de chez vous, le Hollow qui me les a pris. »','Sur un mur, une marque fraîche : le sceau du Gotei, retourné à l\'envers. {mentor} n\'a jamais mentionné ce signe.','Au sol, des traces de sandales de shinigami… qui s\'arrêtent net, au milieu de la rue, comme effacées.'],
      intel:['le Hollow ne frappe jamais deux fois au même endroit','la brèche se referme à la tombée de la nuit, pas avant','son masque se fissure d\'abord à la mâchoire'],
      ambush:['Le reiatsu change d\'un coup. Quelque chose de très affamé vient de te remarquer.','Un craquement dans le dos : un masque blanc se découpe sur le mur, immense.','L\'air se fait lourd. Les âmes autour de toi s\'enfuient sans un mot.'],
      camp:['Une cour déserte, un puits, un peu d\'eau fraîche. Les bruits du Seireitei sont loin.','Un toit plat sous les étoiles. Tu peux enfin défaire ton zanpakutō et souffler.'],
      taunts:['« Tu as un goût familier. »','« Chaque âme que tu sauves, je la perds. Fais ton calcul. »','« Dis-moi ton nom, que je le garde. »'],
      endings:{ok:['Le masque se fend, puis se brise. Une âme blanche monte vers le ciel, apaisée, et la fissure se referme dans un souffle.','Le Rukongai s\'endort enfin sans peur.'],fall:'Ton reiatsu s\'éteint comme une braise. Quelqu\'un, plus tard, retrouvera ton zanpakutō dans le sable.',rescued:'Tu t\'effondres… mais une lame bloque le coup de grâce. Les tiens t\'ont retrouvé à temps. Tu reviendras plus fort.'}
    },
    blackclover:{
      accent:'#9be36a', power:'mana', enemy:'mage renégat', unit:'jour',
      names:['Fynn','Maëlys','Orin','Tessa','Brogan','Liora','Caspar','Nym','Edda','Ravik','Sélène','Tobias'],
      mentors:['Frère Aldric','Sœur Mélisande','Capitaine Halvar','Archimage Oriel'],
      foes:[['Malachar','le Prince des Cendres'],['Korvane','le Voleur de Grimoires'],['Dahlia','la Reine des Ronces'],['Zéphyrion','le Roi des Tempêtes']],
      minions:['Golem de ronces','Renégat des marais','Spectre du grimoire','Loup de mana noir','Sentinelle de pierre'],
      places:[['c_port','le port aux mille voiles'],['c_foret','la forêt des Murmures'],['c_mine','une mine abandonnée'],['c_lac','le Lac Noir'],['c_ruines','des ruines d\'académie'],['c_citadelle','les remparts de la citadelle']],
      bossBg:'c_ruines',
      tiers:[['golem','serpent'],['vesper'],['skarn','skarn_fort']],
      quests:[
        {title:'Le grimoire sans maître', goal:'Retrouver le grimoire volé', intro:['Un grimoire a été dérobé dans la crypte royale : celui qui n\'a jamais choisi de mage. Il murmure, la nuit, à qui veut l\'entendre.','{mentor} te confie l\'enquête : « Retrouve-le avant qu\'un imprudent n\'ouvre la première page. »']},
        {title:'La forêt qui avance', goal:'Arrêter la forêt avant la ville', intro:['La forêt des Murmures a gagné trois lieues depuis le printemps. Les villageois ont vu des racines marcher, la nuit.','{mentor} déroule une carte : « Quelqu\'un lui donne des ordres. Trouve qui. »']},
        {title:'Le sceau de la mine', goal:'Rompre le sceau avant la lune rouge', intro:['Dans la vieille mine, un sceau de mana craque comme une coque. Ce qu\'il enferme se réveille un peu plus chaque jour.','{mentor} te tend un talisman : « Tu as jusqu\'à la lune rouge. Pas un jour de plus. »']}
      ],
      obstacles:[
        {d:'Un mur de ronces vivantes ferme le sentier. Elles se tendent quand tu approches.', f:'les tranches à coups de lame de mana', r:'les attires vers un côté pour passer par l\'autre', c:'chantes doucement ; elles se détendent, intriguées'},
        {d:'Un pont de pierre brisé enjambe le lac. De l\'autre côté, une silhouette te regarde.', f:'sautes le gouffre en t\'aidant de ton mana', r:'jettes une corde de mana vers un pilier', c:'attends que la silhouette te tende la main'},
        {d:'Une porte runique scellée, couverte de symboles qui changent quand tu les regardes.', f:'la défonces d\'un sort brutal', r:'lis les runes en miroir, à l\'envers', c:'poses ton grimoire contre la porte et attends sa réponse'},
        {d:'Un golem de pierre garde la mine. Il ne bouge pas, tant que tu ne lui tournes pas le dos.', f:'l\'abats avant qu\'il ne s\'éveille', r:'passes de dos, en le surveillant dans un reflet', c:'lui parles comme à un ami endormi'},
        {d:'Une tempête de mana s\'abat sur la route. Les gouttes mordent la peau comme du sel.', f:'traverses d\'un seul élan, bouclier de mana devant toi', r:'attends l\'accalmie qui suit chaque éclair et avances', c:'laisses la tempête passer à travers toi'}
      ],
      reveals:['Dans les ruines, un grimoire déchiré porte la signature de {mentor}, avec une date d\'il y a vingt ans.','Une paysanne te glisse : « Le mage qui a volé le livre portait la cape des Chevaliers. »','Sur le sol, des traces de mana d\'une pureté troublante : un mage royal a passé ici, avant la nuit.','Une lettre scellée de cire verte : « Ne te fie pas à celui qui t\'a envoyé. » Pas de signature.'],
      intel:['le renégat fuit toujours le feu et reste près de l\'eau','la crypte a une porte dérobée derrière l\'autel','les ronces reculent devant le chant d\'une voix claire'],
      ambush:['Un frisson de mana dans l\'air : quelqu\'un a déjà choisi sa cible. C\'est toi.','Les arbres s\'écartent d\'un coup. Dans l\'ouverture, un grimoire flotte, ouvert, et il a faim.','Un craquement de pierre derrière toi. Quelque chose se lève, très lentement.'],
      camp:['Un feu de bivouac sous les étoiles, une marmite de soupe, le murmure de la forêt au loin.','Une auberge de campagne. Le lit grince, mais le toit tient, et la chambre sent la lavande.'],
      taunts:['« Ton grimoire est trop léger pour ce que tu portes. »','« Ils t\'ont envoyé seul ? Voilà qui en dit long sur eux. »','« Je ne veux pas te tuer. Mais je ne veux pas non plus te laisser passer. »'],
      endings:{ok:['Le dernier sort se dissipe en étincelles vertes. Le grimoire se referme avec un soupir, presque reconnaissant.','Le Royaume du Trèfle te devra cette nuit-là, sans jamais savoir ton nom.'],fall:'Ton mana s\'éteint, ton grimoire retombe, page tournée. Ton nom ne sera pas inscrit dans la liste des Chevaliers.',rescued:'Tu t\'effondres… une barrière de mana jaillit à temps. Des alliés te tirent hors du combat. Tu es vivant, et le grimoire est encore à prendre.'}
    },
    bluelock:{
      accent:'#ff7a4a', power:'ego', enemy:'défenseur', unit:'round',
      names:['Ryūji','Sōta','Kaoru','Hinata','Daichi','Naoki','Yūma','Kenji','Aoi','Reo','Takumi','Shun'],
      mentors:['Coach Hayashi','Coach Mizusawa','Entraîneure Ōtsuki','Coach Kurogane'],
      foes:[['Raizen','l\'As de l\'Équipe Z'],['Kagari','le Mur Vivant'],['Sōryū','le Roi du Dernier Souffle'],['Tsukuyomi','le Joueur sans Ombre']],
      minions:['Défenseur de fer','Milieu récupérateur','Duo de pressing','Gardien arrogant','Ailier explosif'],
      places:[['f_tunnel','le tunnel des joueurs'],['f_vestiaire','le vestiaire sous tension'],['f_cage','la cage d\'entraînement'],['f_pluie','un terrain sous la pluie'],['f_stade','le grand stade vide'],['f_finale','la pelouse sous les projecteurs']],
      bossBg:'f_finale',
      tiers:[['kuroha','duo'],['equipeb'],['u20']],
      quests:[
        {title:'La sélection des Trente', goal:'Finir parmi les Trente', intro:['Trois cents joueurs, un seul programme : à la fin de la semaine, il n\'en restera que trente. Le reste rentre chez lui, pour toujours.','{mentor} ne sourit pas : « Je ne veux pas des meilleurs joueurs. Je veux ceux qui ont faim. »']},
        {title:'Le match de la dernière chance', goal:'Marquer en finale de repêchage', intro:['Tu étais éliminé. On t\'offre un dernier match, contre l\'équipe qui t\'a écarté, avec des coéquipiers que tu ne connais pas.','{mentor} te regarde longuement : « Tu as quatre-vingt-dix minutes. Ne les gaspille pas à t\'excuser. »']},
        {title:'Le duel des numéros 9', goal:'Devenir le numéro 9', intro:['Un seul attaquant portera le maillot. Deux joueurs le veulent. Un seul a le droit de rester jusqu\'à la fin du mois.','{mentor} jette un ballon à tes pieds : « Le poste ne se donne pas. Il se prend. »']}
      ],
      obstacles:[
        {d:'Un exercice de passes à un seul toucher, sans erreur possible. À la première faute, on recommence tout.', f:'accélères le rythme et forces la cadence', r:'anticipes la trajectoire de chaque balle', c:'respires avec ton partenaire, passe après passe'},
        {d:'Un tir de loin, face à un gardien robotisé qui apprend de chaque frappe.', f:'frappes à pleine puissance, sans réfléchir', r:'fais semblant de viser à gauche et vises à droite', c:'attends que le gardien doute avant de frapper'},
        {d:'Un petit jeu à cinq contre cinq sous la pluie. Le ballon colle à la boue.', f:'plonges dans chaque duel', r:'attires le pressing pour ouvrir un couloir', c:'fais confiance à tes coéquipiers, même quand tu hésites'},
        {d:'Un test d\'endurance : douze tours de terrain, au rythme d\'un métronome qui accélère.', f:'serres les dents et pousses jusqu\'à la fin', r:'repères où récupérer dans chaque virage', c:'cales ta respiration sur la foule imaginaire'},
        {d:'Une conférence de presse improvisée : trois journalistes, une seule chance de ne pas te faire dévorer.', f:'réponds avec aplomb, sans baisser le regard', r:'détournes la question avec un sourire', c:'dis la vérité, simplement'}
      ],
      reveals:['Dans le vestiaire, un classement affiché par erreur : ton nom est trente-et-unième. Quelqu\'un l\'a corrigé au feutre.','Un coéquipier te glisse : « Les entraîneurs regardent surtout qui reste après le coup de sifflet. »','Un document oublié révèle que la sélection est truquée : le dernier siège est déjà attribué à quelqu\'un.','Sur ton casier, un mot anonyme : « Ne passe pas à {ally_ref}. Il te vendra pour un point. »'],
      intel:['le gardien plonge toujours du côté de son pied fort','le défenseur central recule quand on le provoque','l\'arbitre siffle moins dans les dix dernières minutes'],
      ambush:['Un tacle venu de nulle part. Quelqu\'un a décidé de te sortir du jeu.','Les projecteurs s\'allument d\'un coup. Dans la lumière blanche, un joueur t\'attend, bras croisés.','Le coup de sifflet retentit. L\'adversaire a déjà fait trois pas vers toi.'],
      camp:['Le dortoir, le soir. Quelqu\'un ronfle, quelqu\'un révise une feuille de statistiques, la fenêtre laisse entrer l\'air frais.','Le banc de touche en fin d\'entraînement, une bouteille d\'eau, la pelouse qui fume sous les projecteurs.'],
      taunts:['« Tu es là pour jouer, ou pour regarder ? »','« Ta technique, c\'est de la poudre aux yeux. »','« Un seul de nous deux sortira de ce terrain avec le maillot. »'],
      endings:{ok:['Le sifflet final. Tu lèves le poing, les jambes en coton, le cœur plein de bruit. Le maillot est à toi.','Ton nom s\'affiche en tête de la liste, devant tous ceux qui t\'ont pris pour un figurant.'],fall:'Le sifflet final retentit. Ton nom n\'est pas sur la liste. Tu ranges tes crampons dans un sac, en silence.',rescued:'Tu t\'écroules… et tes coéquipiers te relèvent, te portent presque. Le programme te garde une dernière chance. Une seule.'}
    }
  };

  /* ---------- apparence des personnages générés ---------- */
  const SKINS = ['#f6dcc0','#f2cfa8','#e8c8a0','#d8b088','#c68e62','#a97c50'];
  const HAIRS = {kimetsu:['#1c1c24','#2a1a14','#3a1a2a','#d8b040','#3a8a7a','#b42a2a'], bleach:['#1c1c24','#8a5a2a','#e4e4ec','#b42a2a','#d8b040','#3a5aa0'], blackclover:['#1c1c24','#6a2aaa','#2a6a4a','#5a8ae0','#d8b040','#b42a2a'], bluelock:['#1c1c24','#e8562e','#5a8ae0','#d8d8e0','#d8b040','#2a6a4a']};
  const EYES = ['#6a3a2a','#3a6aa0','#2a7a4a','#8a4ad0','#c0502a','#4a4a4a','#2a9a8a'];
  const OUTF = {kimetsu:['#2a4a6a','#8a2a4a','#2a7a6a','#2a2a3a','#6a4a2a'], bleach:['#111111','#1a1a22','#22283a'], blackclover:['#2a3a8a','#6a1a1a','#2a5a3a','#1a0a2a','#e8e8e8'], bluelock:['#7a1a1a','#1a3a6a','#2a6a2a','#101a2a','#e8e8f0']};
  function look(uni, R, role){
    const pick = a=>a[Math.floor(R()*a.length)], X = LEX[uni];
    const fem = R()<.5;
    const hs = fem ? pick(['long','bob','pony']) : pick(['short','spiky','short','spiky']);
    const x = []; if(R()<.25) x.push('scar'); if(R()<.2) x.push('glasses'); if(R()<.2) x.push('band'); if(R()<.2) x.push('earring'); if(R()<.2) x.push('cheek');
    if(uni==='kimetsu' && R()<.6) x.push('katana'); if(uni==='bleach' && R()<.6) x.push('katana'); if(uni==='blackclover' && R()<.55) x.push('grimoire'); if(R()<.12) x.push('scarf'); if(fem && R()<.3) x.push('ribbon'); if(!fem && R()<.18) x.push('ahoge'); if(R()<.18 && uni==='kimetsu') x.push('cape');
    const ex = role==='rival' ? 'angry' : pick(['calm','happy','calm','sad']);
    return {name:'', s:pick(SKINS), h:pick(HAIRS[uni]), hs, e:pick(EYES), x, ex, o:pick(OUTF[uni]), accent:X.accent, color:X.accent, num:1+Math.floor(R()*30)};
  }
  const VOICES = {
    brave:   {ask:'« Je cherche quelqu\'un pour couvrir mes arrières. Tu as l\'air de tenir debout. »', yes:'« Parfait. On avance ensemble, et on se couvre. »', deal:'« Marché honnête. Voilà ce que je sais :', no:'« Comme tu voudras. Mais ne viens pas pleurer. »'},
    timide:  {ask:'« Euh… pardon. Tu pourrais… m\'accompagner un moment ? Je n\'ose pas y aller seul. »', yes:'« Oh… merci. Vraiment. Je ne l\'oublierai pas. »', deal:'« D-d\'accord… Je peux te dire ça, au moins :', no:'« Oh. Je… comprends. Bonne chance. »'},
    moqueur: {ask:'« Tiens, un visage nouveau. Tu sais te battre, ou tu sais seulement le prétendre ? »', yes:'« Ha ! Je savais que tu avais bon cœur. Ne le dis à personne. »', deal:'« Oh, un malin. J\'aime ça. Tiens, gratuit, pour te mettre en appétit :', no:'« Tant pis. Reviens quand tu auras plus d\'humour. »'},
    solennel:{ask:'« Les routes sont mauvaises. Je ne marche pas avec n\'importe qui. Dis-moi franchement ce que tu cherches. »', yes:'« Alors que nos pas se confondent. Je te garderai ma parole. »', deal:'« Je ne vends pas mon aide. Mais j\'offre ceci à qui m\'écoute :', no:'« Chacun sa voie. Que le sort te soit clément. »'},
    ruse:    {ask:'« Je connais un raccourci. Je te le vends contre un petit service, rien de dramatique. »', yes:'« Ah, tu fais partie de ceux qui donnent d\'abord. Je les aime bien. »', deal:'« On se comprend. Voilà mon prix : une bonne information, la mienne :', no:'« Dommage. Un raccourci qu\'on laisse passer, c\'est un compagnon de moins. »'}
  };
  const POSES = ['adossé à un mur, le regard sur la route','assis sur une pierre, en train d\'affûter son arme','debout au milieu du chemin, les bras croisés','accroupi près d\'un feu mourant'];

  /* ---------- construction de l'aventure ---------- */
  function build(D, seed){
    const X = LEX[D.id], R = rng(seed), sc = {}, chars = {}, combats = {};
    const pick = a=>a[Math.floor(R()*a.length)];
    const take = a=>a.splice(Math.floor(R()*a.length),1)[0];
    const fill = (s,ctx)=> String(s).replace(/\{(\w+)\}/g,(m,k)=> ctx[k]!=null ? ctx[k] : m);
    const STAGES = 6, STATN = {force:'Force', ruse:'Ruse', coeur:'Cœur'};

    const quest = pick(X.quests);
    const names = X.names.slice(), mentorName = pick(X.mentors);
    const [foeName, foeEpi] = pick(X.foes);
    chars.g_m = Object.assign(look(D.id,R,'mentor'), {name:mentorName, ex:'calm', hs:pick(['short','long','none']), x:['scar']});
    chars.g_foe = Object.assign(look(D.id,R,'rival'), {name:foeName, ex:'angry', e:'#ff3030', x:D.id==='kimetsu'?['horns','fangs','slit']:(D.id==='bleach'?['hollowmask']:['slit'])});
    const allies = [0,1,2].map(i=>{ const c = look(D.id,R,'ally'); c.name = take(names); c.voice = pick(Object.keys(VOICES)); chars['g_a'+i] = c; return {id:'g_a'+i, name:c.name, voice:c.voice}; });
    const places = X.places.slice().sort(()=>R()-.5);
    const ctx0 = {mentor:mentorName, foe:foeName, epi:foeEpi, ally_ref:allies[0].name};

    /* utilitaires de scène */
    const wound = S=>{ S.gen.wounds++; };
    const afterId = k => k>=STAGES ? 'g_boss' : 'g_r'+(k+1);
    const gain = (S,stat,n=1)=>{ S.gen[stat]=Math.min(6,(S.gen[stat]||0)+n); };
    const woundGo = (S,nextId)=>{ wound(S); return S.gen.wounds>=3 ? 'g_fall' : nextId; };
    const syncBonus = S=>{
      const g=S.gen; S.flags = S.flags||{}; S.res = S.res||{};
      if(D.id==='blackclover'){ if(g.ruse>=2||g.stage>=2) S.flags.sp_vent=1; if(g.force>=3||g.stage>=3) S.flags.sp_terre=1; if(g.coeur>=3||g.stage>=4) S.flags.sp_eau=1; if(g.stage>=5||g.ruse>=4) S.flags.sp_ombre=1; }
      if(D.id==='bluelock'){ S.res.ego = Math.max(S.res.ego||0, g.force>=3?3:0); if(g.ruse>=3) S.flags.pos='milieu'; if(g.coeur>=3) S.flags.collectif=1; if(g.force>=4) S.flags.egoiste=1; }
      if(D.id==='kimetsu'){ if(g.coeur>=3) S.flags.focus=1; }
    };
    const scale = (cfg,k)=>{
      const c = JSON.parse(JSON.stringify(cfg)), f = .78+.1*k;
      if(c.hp!=null) c.hp = Math.round(c.hp*f);
      if(c.dmg!=null) c.dmg = Math.round(c.dmg*(.85+.05*k));
      if(c.atk!=null) c.atk = Math.max(6,Math.round(c.atk*(.85+.05*k)));
      if(c.power!=null) c.power = Math.min(5, c.power + (k>=4?1:0));
      if(c.adapt!=null) c.adapt = Math.min(4, c.adapt + (k>=5?1:0));
      if(D.id==='blackclover') c.el = pick(['feu','eau','terre','vent','ombre']);
      if(D.id==='bluelock') c.style = {tacle:1+Math.floor(R()*3), bloc:1+Math.floor(R()*3), recul:1+Math.floor(R()*3)};
      return c;
    };
    const mkCombat = (id, tier, k, name)=>{
      const base = D.combats[pick(X.tiers[tier])]; const c = scale(base,k);
      c.name = name || pick(X.minions); c.portrait = Object.assign({}, c.portrait, {h:pick(HAIRS[D.id]), s:pick(SKINS)}); combats[id] = c; return c;
    };

    /* ----- point de départ ----- */
    const p0 = places[0];
    sc.g_start = {bg:p0[0], title:quest.title, kicker:'Aventure aléatoire', lines:[[null, quest.intro[0]], ['g_m', fill(quest.intro[1],ctx0)], ['g_m','« Je ne te donne ni carte ni garantie. Seulement un but : '+quest.goal.toLowerCase()+'. »'], ['me','Compris. Je pars à l\'instant.','calm']], next:'g_r1', nextLabel:'Prendre la route ▸'};

    /* ----- types de nœuds ----- */
    const nodes = {};
    nodes.encounter = (k,x,place,after)=>{
      const al = allies[(k+x)%3], v = VOICES[al.voice], p = `g_n${k}${x}`, intel = pick(X.intel);
      sc[p+'_0'] = {bg:place[0], lines:[[null, `À ${place[1]}, ${al.name} attend, ${pick(POSES)}.`], [al.id, v.ask]], choices:[
        {t:'Lui tendre la main', sub:'Cœur · lien', fn:S=>{ gain(S,'coeur'); S.gen.bonds[al.id]=(S.gen.bonds[al.id]||0)+1; S.gen.lastAlly=al.id; S.gen.rep++; }, go:p+'_1'},
        {t:'Négocier ton aide', sub:'Ruse · information', fn:S=>{ gain(S,'ruse'); S.gen.intel++; S.gen.lastAlly=al.id; }, go:p+'_2'},
        {t:'Passer ton chemin', sub:'Force · seul(e)', fn:S=>{ gain(S,'force'); S.gen.bonds[al.id]=(S.gen.bonds[al.id]||0)-1; }, go:p+'_3'}]};
      sc[p+'_1'] = {bg:place[0], lines:[[al.id, v.yes], [null, `${al.name} marchera à tes côtés jusqu'à la prochaine étape.`]], next:after};
      sc[p+'_2'] = {bg:place[0], lines:[[al.id, v.deal+' '+intel+'. »'], [null, 'Tu retiens la leçon : ça pourrait servir.']], next:after};
      sc[p+'_3'] = {bg:place[0], lines:[[al.id, v.no], [null, 'Tu avances seul(e), plus léger… et plus exposé(e).']], next:after};
      return {entry:p+'_0', label:`🤝 Rencontre — ${al.name}`, hint:place[1]};
    };
    nodes.trial = (k,x,place,after)=>{
      const o = pick(X.obstacles), p = `g_n${k}${x}`;
      const okL = ['Ça tient. Tu passes sans une égratignure.','Tu t\'en sors, le souffle court, mais entier.','L\'obstacle cède — et tu comprends que tu viens de gagner quelque chose.'], koL = ['Ça tourne mal. Tu t\'en sors, mais pas sans y laisser un morceau.','Tu chutes, tu te relèves, boitant. Tu passeras quand même.','Ce n\'était pas la bonne méthode. Le prix se paie dans la chair.'];
      const mkChoice = (stat,verb,act)=>({t:verb, sub:'Tu '+act, go:S=>{
        const lvl = S.gen[stat]||1, pOk = Math.max(.22, Math.min(.92, .34+.13*lvl+.07*(S.gen.intel||0)-.03*k));
        const ok = Math.random()<pOk; if(ok){ S.gen.rep++; if(Math.random()<.5) gain(S,stat); } return p+(ok?'_ok_':'_ko_')+stat; }});
      sc[p+'_0'] = {bg:place[0], lines:[[null, `À ${place[1]}.`], [null, o.d], [null, 'Comment t\'y prends-tu ?']], choices:[mkChoice('force','Foncer',o.f), mkChoice('ruse','Ruser',o.r), mkChoice('coeur','Patienter',o.c)]};
      [['force','f'],['ruse','r'],['coeur','c']].forEach(([stat,key])=>{
        sc[p+'_ok_'+stat] = {bg:place[0], lines:[[null, `Tu ${o[key]}. ${pick(okL)}`]], next:after};
        sc[p+'_ko_'+stat] = {bg:place[0], lines:[[null, `Tu ${o[key]}. ${pick(koL)}`]], choices:[{t:'Continuer ▸', go:S=>woundGo(S,after)}], fxflash:'shake'};
      });
      return {entry:p+'_0', label:'🧗 Épreuve', hint:place[1]};
    };
    nodes.combat = (k,x,place,after)=>{
      const p = `g_n${k}${x}`, tier = k<=2?0:(k<=4?1:(R()<.5?1:2)), cfg = mkCombat('g_c'+k+x, tier, k), cid = 'g_c'+k+x;
      chars[p+'_f'] = Object.assign({}, cfg.portrait, {name:cfg.name, color:'#ff7070'});
      sc[p+'_0'] = {bg:place[0], onEnter:S=>syncBonus(S), lines:[[null, pick(X.ambush)], [p+'_f', pick(X.taunts)]], combat:cid, win:p+'_w', lose:p+'_l', onWin:S=>{ S.gen.rep+=2; }};
      sc[p+'_w'] = {bg:place[0], lines:[[null, `${cfg.name} s'effondre. Le calme revient sur ${place[1]}.`]], choices:[
        {t:'Panser tes blessures', sub:'Retire une blessure', fn:S=>{ S.gen.wounds=Math.max(0,S.gen.wounds-1); }, go:after},
        {t:'Fouiller les lieux', sub:'+1 d\'une compétence au hasard', fn:S=>{ gain(S,pick(['force','ruse','coeur'])); }, go:after}]};
      sc[p+'_l'] = {bg:place[0], lines:[[null, 'Tu es repoussé(e), la tête qui tourne. L\'ennemi se retire, comme se lassant du jeu.']], choices:[{t:'Reprendre ton souffle ▸', go:S=>woundGo(S,after)}], fxflash:'shake'};
      return {entry:p+'_0', label:'⚔️ Embuscade', hint:place[1]};
    };
    nodes.camp = (k,x,place,after)=>{
      const p = `g_n${k}${x}`;
      sc[p+'_0'] = S=>{
        const a = S.gen.lastAlly ? chars[S.gen.lastAlly] : null;
        const lines = [[null, pick(X.camp)]];
        if(a) lines.push([S.gen.lastAlly, `« ${['Je veille la première partie de la nuit.','On n\'a pas souvent l\'occasion de souffler, hein ?','Tu t\'en sors mieux que je ne l\'aurais cru.'][(k+x)%3]} »`]);
        return {bg:place[0], lines, choices:[
          {t:'Te soigner', sub:'Retire une blessure', fn:S=>{ S.gen.wounds=Math.max(0,S.gen.wounds-1); }, go:p+'_1'},
          {t:'T\'entraîner', sub:'+1 Force', fn:S=>gain(S,'force'), go:p+'_1'},
          {t:'Réfléchir au plan', sub:'+1 Ruse', fn:S=>gain(S,'ruse'), go:p+'_1'},
          a?{t:'Parler avec '+a.name, sub:'+1 Cœur · lien', fn:S=>{ gain(S,'coeur'); S.gen.bonds[S.gen.lastAlly]=(S.gen.bonds[S.gen.lastAlly]||0)+1; }, go:p+'_1'}:{t:'Prier / méditer en silence', sub:'+1 Cœur', fn:S=>gain(S,'coeur'), go:p+'_1'}]};
      };
      sc[p+'_1'] = {bg:place[0], lines:[[null, 'Le repos fait son œuvre. Il est temps de repartir.']], next:after};
      return {entry:p+'_0', label:'🔥 Halte', hint:place[1]};
    };
    nodes.reveal = (k,x,place,after)=>{
      const p = `g_n${k}${x}`;
      sc[p+'_0'] = {bg:place[0], lines:[[null, `À ${place[1]}.`], [null, fill(pick(X.reveals),ctx0)]], choices:[
        {t:'Y croire', sub:'Cœur', fn:S=>{ S.flags.trust=1; gain(S,'coeur'); }, go:p+'_1'},
        {t:'Douter de tout', sub:'Ruse', fn:S=>{ S.flags.doubt=1; gain(S,'ruse'); }, go:p+'_2'},
        {t:'Enquêter plus loin', sub:'Information', fn:S=>{ S.gen.intel++; }, go:p+'_3'}]};
      sc[p+'_1'] = {bg:place[0], lines:[['me','Je veux bien croire que tout cela a une explication.','sad']], next:after};
      sc[p+'_2'] = {bg:place[0], lines:[['me','Je ne crois personne. Pas avant d\'avoir vu de mes yeux.','angry']], next:after};
      sc[p+'_3'] = {bg:place[0], lines:[[null, 'Tu creuses, tu recoupes. Un détail finit par se détacher du reste.']], next:after};
      return {entry:p+'_0', label:'❓ Piste étrange', hint:place[1]};
    };

    /* ----- étapes ----- */
    const ALLOWED = [['encounter','trial','camp'],['combat','trial','encounter'],['encounter','reveal','camp','trial'],['combat','trial','reveal','camp'],['trial','encounter','camp','combat'],['combat','camp','reveal']];
    for(let k=1;k<=STAGES;k++){
      const pool = ALLOWED[k-1].slice(), kinds = [];
      if(k%2===0 || k===STAGES){ kinds.push('combat'); pool.splice(pool.indexOf('combat'),1); }
      while(kinds.length<2) kinds.push(take(pool));
      kinds.sort(()=>R()-.5);
      const after = afterId(k);
      const opts = kinds.map((t,x)=> nodes[t](k,x,places[(k+x)%places.length],after));
      sc['g_r'+k] = {bg:opts[0] && places[(k)%places.length][0], onEnter:S=>{ S.gen.stage=k; }, lines:[[null, k===1?'La route se sépare en deux. Chaque piste mène plus loin, mais pas au même endroit.':pick(['Un nouveau carrefour. Deux pistes, un seul choix possible.','La route se divise encore. Tu sens que ce choix pèsera.','Deux directions s\'offrent à toi. Aucune n\'a l\'air de te vouloir du bien.'])]], choices:opts.map(o=>({t:o.label, sub:o.hint, go:o.entry}))};
    }

    /* ----- boss + fins ----- */
    const bossCfg = mkCombat('g_cboss', 2, 6, `${foeName}, ${foeEpi}`); bossCfg.hp = bossCfg.hp ? Math.round(bossCfg.hp*1.1) : bossCfg.hp;
    sc.g_boss = {bg:X.bossBg, onEnter:S=>{ S.gen.stage=STAGES+1; syncBonus(S); }, title:'Face à '+foeName, kicker:foeEpi, lines:[[null, 'Le lieu est silencieux. Trop silencieux. Quelqu\'un t\'y attend depuis longtemps.'], ['g_foe', pick(X.taunts)], ['g_foe', `« Je suis ${foeName}, ${foeEpi}. Tu es allé(e) plus loin que les autres. »`, 'angry'], ['me','Alors finissons-en.','angry']], combat:'g_cboss', win:'g_end_ok', lose:'g_end_lose'};
    sc.g_end_lose = S=>{ const strong = Object.values(S.gen.bonds).filter(b=>b>=1).length>=1; return {bg:X.bossBg, lines:[[null, 'Tes forces te quittent. Le coup de grâce arrive… ou devrait arriver.']], next: strong?'g_end_rescued':'g_fall'}; };
    sc.g_fall = {bg:X.bossBg, lines:[[null, X.endings.fall]], end:true, endKicker:'Fin', endTitle:'Chute', endText:X.endings.fall};
    sc.g_end_rescued = S=>{ const id = Object.entries(S.gen.bonds).sort((a,b)=>b[1]-a[1])[0][0], al = chars[id]; return {bg:X.bossBg, lines:[[id, `« Tu ne tombes pas ici. Pas devant moi. »`], [null, X.endings.rescued]], end:true, endKicker:'Fin', endTitle:'Sauvé(e) de justesse', endText:`${al.name} t'a tiré(e) du gouffre. ${X.endings.rescued}`}; };
    sc.g_end_ok = S=>{
      const g = S.gen, bonds = Object.entries(g.bonds).filter(([,v])=>v>=1).map(([id])=>chars[id].name);
      let title, text;
      if(g.wounds===0 && bonds.length>=2){ title='Aube partagée'; text=`Tu ne portes pas seul(e) cette victoire : ${bonds.join(' et ')} sont à tes côtés. ${X.endings.ok[1]}`; }
      else if(g.rep>=10){ title='Légende'; text=`Ton nom circule déjà de bouche en bouche. ${X.endings.ok[1]}`; }
      else if(g.wounds>=2){ title='Victoire amère'; text=`Tu tiens debout, à peine. Il faudra du temps pour guérir. ${X.endings.ok[1]}`; }
      else { title='Victoire'; text=X.endings.ok[1]; }
      if(S.flags.trust && !S.flags.doubt) text += ` Tu as choisi de croire {mentor}, et tu ne le regrettes pas.`.replace('{mentor}',mentorName);
      if(S.flags.doubt && !S.flags.trust) text += ` Tu n'as cru personne sur parole — et c'est peut-être ce qui t'a sauvé(e).`;
      return {bg:X.bossBg, fxflash:'flash', lines:[[null, X.endings.ok[0]]], end:true, endKicker:'Fin · Graine '+g.seed, endTitle:title, endText:text};
    };

    return {start:'g_start', scenes:sc, chars, combats, quest, X};
  }

  /* ---------- branchement sur le moteur ---------- */
  function newState(seed){ return {seed, stage:0, wounds:0, rep:0, force:1, ruse:1, coeur:1, intel:0, bonds:{}, lastAlly:null}; }
  function install(D, seed){
    const g = build(D, seed);
    Object.assign(D.scenes, g.scenes); Object.assign(D.chars, g.chars); Object.assign(D.combats, g.combats);
    const X = LEX[D.id];
    D.genHud = S=>{
      const G = S.gen, hearts = [0,1,2].map(i=> i < 3-G.wounds ? '♥' : '♡').join('');
      return `<div style="display:flex;gap:8px;align-items:center;background:#000b;padding:5px 9px;border:1px solid var(--line);border-left:3px solid var(--accent);font-size:12px;flex-wrap:wrap"><b style="letter-spacing:2px">ÉTAPE ${Math.min(7,Math.max(1,G.stage))}/7</b><span style="color:#ff7a8a">${hearts}</span><span>★ ${G.rep}</span><span style="opacity:.8">⚔${G.force} 🧠${G.ruse} ❤${G.coeur}</span></div>`;
    };
    D.genRecap = S=>{
      const G = S.gen, al = Object.entries(G.bonds).filter(([,v])=>v>=1).map(([id])=>D.chars[id]&&D.chars[id].name).filter(Boolean);
      return `<p class="tag">Quête : ${g.quest.title} · Force ${G.force} · Ruse ${G.ruse} · Cœur ${G.coeur} · Renommée ${G.rep}${al.length?' · Alliés : '+al.join(', '):''} · Graine ${G.seed}</p>`;
    };
    return g;
  }
  return {rng, newSeed, parseSeed, newState, install, LEX};
})();
