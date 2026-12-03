// Contes réservés aux élèves abonnés (premium).
// Ils sont visibles dans la liste des histoires, mais verrouillés tant que
// l'élève n'a pas souscrit d'abonnement.

const w = (fr, ar, hint) => ({ fr, ar, hint });

export const premiumStories = [
  {
    id: "petit-chaperon-rouge",
    title: "Le Petit Chaperon rouge",
    level: "2ème année moyenne",
    cover: "🧺",
    summary:
      "Une petite fille traverse la forêt pour rendre visite à sa grand-mère… mais un loup rusé l'attend sur le chemin.",
    duration: "15 min",
    status: "Publié",
    premium: true,
    scenes: [
      {
        id: 1,
        nameFr: "La maison de la mère",
        emoji: "🏠",
        palette: "from-terracotta to-gold",
        text: "Une petite fille porte toujours un joli chaperon rouge. Un matin, sa mère lui demande d'apporter une galette et un petit pot de beurre à sa grand-mère malade.",
        words: [
          w("le chaperon", "القلنسوة", "Un petit capuchon qui couvre la tête."),
          w("la galette", "الفطيرة", "Un gâteau rond et plat."),
          w("malade", "مريض", "Qui ne se sent pas bien, qui n'est pas en bonne santé."),
        ],
      },
      {
        id: 2,
        nameFr: "La rencontre dans la forêt",
        emoji: "🌲",
        palette: "from-indigo to-royal",
        text: "Sur le chemin, dans la forêt, elle rencontre le loup. Le loup rusé lui demande où elle va, et la petite fille, naïve, lui répond.",
        words: [
          w("le loup", "الذئب", "Un animal sauvage qui ressemble à un grand chien."),
          w("rusé", "ماكر", "Qui sait tromper les autres."),
          w("naïf", "ساذج", "Qui croit tout ce qu'on lui dit."),
        ],
      },
      {
        id: 3,
        nameFr: "Chez la grand-mère",
        emoji: "🏡",
        palette: "from-royal to-lavender",
        text: "Le loup court par le chemin le plus court. Il arrive le premier chez la grand-mère et prend sa place dans le lit.",
        words: [
          w("courir", "يركض", "Aller très vite avec ses jambes."),
          w("la grand-mère", "الجدة", "La mère de ton père ou de ta mère."),
          w("le lit", "السرير", "Le meuble où l'on dort."),
        ],
      },
      {
        id: 4,
        nameFr: "« Que vous avez de grandes dents ! »",
        emoji: "🐺",
        palette: "from-lavender to-pinkpurple",
        text: "La petite fille s'étonne : « Grand-mère, que vous avez de grandes oreilles, de grands yeux, de grandes dents ! » — « C'est pour mieux te manger, mon enfant ! »",
        words: [
          w("s'étonner", "يتعجب", "Être surpris par quelque chose."),
          w("les dents", "الأسنان", "Elles servent à mâcher la nourriture."),
          w("les oreilles", "الأذنان", "Elles servent à entendre."),
        ],
      },
      {
        id: 5,
        nameFr: "Le chasseur",
        emoji: "🏹",
        palette: "from-brown to-navy",
        text: "Un chasseur qui passe par là entend du bruit. Il sauve la petite fille et sa grand-mère. Depuis ce jour, le Petit Chaperon rouge écoute les conseils de sa mère.",
        words: [
          w("le chasseur", "الصياد", "Celui qui chasse les animaux dans la forêt."),
          w("sauver", "يُنقذ", "Aider quelqu'un à sortir d'un danger."),
          w("le conseil", "النصيحة", "Une idée que l'on donne pour aider quelqu'un."),
        ],
      },
    ],
  },
  {
    id: "blanche-neige",
    title: "Blanche-Neige",
    level: "2ème année moyenne",
    cover: "🍎",
    summary:
      "Chassée par une reine jalouse, Blanche-Neige trouve refuge chez sept nains… jusqu'au jour où une vieille femme lui offre une pomme.",
    duration: "20 min",
    status: "Publié",
    premium: true,
    scenes: [
      {
        id: 1,
        nameFr: "La princesse",
        emoji: "👑",
        palette: "from-indigo to-bright",
        text: "Une reine souhaite avoir une fille à la peau blanche comme la neige. Son vœu se réalise et elle l'appelle Blanche-Neige.",
        words: [
          w("la reine", "الملكة", "La femme du roi, ou celle qui gouverne un royaume."),
          w("la neige", "الثلج", "De l'eau gelée, blanche, qui tombe en hiver."),
          w("la peau", "البشرة", "Ce qui couvre le corps."),
        ],
      },
      {
        id: 2,
        nameFr: "Le miroir magique",
        emoji: "🪞",
        palette: "from-royal to-lavender",
        text: "La nouvelle reine, jalouse et orgueilleuse, demande chaque jour à son miroir : « Qui est la plus belle ? » Un jour, le miroir répond : « C'est Blanche-Neige. »",
        words: [
          w("le miroir", "المرآة", "Un verre dans lequel on voit son reflet."),
          w("jaloux", "غيور", "Qui n'aime pas que les autres aient plus que lui."),
          w("orgueilleux", "متكبّر", "Qui se croit supérieur aux autres."),
        ],
      },
      {
        id: 3,
        nameFr: "La fuite dans la forêt",
        emoji: "🌲",
        palette: "from-bright to-indigo",
        text: "La reine ordonne à un chasseur d'emmener Blanche-Neige dans la forêt. Mais il a pitié d'elle et la laisse s'enfuir.",
        words: [
          w("emmener", "يأخذ معه", "Conduire quelqu'un avec soi vers un lieu."),
          w("la pitié", "الشفقة", "La tristesse que l'on ressent pour quelqu'un qui souffre."),
          w("s'enfuir", "يهرب", "Partir très vite pour échapper à un danger."),
        ],
      },
      {
        id: 4,
        nameFr: "La maison des sept nains",
        emoji: "⛏️",
        palette: "from-gold to-terracotta",
        text: "Blanche-Neige découvre une petite maison. Sept nains, qui travaillent à la mine, l'accueillent avec gentillesse.",
        words: [
          w("le nain", "القزم", "Un personnage de très petite taille dans les contes."),
          w("la mine", "المنجم", "Un trou profond où l'on cherche des pierres précieuses."),
          w("accueillir", "يستقبل", "Recevoir quelqu'un chez soi."),
        ],
      },
      {
        id: 5,
        nameFr: "La pomme empoisonnée",
        emoji: "🍎",
        palette: "from-terracotta to-brown",
        text: "Déguisée en vieille femme, la reine offre une pomme empoisonnée. Blanche-Neige en croque un morceau et tombe dans un profond sommeil.",
        words: [
          w("déguisé", "متنكّر", "Habillé pour ne pas être reconnu."),
          w("empoisonné", "مسموم", "Qui contient du poison, dangereux à manger."),
          w("le sommeil", "النوم", "L'état de quelqu'un qui dort."),
        ],
      },
      {
        id: 6,
        nameFr: "Le réveil",
        emoji: "🤴",
        palette: "from-pinkpurple to-lavender",
        text: "Un prince passe par la forêt. Le morceau de pomme tombe de la bouche de Blanche-Neige : elle se réveille, et le prince l'épouse.",
        words: [
          w("le prince", "الأمير", "Le fils d'un roi."),
          w("se réveiller", "يستيقظ", "Sortir du sommeil."),
          w("épouser", "يتزوّج", "Se marier avec quelqu'un."),
        ],
      },
    ],
  },
  {
    id: "cendrillon",
    title: "Cendrillon",
    level: "2ème année moyenne",
    cover: "👠",
    summary:
      "Grâce à sa marraine la fée, Cendrillon se rend au bal du prince. Mais elle doit rentrer avant minuit…",
    duration: "18 min",
    status: "Publié",
    premium: true,
    scenes: [
      {
        id: 1,
        nameFr: "La maison de la belle-mère",
        emoji: "🧹",
        palette: "from-brown to-navy",
        text: "Cendrillon vit avec sa belle-mère et ses deux demi-sœurs, méchantes et paresseuses. Elle fait tout le ménage et dort près des cendres de la cheminée.",
        words: [
          w("la belle-mère", "زوجة الأب", "La nouvelle femme du père."),
          w("paresseux", "كسول", "Qui n'aime pas travailler."),
          w("les cendres", "الرماد", "La poussière grise qui reste après le feu."),
        ],
      },
      {
        id: 2,
        nameFr: "L'invitation au bal",
        emoji: "💌",
        palette: "from-indigo to-royal",
        text: "Le prince organise un grand bal au palais. Les demi-sœurs partent, et Cendrillon reste seule et triste à la maison.",
        words: [
          w("le bal", "الحفل الراقص", "Une grande fête où l'on danse."),
          w("l'invitation", "الدعوة", "Une demande pour venir à une fête."),
          w("triste", "حزين", "Le contraire de joyeux."),
        ],
      },
      {
        id: 3,
        nameFr: "La fée marraine",
        emoji: "🧚",
        palette: "from-lavender to-pinkpurple",
        text: "Sa marraine, une fée, transforme une citrouille en carrosse et ses vieux habits en robe magnifique. « Rentre avant minuit ! » lui dit-elle.",
        words: [
          w("la citrouille", "اليقطينة", "Un gros légume rond et orange."),
          w("le carrosse", "العربة", "Une belle voiture tirée par des chevaux."),
          w("minuit", "منتصف الليل", "Douze heures de la nuit."),
        ],
      },
      {
        id: 4,
        nameFr: "Au palais",
        emoji: "🏰",
        palette: "from-royal to-bright",
        text: "Au bal, le prince ne danse qu'avec Cendrillon. Mais minuit sonne ! Elle s'enfuit et perd une pantoufle de verre dans l'escalier.",
        words: [
          w("le palais", "القصر", "La grande maison d'un roi ou d'un prince."),
          w("danser", "يرقص", "Bouger son corps au rythme de la musique."),
          w("la pantoufle", "الخُفّ", "Une chaussure légère."),
        ],
      },
      {
        id: 5,
        nameFr: "La pantoufle de verre",
        emoji: "👠",
        palette: "from-gold to-terracotta",
        text: "Le prince fait essayer la pantoufle à toutes les jeunes filles du royaume. Elle va parfaitement à Cendrillon, qui épouse le prince et pardonne à ses sœurs.",
        words: [
          w("essayer", "يجرّب", "Mettre un vêtement pour voir s'il va bien."),
          w("parfaitement", "تمامًا", "Très bien, sans aucun défaut."),
          w("pardonner", "يسامح", "Ne plus en vouloir à quelqu'un."),
        ],
      },
    ],
  },
  {
    id: "bucheron-honnete",
    title: "Le bûcheron honnête",
    level: "2ème année moyenne",
    cover: "🪓",
    summary:
      "Un pauvre bûcheron perd sa hache dans la rivière. Saura-t-il dire la vérité quand on lui propose une hache en or ?",
    duration: "12 min",
    status: "Publié",
    premium: true,
    scenes: [
      {
        id: 1,
        nameFr: "Le pauvre bûcheron",
        emoji: "🌲",
        palette: "from-brown to-terracotta",
        text: "Un pauvre bûcheron coupe du bois près d'une rivière pour nourrir sa famille.",
        words: [
          w("le bûcheron", "الحطّاب", "Celui qui coupe les arbres."),
          w("pauvre", "فقير", "Qui n'a pas beaucoup d'argent."),
          w("couper", "يقطع", "Séparer en morceaux avec un outil."),
        ],
      },
      {
        id: 2,
        nameFr: "La hache tombe dans l'eau",
        emoji: "🌊",
        palette: "from-bright to-indigo",
        text: "Soudain, sa hache lui échappe et tombe au fond de la rivière. Le bûcheron pleure : c'est son seul outil.",
        words: [
          w("la hache", "الفأس", "Un outil pour couper le bois."),
          w("le fond", "القاع", "La partie la plus basse de l'eau."),
          w("l'outil", "الأداة", "Un objet qui sert à travailler."),
        ],
      },
      {
        id: 3,
        nameFr: "La hache en or",
        emoji: "✨",
        palette: "from-gold to-terracotta",
        text: "Un génie sort de l'eau avec une hache en or : « Est-ce la tienne ? » — « Non », répond le bûcheron. Le génie montre une hache en argent : « Non plus. »",
        words: [
          w("l'or", "الذهب", "Un métal jaune et précieux."),
          w("l'argent", "الفضة", "Un métal gris et brillant."),
          w("répondre", "يجيب", "Dire quelque chose après une question."),
        ],
      },
      {
        id: 4,
        nameFr: "La récompense",
        emoji: "🎁",
        palette: "from-lavender to-royal",
        text: "Enfin, le génie montre la vieille hache en fer : « Oui, c'est la mienne ! » Touché par son honnêteté, le génie lui offre les trois haches.",
        words: [
          w("le fer", "الحديد", "Un métal solide et gris."),
          w("honnête", "أمين", "Qui dit toujours la vérité."),
          w("la récompense", "المكافأة", "Un cadeau que l'on reçoit pour une bonne action."),
        ],
      },
      {
        id: 5,
        nameFr: "Le voisin menteur",
        emoji: "🤥",
        palette: "from-indigo to-navy",
        text: "Un voisin jaloux jette sa hache dans l'eau et dit que la hache en or est à lui. À cause de son mensonge, il perd tout.",
        words: [
          w("le voisin", "الجار", "Celui qui habite à côté de chez toi."),
          w("mentir", "يكذب", "Dire quelque chose de faux."),
          w("le mensonge", "الكذبة", "Une chose fausse que l'on dit."),
        ],
      },
    ],
  },
  {
    id: "pecheur-et-sa-femme",
    title: "Le pêcheur et sa femme",
    level: "2ème année moyenne",
    cover: "🐟",
    summary:
      "Un pêcheur attrape un poisson magique qui exauce les vœux. Mais sa femme en veut toujours plus…",
    duration: "15 min",
    status: "Publié",
    premium: true,
    scenes: [
      {
        id: 1,
        nameFr: "La pauvre cabane",
        emoji: "🛖",
        palette: "from-brown to-navy",
        text: "Un pêcheur et sa femme vivent dans une pauvre cabane au bord de la mer.",
        words: [
          w("le pêcheur", "صيّاد السمك", "Celui qui attrape des poissons."),
          w("la cabane", "الكوخ", "Une petite maison simple."),
          w("le bord de la mer", "شاطئ البحر", "L'endroit où la terre touche la mer."),
        ],
      },
      {
        id: 2,
        nameFr: "Le poisson magique",
        emoji: "🐟",
        palette: "from-bright to-royal",
        text: "Un jour, le pêcheur attrape un poisson qui parle : « Je suis un prince enchanté, laisse-moi partir ! » Le pêcheur le relâche dans l'eau.",
        words: [
          w("attraper", "يمسك", "Prendre quelque chose qui bouge."),
          w("le poisson", "السمكة", "Un animal qui vit dans l'eau."),
          w("relâcher", "يُطلق سراح", "Laisser partir, rendre la liberté."),
        ],
      },
      {
        id: 3,
        nameFr: "Le premier vœu",
        emoji: "🏡",
        palette: "from-gold to-terracotta",
        text: "Sa femme se fâche : « Retourne voir le poisson et demande-lui une jolie maison ! » Le poisson accorde le vœu.",
        words: [
          w("se fâcher", "يغضب", "Se mettre en colère."),
          w("le vœu", "الأمنية", "Une chose que l'on souhaite très fort."),
          w("accorder", "يمنح", "Donner ce qui est demandé."),
        ],
      },
      {
        id: 4,
        nameFr: "Toujours plus",
        emoji: "🏰",
        palette: "from-royal to-lavender",
        text: "Mais la femme n'est jamais satisfaite : elle veut un château, puis devenir reine, puis impératrice. À chaque fois, la mer devient plus sombre.",
        words: [
          w("satisfait", "راضٍ", "Content de ce que l'on a."),
          w("le château", "القلعة", "Une très grande maison avec des tours."),
          w("sombre", "مظلم", "Où il y a peu de lumière."),
        ],
      },
      {
        id: 5,
        nameFr: "Le retour à la cabane",
        emoji: "🌑",
        palette: "from-indigo to-navy",
        text: "Enfin, elle veut commander au soleil et à la lune. Le poisson répond : « Retourne chez toi. » Ils se retrouvent dans leur pauvre cabane : l'avidité leur a tout fait perdre.",
        words: [
          w("commander", "يأمر", "Donner des ordres."),
          w("la lune", "القمر", "Elle brille dans le ciel la nuit."),
          w("l'avidité", "الجشع", "Le fait de toujours vouloir plus."),
        ],
      },
    ],
  },
];

export const premiumQuizzes = {
  "petit-chaperon-rouge": [
    { id: "q1", type: "mcq", question: "Que porte la petite fille à sa grand-mère ?", options: ["Des fleurs", "Une galette et un pot de beurre", "Une pomme", "Un livre"], answer: 1 },
    { id: "q2", type: "mcq", question: "Qui rencontre-t-elle dans la forêt ?", options: ["Un chasseur", "Une fée", "Le loup", "Un ours"], answer: 2 },
    { id: "q3", type: "mcq", question: "Que signifie le mot « rusé » ?", options: ["Qui sait tromper les autres", "Très gentil", "Très fatigué", "Très grand"], answer: 0 },
    { id: "q4", type: "match", question: "Associe chaque mot à son image", pairs: [{ word: "le loup", emoji: "🐺" }, { word: "la forêt", emoji: "🌲" }, { word: "la grand-mère", emoji: "👵" }, { word: "le lit", emoji: "🛏️" }] },
  ],
  "blanche-neige": [
    { id: "q1", type: "mcq", question: "À qui la reine pose-t-elle sa question chaque jour ?", options: ["Au chasseur", "À son miroir", "Aux nains", "Au prince"], answer: 1 },
    { id: "q2", type: "mcq", question: "Combien de nains accueillent Blanche-Neige ?", options: ["Trois", "Cinq", "Sept", "Dix"], answer: 2 },
    { id: "q3", type: "mcq", question: "Que signifie « empoisonné » ?", options: ["Très sucré", "Qui contient du poison", "Très froid", "Très rouge"], answer: 1 },
    { id: "q4", type: "match", question: "Associe chaque mot à son image", pairs: [{ word: "la pomme", emoji: "🍎" }, { word: "le miroir", emoji: "🪞" }, { word: "le prince", emoji: "🤴" }, { word: "la reine", emoji: "👸" }] },
  ],
  cendrillon: [
    { id: "q1", type: "mcq", question: "Pourquoi l'appelle-t-on Cendrillon ?", options: ["Elle aime le gris", "Elle dort près des cendres", "Elle s'appelle Cendre", "Elle vit dans un volcan"], answer: 1 },
    { id: "q2", type: "mcq", question: "En quoi la fée transforme-t-elle la citrouille ?", options: ["En robe", "En château", "En carrosse", "En pantoufle"], answer: 2 },
    { id: "q3", type: "mcq", question: "Avant quelle heure Cendrillon doit-elle rentrer ?", options: ["Midi", "Minuit", "Huit heures", "Dix heures"], answer: 1 },
    { id: "q4", type: "match", question: "Associe chaque mot à son image", pairs: [{ word: "la citrouille", emoji: "🎃" }, { word: "le palais", emoji: "🏰" }, { word: "la pantoufle", emoji: "👠" }, { word: "la fée", emoji: "🧚" }] },
  ],
  "bucheron-honnete": [
    { id: "q1", type: "mcq", question: "Où tombe la hache du bûcheron ?", options: ["Dans un trou", "Dans la rivière", "Dans la neige", "Dans le feu"], answer: 1 },
    { id: "q2", type: "mcq", question: "En quoi est faite la vraie hache du bûcheron ?", options: ["En or", "En argent", "En fer", "En bois"], answer: 2 },
    { id: "q3", type: "mcq", question: "Que signifie « honnête » ?", options: ["Qui dit toujours la vérité", "Qui est très riche", "Qui ment souvent", "Qui est très fort"], answer: 0 },
    { id: "q4", type: "match", question: "Associe chaque mot à son image", pairs: [{ word: "la hache", emoji: "🪓" }, { word: "la rivière", emoji: "🌊" }, { word: "l'arbre", emoji: "🌲" }, { word: "la récompense", emoji: "🎁" }] },
  ],
  "pecheur-et-sa-femme": [
    { id: "q1", type: "mcq", question: "Où vivent le pêcheur et sa femme au début ?", options: ["Dans un château", "Dans une pauvre cabane", "Dans un palais", "Sur un bateau"], answer: 1 },
    { id: "q2", type: "mcq", question: "Que fait le pêcheur avec le poisson magique ?", options: ["Il le mange", "Il le vend", "Il le relâche", "Il le garde"], answer: 2 },
    { id: "q3", type: "mcq", question: "Que signifie « l'avidité » ?", options: ["Le fait de toujours vouloir plus", "La gentillesse", "La peur", "La fatigue"], answer: 0 },
    { id: "q4", type: "match", question: "Associe chaque mot à son image", pairs: [{ word: "le poisson", emoji: "🐟" }, { word: "le château", emoji: "🏰" }, { word: "la lune", emoji: "🌙" }, { word: "la cabane", emoji: "🛖" }] },
  ],
};
