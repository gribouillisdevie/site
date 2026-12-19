// Suite des textes détaillés des pages produits (45 pages), fusionnés dans textes-produits.js.
// Règle : ne jamais laisser croire que les dessins sont faits à la main ou à l'aquarelle par la créatrice.
const affiche = (extra) => [
  "Une affiche personnalisée au prénom, format A3",
  ...extra,
  "La place pour écrire ou tamponner la date sous chaque dessin",
  "En option : un tampon dateur à encre noire intégrée",
  "En français ou en anglais",
  "Version imprimée livrée chez vous ou PDF à imprimer, au choix"
];
const usageAffiche = (ou) => [
  "Choisissez la version imprimée ou le PDF, puis indiquez le prénom au moment de commander.",
  `Accrochez l'affiche ${ou}.`,
  "À chaque nouvelle première fois, notez ou tamponnez la date sous le dessin."
];
const faqCadre = ["Le cadre est-il fourni ?", "Non, l'affiche est livrée sans cadre. Elle entre dans un cadre A3 classique."];
const faqPdf = ["Comment marche la version PDF ?", "Vous recevez le fichier juste après l'achat et vous l'imprimez chez vous ou chez un imprimeur. Rien n'est envoyé par la poste."];

const cartes = (n, prixPdf, prixImp) => [
  `${n} cartes A6 avec leurs dos à remplir`,
  `Version PDF à imprimer (${prixPdf} €), disponible tout de suite après l'achat`,
  `Version imprimée sur carte épaisse, coins arrondis, livrée chez vous (${prixImp} €, livraison offerte en France)`,
  "En français ou en anglais"
];
const usageCartes = [
  "Choisissez le PDF à imprimer ou les cartes imprimées livrées chez vous.",
  "Le jour venu, posez la carte à côté de bébé ou de la scène, et prenez la photo.",
  "Notez la date au dos : les cartes et les photos racontent ensuite toute l'histoire."
];

const jeu = (lst) => [
  "105 cartes : 100 questions et 5 cartes spéciales",
  "Une couleur au dos pour savoir si la question est légère, moyenne ou profonde",
  "Format carte à jouer 6,3 × 8,8 cm, coins arrondis, papier mat 300 g",
  ...lst,
  "En français ou en anglais, au choix",
  "Imprimé et assemblé en France, livraison offerte en France (24,90 €)"
];
const usageJeu = [
  "Installez-vous au calme, sans écran.",
  "Tirez une carte à tour de rôle et répondez chacun votre tour.",
  "Commencez par les questions légères, puis allez vers les plus profondes quand vous en avez envie."
];

const chasse = (heros, theme) => ({
  intro: [
    `Un cadeau a disparu ! Avec ${heros}, votre enfant suit les indices de cachette en cachette jusqu'au trésor et découvre le coupable.`,
    `Cette chasse au trésor ${theme} à imprimer est prête à jouer : vous cachez 8 cartes dans la maison, le guide vous dit où. Idéale pour un anniversaire, un goûter ou un après-midi de pluie.`
  ],
  contenu: [
    "2 versions incluses : 4-7 ans (rébus en dessins, pas besoin de lire) et 7-10 ans (vraies devinettes)",
    "Le guide des parents, la fiche d'enquête, les 8 cartes à cacher, les cartes « Bravo » et un diplôme de détective",
    "Chaque version a son propre parcours et sa propre cachette finale",
    "2 PDF au format A4 (9,90 €), à imprimer autant de fois que vous voulez, aucun envoi postal"
  ],
  usage: [
    "Imprimez les pages et cachez les cartes en suivant le guide.",
    "À chaque carte, l'enfant devine la cachette suivante et barre des suspects sur sa fiche.",
    "À la fin, il trouve le trésor et le nom du coupable."
  ],
  faq: [
    ["Combien d'enfants peuvent jouer ?", "Un enfant seul ou un petit groupe, par exemple pendant un anniversaire. Vous pouvez imprimer plusieurs fiches d'enquête."],
    ["Faut-il savoir lire ?", "Non pour la version 4-7 ans, qui se joue avec des rébus en dessins. La version 7-10 ans propose de vraies devinettes."],
    ["Existe-t-il d'autres thèmes ?", "Oui : dinosaures, princesses et fées, pirates, safari, sirènes et océan, et un lot des 5 chasses à prix réduit."]
  ]
});

const lettres = (titre, intro, nb, pp, pd, faq) => ({
  titre, intro,
  contenu: [
    nb,
    `Version papier, imprimée et envoyée par la poste (${pp} €)`,
    `Ou version PDF à imprimer chez vous (${pd} €), disponible tout de suite après l'achat`,
    "Aussi disponible en anglais"
  ],
  usage: [
    "Choisissez la version papier ou le PDF.",
    "Prenez le temps d'écrire chaque lettre, à votre rythme.",
    "Glissez-la dans son enveloppe et offrez-la, ou gardez-la pour le bon moment."
  ],
  faq
});

const enigmes = (titre, intro, contenu, faq) => ({
  titre, intro, contenu,
  usage: [
    "Téléchargez le PDF juste après l'achat.",
    "Imprimez une enquête, ou lisez-la sur une tablette.",
    "L'enfant observe les indices, élimine les suspects et trouve le coupable. La solution est à la fin."
  ],
  faq
});

module.exports = {

  'bebe-chretien': {
    titre: "Affiche premières fois bébé chrétien personnalisée",
    intro: [
      "Le premier sourire, les premiers pas, et aussi le baptême, le premier Noël, la première messe… Cette version de l'affiche des premières fois de bébé ajoute les grands moments de la foi chrétienne.",
      "Vous notez la date sous chaque dessin, au fil des mois. L'affiche décore la chambre puis devient un souvenir de famille. Un joli cadeau de naissance ou de baptême, pour les parents, parrain et marraine."
    ],
    contenu: affiche(["Les premières fois de bébé et les grandes fêtes chrétiennes"]),
    usage: usageAffiche("dans la chambre de bébé"),
    faq: [["Est-ce un bon cadeau de baptême ?", "Oui, c'est l'une des idées préférées des parrains et marraines : le baptême fait partie des étapes à dater."], faqCadre, faqPdf]
  },

  'bebe-juif': {
    titre: "Affiche premières fois bébé juif personnalisée",
    intro: [
      "Les premières fois de bébé, avec en plus les grandes fêtes juives : premier Shabbat, premier Hanoucca, premier Pessa'h… Une version pensée pour les familles juives.",
      "À chaque étape, vous notez la date sous le dessin. L'affiche se garde dans la chambre puis dans les souvenirs de famille. Un cadeau de naissance qui a du sens."
    ],
    contenu: affiche(["Les premières fois de bébé et les grandes fêtes juives"]),
    usage: usageAffiche("dans la chambre de bébé"),
    faq: [["Existe-t-il d'autres versions ?", "Oui : une version classique, une version chrétienne et une version musulmane."], faqCadre, faqPdf]
  },

  'bebe-musulman': {
    titre: "Affiche premières fois bébé musulman personnalisée",
    intro: [
      "Les premières fois de bébé, avec en plus les grands moments de la foi musulmane : premier Ramadan en famille, premier Aïd… Une version pensée pour les familles musulmanes.",
      "Vous notez la date sous chaque dessin, au fil des mois. L'affiche décore la chambre puis devient un souvenir précieux. Un cadeau de naissance original et personnel."
    ],
    contenu: affiche(["Les premières fois de bébé et les grandes fêtes musulmanes"]),
    usage: usageAffiche("dans la chambre de bébé"),
    faq: [["Existe-t-il d'autres versions ?", "Oui : une version classique, une version chrétienne et une version juive."], faqCadre, faqPdf]
  },

  'grand': {
    titre: "Affiche premières fois enfant personnalisée",
    intro: [
      "Premier jour d'école, premier vélo sans roulettes, première dent qui tombe, première soirée pyjama… Les enfants grandissent vite, et ces moments aussi méritent leur date.",
      "Cette affiche suit les premières fois des enfants un peu plus grands. Elle se remplit au fil des années et reste un souvenir de toute l'enfance."
    ],
    contenu: affiche(["Les premières fois des enfants un peu plus grands, de l'école au vélo"]),
    usage: usageAffiche("dans la chambre de l'enfant"),
    faq: [["Pour quel âge ?", "Pour les enfants à partir de 3 ans environ, après l'affiche des premières fois de bébé."], ["Existe-t-elle en lot ?", "Oui, avec l'affiche des premières bêtises dans le coffret enfance."], faqCadre]
  },

  'papa': {
    titre: "Affiche premières fois de papa personnalisée",
    intro: [
      "Le premier biberon donné, le premier bain, la première nuit blanche, le premier « papa »… Devenir père, c'est aussi une suite de premières fois.",
      "Cette affiche garde la date de chacune. Un cadeau de naissance ou de fête des pères qui touche, à accrocher à côté de celle de bébé."
    ],
    contenu: affiche(["Les premières fois vécues en devenant papa"]),
    usage: usageAffiche("dans la chambre de bébé ou dans le salon"),
    faq: [["Quand l'offrir ?", "À la naissance, pour la première fête des pères ou pour un premier anniversaire de papa."], ["Existe-t-elle en lot ?", "Oui, avec l'affiche de maman, ou avec celles de bébé et de maman."], faqCadre]
  },

  'mamie-papi': {
    titre: "Affiche premières fois mamie et papi personnalisée",
    intro: [
      "La première fois qu'ils l'ont tenu dans leurs bras, le premier goûter chez eux, la première nuit chez mamie et papi… Les grands-parents ont toute leur place dans l'histoire de l'enfant.",
      "Cette affiche personnalisée garde la date de ces moments. Un cadeau pour annoncer une grossesse, pour une fête des grands-mères ou des grands-pères, ou pour Noël."
    ],
    contenu: affiche(["Les premières fois des grands-parents avec leur petit-enfant"]),
    usage: usageAffiche("chez les grands-parents"),
    faq: [["Peut-on l'offrir pour annoncer une grossesse ?", "Oui, c'est une jolie façon d'annoncer la nouvelle aux futurs grands-parents."], faqCadre, faqPdf]
  },

  'chien-chat': {
    titre: "Affiche premières fois chien ou chat personnalisée",
    intro: [
      "Son arrivée à la maison, sa première balade, sa première bêtise, son premier anniversaire… Un chien ou un chat fait partie de la famille, et ses premières fois aussi.",
      "Cette affiche au prénom de votre compagnon garde la date de chaque souvenir. Un cadeau original pour un nouvel adoptant ou pour un amoureux des animaux."
    ],
    contenu: affiche(["Les premières fois de votre chien ou de votre chat, avec son prénom"]),
    usage: usageAffiche("dans l'entrée ou le salon"),
    faq: [["Existe-t-elle pour un chien et pour un chat ?", "Oui, vous choisissez la version au moment de commander."], faqCadre, faqPdf]
  },

  'betises': {
    titre: "Affiche premières bêtises enfant personnalisée",
    intro: [
      "Lancer la purée, dessiner sur les murs, vider le rouleau de papier toilette… Sur le moment, on gronde. Quelques années plus tard, on en rit.",
      "Cette affiche drôle et personnalisée garde la date des premières petites bêtises. Un souvenir plein d'humour, à afficher dans la chambre ou la salle de jeux."
    ],
    contenu: affiche(["Les premières petites bêtises des enfants, à dater"]),
    usage: usageAffiche("dans la chambre ou la salle de jeux"),
    faq: [["Existe-t-il des cartes assorties ?", "Oui, le jeu de 40 cartes « premières bêtises » pour les prendre en photo."], ["Existe-t-elle en lot ?", "Oui, avec l'affiche des premières fois de grand dans le coffret enfance."], faqCadre]
  },

  'fruits-legumes': {
    titre: "Affiche premiers fruits et légumes bébé personnalisée",
    intro: [
      "Carotte, banane, petits pois, avocat… Pendant la diversification, bébé goûte un nouvel aliment presque chaque jour. Cette affiche permet de suivre et de dater chaque découverte.",
      "Pratique pour ne rien oublier, et joli souvenir des premiers repas. À accrocher dans la cuisine ou dans la chambre."
    ],
    contenu: affiche(["Les fruits et légumes à goûter pendant la diversification"]),
    usage: usageAffiche("dans la cuisine ou la chambre"),
    faq: [["À quel âge commencer ?", "Dès le début de la diversification alimentaire, en suivant les conseils de votre pédiatre."], faqCadre, faqPdf]
  },

  'cartes-annonce': {
    titre: "Cartes annonce grossesse à la famille",
    intro: [
      "Tu vas être mamie, tu vas être papi, tu vas être tata, grand frère, veux-tu être mon parrain… Ces 11 cartes annoncent la grande nouvelle à chacun, avec un message qui lui est destiné.",
      "Glissez-les dans une enveloppe, un cadeau ou une boîte : la surprise est garantie, et les réactions valent souvent une vidéo."
    ],
    contenu: [
      "11 cartes A6 avec un message pour chaque proche",
      "Version PDF à imprimer (7,90 €), disponible tout de suite après l'achat",
      "Version imprimée sur carte épaisse, livrée chez vous (15,90 €, livraison offerte en France)",
      "En français ou en anglais"
    ],
    usage: [
      "Choisissez les cartes à offrir selon votre famille.",
      "Remettez-les en main propre, dans une enveloppe ou un petit cadeau.",
      "Filmez les réactions : c'est un souvenir en plus."
    ],
    faq: [["Existe-t-il un lot avec les cartes grossesse ?", "Oui, le lot grossesse complète réunit ces 11 cartes et les 26 cartes étapes grossesse."], faqPdf]
  },

  'cartes-maman': {
    titre: "Cartes étapes premières fois de maman",
    intro: [
      "La tétée de bienvenue, le premier câlin, la première balade, le premier « je t'aime maman »… On photographie souvent bébé, rarement la maman. Ces 30 cartes gardent aussi ses premières fois à elle.",
      "Un cadeau doux pour une future ou jeune maman, à glisser dans la valise de maternité."
    ],
    contenu: cartes(30, "7,90", "22,90"),
    usage: usageCartes,
    faq: [["Existe-t-il un lot ?", "Oui : avec les cartes de papa (lot jeunes parents), ou avec celles de bébé et de papa (lot naissance)."], faqPdf]
  },

  'cartes-papa': {
    titre: "Cartes étapes premières fois de papa",
    intro: [
      "Le premier biberon donné, le premier bain, la première nuit blanche, le premier « papa »… Ces 33 cartes permettent à papa de garder lui aussi ses souvenirs de la première année.",
      "Une idée de cadeau de naissance ou de fête des pères, originale et pleine de tendresse."
    ],
    contenu: cartes(33, "7,90", "22,90"),
    usage: usageCartes,
    faq: [["Existe-t-il un lot ?", "Oui : avec les cartes de maman (lot jeunes parents), ou avec celles de bébé et de maman (lot naissance)."], faqPdf]
  },

  'cartes-grandit': {
    titre: "Cartes âges bébé et enfant, de 1 semaine à 10 ans",
    intro: [
      "1 semaine, 1 mois, 6 mois, 1 an… jusqu'à 10 ans. Ces 24 cartes d'âge accompagnent une photo à chaque étape, pour voir l'enfant grandir d'une image à l'autre.",
      "Mises côte à côte, les photos racontent toute l'enfance. Un cadeau de naissance utile pendant dix ans."
    ],
    contenu: cartes(24, "7,90", "22,90"),
    usage: usageCartes,
    faq: [["Faut-il toutes les utiliser ?", "Non, vous prenez celles qui vous plaisent. Beaucoup de parents font la photo au même endroit chaque fois pour mieux voir la différence."], faqPdf]
  },

  'cartes-betises': {
    titre: "Cartes premières bêtises enfant à photographier",
    intro: [
      "Les murs coloriés, le chat déguisé, la purée par terre… Ces 40 cartes servent à photographier les premières bêtises, pour en rire des années plus tard.",
      "Un cadeau plein d'humour pour des parents qui savent que les souvenirs les plus drôles sont souvent les plus précieux."
    ],
    contenu: cartes(40, "9,90", "26,90"),
    usage: usageCartes,
    faq: [["Existe-t-il une affiche assortie ?", "Oui, l'affiche personnalisée des premières bêtises, et le lot enfance avec les cartes premières fois de grand."], faqPdf]
  },

  'cartes-grand': {
    titre: "Cartes premières fois enfant de 3 à 10 ans",
    intro: [
      "Premier jour d'école, premier vélo sans roulettes, première dent de lait tombée, première soirée pyjama… Ces 51 cartes accompagnent les grandes premières fois de 3 à 10 ans.",
      "On les sort pour la photo, on note la date au dos, et on garde tout dans une boîte. Un souvenir d'enfance qui se construit année après année."
    ],
    contenu: cartes(51, "9,90", "26,90"),
    usage: usageCartes,
    faq: [["Existe-t-il un lot ?", "Oui, le lot enfance réunit ces cartes et les 40 cartes premières bêtises."], faqPdf]
  },

  'cartes-collection-complete': {
    titre: "Cartes étapes à imprimer, collection complète 7 jeux",
    intro: [
      "Grossesse, maman, papa, bébé, âges de 1 semaine à 10 ans, premières fois de grand et premières bêtises : les 7 jeux de cartes étapes réunis, soit 234 cartes.",
      "De la grossesse jusqu'à 10 ans, vous avez une carte pour chaque moment à photographier, à un prix bien plus doux que les jeux achetés un par un."
    ],
    contenu: [
      "Les 7 jeux de cartes A6 en PDF, avec leurs dos à remplir",
      "234 cartes en tout",
      "Des planches A4 (4 cartes par page, recto verso, repères de coupe) et des fichiers A6 pour l'imprimeur",
      "Près de 40 % moins cher que les 7 jeux achetés séparément (34,90 €)",
      "Disponible tout de suite après l'achat, aucun envoi postal"
    ],
    usage: [
      "Téléchargez les fichiers juste après l'achat.",
      "Imprimez chez vous sur papier épais, ou envoyez les fichiers A6 à un imprimeur.",
      "Sortez la bonne carte à chaque étape, prenez la photo et notez la date au dos."
    ],
    faq: [["Puis-je imprimer plusieurs fois ?", "Oui, pour votre usage personnel, autant de fois que vous voulez."], faqPdf]
  },

  'lot-grossesse-complete': {
    titre: "Lot cartes grossesse et annonce famille",
    intro: [
      "Toute la grossesse dans un seul coffret : les 26 cartes pour photographier chaque étape, et les 11 cartes pour annoncer la grande nouvelle à la famille.",
      "Du tout début de l'histoire au retour à la maison, en passant par l'annonce aux futurs grands-parents, rien n'est oublié."
    ],
    contenu: [
      "Ma grossesse (26 cartes) : l'annonce à papa, les échographies, les premiers coups de pied, une carte pour chaque mois, le retour à la maison…",
      "Annonce grossesse à la famille (11 cartes) : tu vas être mamie, papi, tata, tonton, grand frère, grande sœur…",
      "37 cartes A6 imprimées en recto verso sur carte 300 g, coins arrondis (32,90 €)",
      "En français ou en anglais, au choix",
      "Livraison offerte en France, envoi sous 3 à 5 jours"
    ],
    usage: usageCartes,
    faq: [["Est-ce un bon cadeau de baby shower ?", "Oui, c'est un cadeau très apprécié des futures mamans, à offrir dès l'annonce."]]
  },

  'lot-jeunes-parents': {
    titre: "Lot cartes étapes jeunes parents, maman et papa",
    intro: [
      "Un coffret pour les deux parents : les premières fois de maman et les premières fois de papa, pour que chacun garde ses souvenirs de la naissance et de la première année.",
      "Un cadeau de naissance qui pense aussi aux parents, pas seulement à bébé."
    ],
    contenu: [
      "Premières fois de maman (30 cartes) : la tétée de bienvenue, le premier câlin, le premier « je t'aime maman »…",
      "Premières fois de papa (33 cartes) : le premier biberon donné, le premier bain, la première nuit blanche…",
      "63 cartes A6 imprimées en recto verso sur carte 300 g, coins arrondis (39,90 €)",
      "En français ou en anglais, au choix",
      "Livraison offerte en France, envoi sous 3 à 5 jours"
    ],
    usage: usageCartes,
    faq: [["Peut-on ajouter les cartes de bébé ?", "Oui, le lot naissance réunit les cartes de bébé, de maman et de papa."]]
  },

  'lot-naissance': {
    titre: "Lot naissance cartes étapes bébé, maman et papa",
    intro: [
      "Le coffret de naissance complet : les premières fois de bébé, de maman et de papa, pour raconter la première année de toute la famille.",
      "93 cartes pour photographier chaque moment, du premier bain au premier Noël. Un cadeau de naissance généreux, à offrir seul ou à plusieurs."
    ],
    contenu: [
      "Premières fois de bébé (30 cartes) : bonjour le monde, premier bain, premier sourire, premiers pas, premier Noël…",
      "Premières fois de maman (30 cartes) et premières fois de papa (33 cartes)",
      "93 cartes A6 imprimées en recto verso sur carte 300 g, coins arrondis (54,90 €)",
      "En français ou en anglais, au choix",
      "Livraison offerte en France, envoi sous 3 à 5 jours"
    ],
    usage: usageCartes,
    faq: [["Est-ce une bonne idée de cadeau commun ?", "Oui, c'est un cadeau idéal à offrir à plusieurs pour une naissance ou une baby shower."]]
  },

  'lot-enfance': {
    titre: "Lot cartes enfance, premières bêtises et premières fois",
    intro: [
      "Pour garder les souvenirs de l'enfance, des premières bêtises jusqu'aux grandes premières fois : école, vélo, dent de lait, soirée pyjama…",
      "91 cartes à sortir au bon moment pour la photo, et une boîte de souvenirs qui grandit avec l'enfant."
    ],
    contenu: [
      "Premières bêtises (40 cartes) : celles qu'on gronde sur le moment et dont on rit des années après",
      "Premières fois de grand (51 cartes, de 3 à 10 ans) : premier jour d'école, premier vélo, première dent tombée…",
      "91 cartes A6 imprimées en recto verso sur carte 300 g, coins arrondis (44,90 €)",
      "En français ou en anglais, au choix",
      "Livraison offerte en France, envoi sous 3 à 5 jours"
    ],
    usage: usageCartes,
    faq: [["Pour quel âge ?", "Les premières bêtises dès 1 an environ, les premières fois de grand de 3 à 10 ans."]]
  },

  'coffret-enfance': {
    titre: "Coffret enfance : 2 affiches et 2 jeux de cartes à imprimer",
    intro: [
      "Les affiches personnalisées « Premières bêtises » et « Premières fois de grand », avec leurs deux jeux de cartes à photographier.",
      "Tout pour garder les souvenirs de l'enfance, en PDF, à un prix bien plus doux que les quatre produits achetés séparément."
    ],
    contenu: [
      "L'affiche « Premières petites bêtises » personnalisée avec le prénom, en PDF (A3, ou A4 sur demande)",
      "L'affiche « Premières fois de grand » personnalisée avec le prénom, en PDF",
      "Le jeu de 40 cartes « Premières bêtises » et le jeu de 51 cartes « Premières fois de grand », en PDF",
      "En français ou en anglais, près de 30 % moins cher (22,90 €)",
      "Aucun envoi postal"
    ],
    usage: [
      "Indiquez le prénom au moment de commander.",
      "Recevez les fichiers et imprimez-les chez vous ou chez un imprimeur.",
      "Datez les affiches et sortez les cartes pour les photos."
    ],
    faq: [faqPdf]
  },

  'jeu-en-attendant-toi': {
    titre: "Jeu de questions grossesse « En attendant toi »",
    intro: [
      "En attendant toi, c'est le jeu pour vivre la grossesse à deux, et pas chacun dans sa tête.",
      "100 questions pour partager ce que vous ressentez, rêver au bébé qui arrive et parler du parent que chacun veut être. Un cadeau d'annonce ou de baby shower qui crée de vrais moments."
    ],
    contenu: jeu([]),
    usage: usageJeu,
    faq: [["Pour qui ?", "Pour les futurs parents, pendant la grossesse. Il peut aussi se jouer avec les futurs grands-parents."], ["Quand l'offrir ?", "À l'annonce de la grossesse ou pendant une baby shower."]]
  },

  'jeu-nous-jeunes-parents': {
    titre: "Jeu de questions jeunes parents « Nous, jeunes parents »",
    intro: [
      "Nous, jeunes parents, c'est le jeu pour rester un couple quand bébé prend toute la place.",
      "100 questions pour se raconter la fatigue, les fiertés, les envies, et se retrouver tous les deux quelques minutes par soir."
    ],
    contenu: jeu([]),
    usage: usageJeu,
    faq: [["Combien de temps dure une partie ?", "Le temps que vous voulez : 3 questions pendant une sieste suffisent déjà."], ["Est-ce un bon cadeau de naissance ?", "Oui, un cadeau pour les parents, pas seulement pour bébé."]]
  },

  'jeu-dis-moi-tout-petit': {
    titre: "Jeu de questions enfant 3-6 ans « Dis-moi tout, petit »",
    intro: [
      "Dis-moi tout, petit, c'est le jeu pour que votre enfant vous raconte ce qu'il vit vraiment.",
      "Des questions simples et drôles, adaptées aux 3-6 ans, pour parler de l'école, des copains, des peurs et des rêves. Parfait au coucher ou à table."
    ],
    contenu: jeu([]),
    usage: usageJeu,
    faq: [["Mon enfant ne sait pas lire, est-ce un problème ?", "Non, c'est l'adulte qui lit la question."], ["Existe-t-il une version pour les plus grands ?", "Oui, « Dis-moi tout, grand » pour les 7-14 ans."]]
  },

  'jeu-dis-moi-tout-grand': {
    titre: "Jeu de questions 7-14 ans « Dis-moi tout, grand »",
    intro: [
      "Dis-moi tout, grand, c'est le jeu pour garder le lien avec votre enfant quand il grandit.",
      "Des questions pour les 7-14 ans, sur les amis, l'école, les envies et ce qui compte pour lui. Un bon moyen de parler sans que ça ressemble à un interrogatoire."
    ],
    contenu: jeu([]),
    usage: usageJeu,
    faq: [["Ça marche avec un pré-ado ?", "Oui, c'est fait pour : il choisit aussi des questions à vous poser."], ["Existe-t-il une version pour les petits ?", "Oui, « Dis-moi tout, petit » pour les 3-6 ans."]]
  },

  'jeu-raconte-moi': {
    titre: "Jeu de questions grands-parents « Raconte-moi »",
    intro: [
      "Raconte-moi, c'est le jeu pour que les souvenirs de famille ne se perdent pas.",
      "100 questions à poser à ses grands-parents sur leur enfance, leur rencontre, leur métier, leurs souvenirs. Un cadeau de Noël ou de fête des grands-mères qui réunit toutes les générations."
    ],
    contenu: jeu([]),
    usage: usageJeu,
    faq: [["Qui pose les questions ?", "Les petits-enfants, les enfants, ou toute la famille autour de la table."], ["Une idée pour garder les réponses ?", "Beaucoup de familles enregistrent les réponses avec leur téléphone : un trésor pour plus tard."]]
  },

  'city-world-trip': {
    titre: "Affiche voyage à cocher, city trip ou world trip",
    intro: [
      "Rome, Lisbonne, New York, le Japon… Cette affiche permet de cocher et de dater chaque ville ou chaque pays visité.",
      "Deux versions au choix : city trip, pour les villes, ou world trip, pour les pays. Un cadeau pour un couple voyageur, une famille ou un ami qui a toujours la valise prête."
    ],
    contenu: [
      "Une affiche personnalisée, format A3, version city trip ou world trip",
      "La place pour cocher et dater chaque destination",
      "En français ou en anglais",
      "Version imprimée livrée chez vous ou PDF à imprimer, au choix"
    ],
    usage: [
      "Choisissez city trip ou world trip, et la version imprimée ou le PDF.",
      "Accrochez l'affiche dans l'entrée ou le bureau.",
      "Au retour de chaque voyage, cochez la destination et notez la date."
    ],
    faq: [faqCadre, faqPdf]
  },

  'coffret-lettres': lettres(
    "Coffret de 41 lettres à écrire à ses proches",
    [
      "Les 41 lettres des 5 collections réunies : aux personnes que j'aime, de réconfort, de couple, à mon enfant pour plus tard, et souvenirs d'enfance.",
      "Chaque lettre commence par une phrase pour vous aider à écrire. Un cadeau pour dire enfin ce qu'on ne dit jamais."
    ],
    "41 lettres et leurs enveloppes",
    "39,90", "24,90",
    [["Faut-il être doué pour écrire ?", "Non, chaque lettre propose un début de phrase pour vous lancer."], faqPdf]
  ),

  'lettres-proches': lettres(
    "Lettres à écrire à ses proches : maman, papa, enfant, conjoint",
    [
      "Des lettres à écrire aux personnes que vous aimez : maman, papa, un enfant, votre conjoint, un frère, une amie…",
      "Chacune a son début de phrase pour vous aider, et son enveloppe. Un cadeau simple qui touche plus que bien des objets."
    ],
    "12 lettres à écrire et leurs enveloppes",
    "19,90", "9,90",
    [["À qui les offrir ?", "À toutes les personnes importantes pour vous, pour un anniversaire, Noël, la fête des mères ou des pères."], faqPdf]
  ),

  'lettres-reconfort': lettres(
    "Lettres de réconfort à écrire à un proche",
    [
      "Des mots doux à ouvrir dans les moments difficiles : une maladie, un deuil, une séparation, une période de doute.",
      "Vous écrivez les lettres à l'avance, la personne les ouvre quand elle en a besoin. Une façon d'être présent même à distance."
    ],
    "13 lettres à écrire et leurs enveloppes",
    "19,90", "9,90",
    [["Pour quelles situations ?", "Pour un proche qui traverse une épreuve, ou pour quelqu'un qui part loin pour longtemps."], faqPdf]
  ),

  'lettres-couple': lettres(
    "Lettres d'amour à écrire à son conjoint",
    [
      "Des lettres à écrire à la personne qu'on aime, pour lui dire ce que le quotidien fait parfois oublier.",
      "Un cadeau de Saint-Valentin, d'anniversaire de rencontre ou de mariage, plus personnel qu'un bouquet."
    ],
    "5 lettres à écrire et leurs enveloppes",
    "13,90", "6,90",
    [["Faut-il tout écrire d'un coup ?", "Non, vous pouvez en écrire une par occasion."], faqPdf]
  ),

  'lettres-plus-tard': lettres(
    "Lettres à ouvrir plus tard pour son enfant",
    [
      "Des lettres à écrire aujourd'hui, à ouvrir plus tard : le jour de ses 18 ans, de son premier amour, de son départ de la maison…",
      "Une capsule temporelle pleine d'amour, que votre enfant gardera toute sa vie."
    ],
    "5 lettres à écrire et leurs enveloppes",
    "13,90", "6,90",
    [["Quand les écrire ?", "Pendant la grossesse, à la naissance ou à n'importe quel âge."], faqPdf]
  ),

  'lettres-souvenirs': lettres(
    "Lettres souvenirs d'enfance à écrire à son enfant",
    [
      "Pour raconter à son enfant ses premières années, celles dont il ne se souviendra pas : sa naissance, ses premiers mots, ses petites manies.",
      "Des lettres à lui offrir quand il sera grand, pour qu'il connaisse son histoire."
    ],
    "6 lettres à écrire et leurs enveloppes",
    "13,90", "6,90",
    [["À quel âge les offrir ?", "Quand vous le sentez : à 10 ans, à 18 ans ou le jour où il devient parent à son tour."], faqPdf]
  ),

  'calendrier-ramadan': {
    titre: "Calendrier du Ramadan pour enfant à imprimer · 30 bonnes actions",
    intro: [
      "Et si, cette année, votre enfant vivait le Ramadan avec le cœur ? Chaque soir, il tire sa carte du jour : une bonne action toute simple, faire un câlin, offrir une datte au moment de l'iftar, pardonner à quelqu'un… Il la fait, il coche « fait ! », et vous le voyez rayonner de fierté.",
      "Puis il retourne la carte : une sourate à apprendre, une histoire de prophète ou un « le savais-tu ? ». Un moment rien qu'à vous, blottis l'un contre l'autre. Et chaque jour, il colorie une étoile sur son chemin du Ramadan… jusqu'à l'Aïd.",
      "Et le matin de l'Aïd, la fête continue : son cadeau a disparu ! Huit petites cartes cachées dans la maison le guident jusqu'à lui, avec un rébus en 3 dessins pour les plus petits et une devinette pour les plus grands. La chasse au trésor de l'Aïd est offerte avec le calendrier."
    ],
    contenu: [
      "Une couverture avec son prénom et le mode d'emploi",
      "« Mon chemin du Ramadan » : 30 étoiles à colorier, une par jour",
      "30 cartes recto verso illustrées à l'aquarelle : 30 bonnes actions au recto",
      "Au verso : 10 sourates courtes en phonétique avec leur sens, 10 histoires de prophètes avec leur leçon, 10 « le savais-tu ? »",
      "Sur chaque carte, « les mots à connaître » pour expliquer simplement iftar, dou'a, ablutions, Kaaba…",
      "En cadeau, la chasse au trésor de l'Aïd : le guide des parents, 8 cartes indices avec rébus et devinettes, 2 cartes « bravo » et 2 cartes vierges",
      "PDF de 18 pages + 8 pages de chasse à imprimer (9,90 €), disponible tout de suite après l'achat, aussi en anglais"
    ],
    usage: [
      "Téléchargez le PDF juste après l'achat.",
      "Imprimez les cartes en recto verso (bord long), puis découpez-les.",
      "Chaque soir, une carte, une bonne action, un moment ensemble."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous, chaque année et pour chacun de vos enfants."], ["Pour quel âge ?", "Pour les enfants de 4 à 10 ans environ : les plus petits le font avec un parent, les plus grands lisent seuls."]]
  },

  'chasse-paques': {
    titre: "Chasse aux œufs de Pâques à imprimer · enquête Inspecteur Gribouille",
    intro: [
      "Le matin de Pâques, les œufs en chocolat ont disparu… Mais qui a bien pu faire le coup ? Noisette, le petit lapin détective, attend votre enfant pour mener l'enquête. Carte après carte, il fouille la maison, devine la cachette suivante et barre les suspects sur sa fiche d'enquête.",
      "Ses yeux qui brillent, ses petits pas pressés dans le couloir, et ce cri de joie quand il découvre enfin les œufs… et le coupable ! Un matin de Pâques dont il se souviendra longtemps."
    ],
    contenu: [
      "2 versions incluses : 4-7 ans (rébus en 3 dessins, pas besoin de lire) et 7-10 ans (vraies devinettes)",
      "Chaque version a son propre parcours, son propre coupable et sa propre cachette finale",
      "Des cachettes nouvelles et faciles, que toutes les maisons ont : brosses à dents, tiroir à chaussettes, cartable, tapis de bain…",
      "Le guide des parents, la fiche d'enquête, les 8 cartes, 2 cartes « Bravo » (dont une pour les œufs cachés au jardin), une carte vierge et un diplôme",
      "2 PDF au format A4 (5,90 €), téléchargement immédiat, aussi en anglais"
    ],
    usage: [
      "Imprimez les pages et cachez les cartes en suivant le guide.",
      "À chaque carte, l'enfant devine la cachette suivante et barre des suspects sur sa fiche.",
      "À la fin, il trouve les œufs et le nom du coupable."
    ],
    faq: [["Et si les œufs sont cachés au jardin ?", "Utilisez la 2e carte « Bravo » : vous y écrivez où se trouvent les œufs, et votre enfant file les chercher dehors."], ["Plusieurs enfants peuvent jouer ?", "Oui, imprimez une fiche d'enquête par enfant. Les 2 versions ont des parcours différents : parfait pour des frères et sœurs d'âges différents."]]
  },

  'tout-sur-maman': {
    titre: "Tout sur maman · livret à remplir par l'enfant, cadeau fête des mères à imprimer",
    intro: [
      "Il y a des choses que seul un enfant sait dire de sa maman… Qu'elle sent bon comme les gâteaux. Qu'elle est la plus forte du monde pour faire des câlins. Qu'elle mange du chocolat en cachette (il l'a vue !).",
      "Ce petit livret, c'est votre enfant qui le remplit, avec ses mots à lui, ses fautes d'orthographe et ses dessins. Le jour de la fête des mères, maman l'ouvre… et fond. Dans quelques années, ce sera l'un de ses plus précieux trésors."
    ],
    contenu: [
      "Voici ma maman : un cadre pour la dessiner, son prénom, ses cheveux, ses yeux…",
      "Ce que maman aime, maman et moi, si maman était…, les petits secrets de maman",
      "Devine les réponses de maman : l'enfant répond à sa place, puis maman donne la vraie réponse",
      "Pourquoi j'aime ma maman, mon petit mot pour maman et le diplôme de la meilleure maman du monde",
      "Livret PDF de 10 pages illustré à l'aquarelle (5,90 €), aussi en anglais"
    ],
    usage: [
      "Téléchargez le PDF juste après l'achat.",
      "Imprimez le livret chez vous.",
      "Votre enfant le remplit (les plus petits peuvent dicter)… et l'offre à sa maman."
    ],
    faq: [["Pour quel âge ?", "De 3 à 12 ans environ : les plus petits dictent leurs réponses, les plus grands écrivent seuls."], ["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous, autant de fois que vous voulez : une fois par an, c'est encore plus beau."]]
  },

  'tout-sur-papa': {
    titre: "Tout sur papa · livret à remplir par l'enfant, cadeau fête des pères à imprimer",
    intro: [
      "Il y a des choses que seul un enfant sait dire de son papa… Qu'il sent bon le café. Qu'il est le plus fort du monde pour faire l'avion. Qu'il chante (très fort) sous la douche.",
      "Ce petit livret, c'est votre enfant qui le remplit, avec ses mots à lui, ses fautes d'orthographe et ses dessins. Le jour de la fête des pères, papa l'ouvre… et essaie de cacher qu'il est ému. Dans quelques années, ce sera l'un de ses plus précieux trésors."
    ],
    contenu: [
      "Voici mon papa : un cadre pour le dessiner, son prénom, ses cheveux, ses yeux…",
      "Ce que papa aime, papa et moi, si papa était…, les petits secrets de papa",
      "Devine les réponses de papa : l'enfant répond à sa place, puis papa donne la vraie réponse",
      "Pourquoi j'aime mon papa, mon petit mot pour papa et le diplôme du meilleur papa du monde",
      "Livret PDF de 10 pages illustré à l'aquarelle (5,90 €), aussi en anglais"
    ],
    usage: [
      "Téléchargez le PDF juste après l'achat.",
      "Imprimez le livret chez vous.",
      "Votre enfant le remplit (les plus petits peuvent dicter)… et l'offre à son papa."
    ],
    faq: [["Pour quel âge ?", "De 3 à 12 ans environ : les plus petits dictent leurs réponses, les plus grands écrivent seuls."], ["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous, autant de fois que vous voulez : une fois par an, c'est encore plus beau."]]
  },

  'lot-saint-valentin': {
    titre: "Lot Saint-Valentin à imprimer · affiche couple personnalisée et lettres d'amour",
    intro: [
      "Il y a eu ce premier regard, ce premier message, ce premier baiser… et tous ces petits moments qu'on croit ne jamais oublier. Ce lot les garde pour toujours : l'affiche de vos premières fois avec vos deux prénoms au cœur, et 5 lettres d'amour pour enfin écrire ce que l'on n'ose pas toujours dire.",
      "Un cadeau qui touche en plein cœur pour la Saint-Valentin, un anniversaire de rencontre, des fiançailles ou des noces."
    ],
    contenu: [
      "L'affiche « nos premières fois » personnalisée avec vos deux prénoms : 31 moments de couple à dater, 2 modèles au choix",
      "5 lettres d'amour à écrire, avec leurs enveloppes, une planche d'étiquettes et un guide d'écriture",
      "En français ou en anglais, au choix",
      "14,90 € le lot au lieu de 16,90 € (fichiers PDF, aucun envoi postal)"
    ],
    usage: [
      "Commandez sur Etsy en indiquant vos deux prénoms.",
      "Vos fichiers sont prêts sous 24 à 48 h.",
      "Imprimez, datez vos premières fois, écrivez vos lettres… et offrez."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, ce sont des PDF à imprimer chez vous ou chez un imprimeur. Aucun cadre n'est fourni."], ["Puis-je l'avoir en anglais ?", "Oui, choisissez la langue au moment de commander."]]
  },

  'lot-future-maman': {
    titre: "Lot future maman à imprimer · cartes grossesse, annonce à la famille et kit baby shower",
    intro: [
      "Neuf mois, ça passe si vite… Ce lot accompagne la future maman du premier « on attend un bébé » jusqu'à la fête prénatale, pour qu'aucun de ces moments ne s'efface.",
      "Les cartes étapes pour photographier le ventre qui s'arrondit, les cartes pour annoncer la grande nouvelle à la famille, et le kit baby shower pour que chacun laisse un mot à bébé."
    ],
    contenu: [
      "26 cartes étapes « Ma grossesse », en planches A4 et en format A6 pour imprimeur",
      "11 cartes « Annonce grossesse à la famille » : mamie, papi, tata, tonton, grand frère, grande sœur, parrain, marraine…",
      "Le kit baby shower : capsule temporelle avec lettres à ouvrir à 1, 10 et 18 ans, et jeux pour la fête",
      "16,90 € le lot au lieu de 22,70 €, PDF disponibles tout de suite, aussi en anglais"
    ],
    usage: [
      "Téléchargez les PDF juste après l'achat.",
      "Imprimez chez vous ou chez un imprimeur.",
      "Prenez les photos, annoncez la nouvelle et fêtez bébé."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, ce sont des PDF à imprimer chez vous."], ["Existe-t-il en anglais ?", "Oui, une version anglaise du lot existe aussi."]]
  },

  'lot-lettres-maman-papa': {
    titre: "Lettres à ouvrir quand… pour maman et papa · lot de 40 lettres à imprimer",
    intro: [
      "Ils nous ont tout donné. Ces 40 lettres sont une façon de leur rendre un peu de cet amour : 20 lettres pour maman et 20 lettres pour papa, à ouvrir au bon moment… quand ils ont besoin de rire, d'un câlin, ou simplement de se souvenir à quel point ils sont aimés.",
      "Le cadeau parfait pour la fête des mères et la fête des pères, un anniversaire, Noël… ou sans raison, juste pour leur dire merci."
    ],
    contenu: [
      "20 lettres « à ouvrir quand… » pour maman, chacune avec son cœur aquarelle",
      "20 lettres « à ouvrir quand… » pour papa, aux cœurs marron, beige, kaki et bordeaux",
      "Pour chacun : 20 enveloppes à plier et 20 étiquettes rondes",
      "En cadeau : les livrets « Tout sur maman » et « Tout sur papa », que votre enfant remplit avec ses mots à lui",
      "12,90 € le lot au lieu de 27,60 €, PDF disponibles tout de suite, aussi en anglais"
    ],
    usage: [
      "Téléchargez les 4 PDF juste après l'achat.",
      "Imprimez chez vous, sur du papier épais de préférence.",
      "Écrivez, glissez chaque lettre dans son enveloppe… et offrez."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, ce sont des PDF à imprimer chez vous."], ["Peut-on les acheter séparément ?", "Oui, les lettres pour maman et les lettres pour papa existent aussi chacune seule."]]
  },

  'interview-anniversaire': {
    titre: "Mes interviews d'anniversaire de 1 à 18 ans · livret souvenir à imprimer",
    intro: [
      "Il y a des choses qu'on croit ne jamais oublier… son premier mot préféré, sa peur des orages, ce qu'il voulait faire « quand il serait grand ». Et puis les années passent, si vite.",
      "Chaque année, le jour de son anniversaire, votre enfant répond aux mêmes questions, et vous essayez de deviner ses réponses. Le jour de ses 18 ans, vous lui offrez le livret : toute son enfance, racontée par lui-même, avec son écriture qui grandit page après page. Un cadeau qui le fera rire… et pleurer un peu aussi."
    ],
    contenu: [
      "Pour chaque âge de 1 à 18 ans, 3 pages : « j'ai … ans », « ma vie à … ans » et « devine mes réponses »",
      "Sa photo, sa main, sa taille, ses préférés, ses peurs, ses fiertés et son plus beau souvenir de l'année",
      "Un mot doux des parents chaque année",
      "3 pages bonus : ma main qui grandit, ma courbe de taille, ce qui a changé de 1 à 18 ans",
      "PDF de 58 pages à imprimer (8,90 €), A4 et lettre US, disponible tout de suite après l'achat, aussi en anglais"
    ],
    usage: [
      "Téléchargez le PDF juste après l'achat.",
      "Chaque année, le jour de son anniversaire, imprimez les 3 pages de son âge et remplissez-les ensemble.",
      "Le jour de ses 18 ans, offrez-lui le livret."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous, autant de fois que vous voulez."], ["Et si on commence après 1 an ?", "Aucun souci : commencez à l'âge de votre enfant, chaque année a ses propres pages."]]
  },

  'kit-baby-shower': {
    titre: "Kit baby shower à imprimer · capsule temporelle et jeux",
    intro: [
      "Et si votre baby shower laissait à bébé un vrai trésor ? Le jour de la fête, chacun écrit une lettre pour bébé : une à ouvrir pour ses 1 an, une pour ses 10 ans, une pour ses 18 ans. Les enveloppes sont glissées dans la capsule, et les parents la gardent précieusement jusqu'au grand jour.",
      "Imaginez-le à 18 ans, en train de lire les mots que sa famille et vos amis ont écrits pour lui, avant même sa naissance. Leurs espoirs, leurs conseils, leur amour… intacts, des années plus tard."
    ],
    contenu: [
      "La couverture « notre capsule temporelle », avec les 3 étapes expliquées",
      "3 lettres à écrire : pour ses 1 an, pour ses 10 ans, pour ses 18 ans",
      "« Le jour de ta naissance » : la météo, la chanson du moment, ce que papa a dit en voyant bébé… le monde tel qu'il était",
      "Les étiquettes des enveloppes et la liste « ils t'ont écrit »",
      "Mes pronostics, mon conseil et mon vœu pour toi, bébé",
      "3 jeux : le quiz de la future maman, le bingo des cadeaux, le tour de ventre",
      "PDF de 13 pages à imprimer (6,90 €), disponible tout de suite après l'achat, aussi en anglais"
    ],
    usage: [
      "Téléchargez le PDF juste après l'achat.",
      "Imprimez autant de pages que vous avez d'invités, chez vous ou en imprimerie.",
      "Le jour de la fête, chacun écrit, joue, rit… et laisse une trace pour bébé."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous, autant de fois que vous voulez."], ["Quel format de papier ?", "Le fichier est au format lettre US et s'imprime parfaitement sur une feuille A4."]]
  },

  'lettres-ouvrir-papa': {
    titre: "Lettres à ouvrir quand… pour papa",
    intro: [
      "Quand tu as besoin de rire, quand tu as besoin d'un câlin, quand je te manque, le jour de ton anniversaire… 20 lettres à écrire à son papa, à ouvrir au bon moment.",
      "Un cadeau de fête des pères ou d'anniversaire qui le fera sourire pendant des mois."
    ],
    contenu: [
      "20 lettres « à ouvrir quand… » pour papa",
      "20 enveloppes à imprimer et plier, et 20 étiquettes rondes pour les fermer",
      "1 page d'introduction avec des débuts de phrases",
      "PDF A4 de 64 pages à imprimer (7,90 €), disponible tout de suite après l'achat, aussi en anglais"
    ],
    usage: [
      "Imprimez les lettres, les enveloppes et les étiquettes.",
      "Écrivez chaque lettre, glissez-la dans son enveloppe et fermez-la avec l'étiquette.",
      "Offrez le paquet : papa ouvre chaque lettre au bon moment."
    ],
    faq: [["Est-ce envoyé par la poste ?", "Non, c'est un PDF à imprimer chez vous."], ["Existe-t-il une version pour maman ?", "Oui, les lettres à ouvrir quand… pour maman."]]
  },

  'livre-premieres-fois': {
    titre: "Album souvenir de la grossesse à 10 ans « Tes premières fois »",
    intro: [
      "Un album à remplir pour garder toute l'histoire de son enfant : la grossesse, la naissance, sa première année, ses années de petit et de grand, jusqu'à ses 10 ans… et au-delà.",
      "Un seul livre pour tout noter, au lieu de souvenirs éparpillés. Un cadeau de naissance qu'on offre une fois et qu'on remplit toute une enfance."
    ],
    contenu: [
      "Un livre relié à couverture rigide, 128 pages à remplir, de la grossesse à 10 ans et au-delà",
      "Des pages pour la grossesse, la naissance, chaque première fois, chaque anniversaire et chaque année d'école, avec des cadres photo",
      "En français ou en anglais",
      "Disponible sur Amazon"
    ],
    usage: [
      "Commandez le livre sur Amazon.",
      "Remplissez les pages au fil des années, avec des dates, des anecdotes et des photos.",
      "Offrez-le à votre enfant, avec la lettre à ouvrir le jour de ses 18 ans."
    ],
    faq: [["Où l'acheter ?", "Le livre est vendu sur Amazon, le lien est sur cette page."], ["Existe-t-il en anglais ?", "Oui, une version anglaise est aussi disponible sur Amazon."]]
  },

  'enigmes-noel-2-5-ans': enigmes(
    "Calendrier de l'Avent énigmes 2-5 ans à imprimer",
    [
      "24 petites enquêtes de Noël, une par jour du 1er au 24 décembre. Chaque matin, votre enfant observe l'indice en image et trouve qui a fait la bêtise.",
      "Un calendrier de l'Avent sans chocolat, qui fait réfléchir et rire, même avant de savoir lire."
    ],
    ["24 enquêtes de Noël avec des indices en images", "Les solutions", "PDF à imprimer (5,90 €), disponible tout de suite après l'achat", "Aussi en anglais"],
    [["Mon enfant ne sait pas lire, peut-il jouer ?", "Oui, tout se joue avec les images. L'adulte lit la petite histoire."], faqPdf]
  ),

  'enigmes-noel-5-10-ans': enigmes(
    "Calendrier de l'Avent énigmes 5-10 ans à imprimer",
    [
      "24 enquêtes de l'Avent, de plus en plus difficiles, avec 4 à 8 suspects. Chaque jour, un nouveau mystère de Noël à résoudre.",
      "Un calendrier de l'Avent qui occupe, fait réfléchir et change des chocolats."
    ],
    ["24 enquêtes de Noël, de 4 à 8 suspects", "Les solutions expliquées", "PDF à imprimer (5,90 €), disponible tout de suite après l'achat", "Aussi en anglais"],
    [["Peut-on l'utiliser après Noël ?", "Oui, les enquêtes se jouent toute l'année."], faqPdf]
  ),

  'enigmes-2-4-ans': enigmes(
    "Livre d'énigmes 2-4 ans à imprimer, 64 enquêtes",
    [
      "Les petits animaux font des bêtises : un indice en image, et on trouve le coupable. 64 enquêtes adaptées aux tout-petits.",
      "Un jeu calme pour apprendre à observer, à comparer et à réfléchir, en s'amusant."
    ],
    ["64 enquêtes avec des indices en images", "Les solutions", "PDF à imprimer (6 €), disponible tout de suite après l'achat", "Aussi en anglais"],
    [["Dès quel âge ?", "Dès 2 ans avec un adulte, qui lit la petite histoire."], faqPdf]
  ),

  'enigmes-7-10-ans': enigmes(
    "Livre d'énigmes 7-10 ans à imprimer, 58 enquêtes",
    [
      "58 enquêtes de détective avec jusqu'à 8 suspects et des indices pièges. Votre enfant lit, observe et déduit qui est le coupable.",
      "Les solutions sont expliquées pas à pas, pour comprendre le raisonnement. Idéal pour les vacances, les trajets ou un temps calme."
    ],
    ["58 enquêtes, jusqu'à 8 suspects", "Les solutions expliquées pas à pas", "PDF à imprimer (6 €), disponible tout de suite après l'achat", "Aussi en anglais"],
    [["Mon enfant peut-il jouer seul ?", "Oui, à partir du moment où il lit bien."], faqPdf]
  ),

  'enigmes-mystere-au-parc': enigmes(
    "Livre-jeu d'enquête dès 10 ans, Mystère au parc d'attractions",
    [
      "Une grande enquête de 54 pages, en 5 chapitres, avec 320 suspects. Le lecteur avance d'indice en indice pour résoudre le mystère du parc d'attractions.",
      "Les solutions sont en QR code, pour ne pas tricher par erreur. Pour les enfants dès 10 ans, et pour les adultes qui aiment les énigmes."
    ],
    ["Une enquête de 54 pages en 5 chapitres", "320 suspects", "Les solutions en QR code", "PDF à imprimer (7,90 €) ou livre broché sur Amazon"],
    [["Existe-t-il en livre papier ?", "Oui, il est aussi vendu en livre broché sur Amazon."], faqPdf]
  ),

  'chasse-tresor-dinosaures': Object.assign({ titre: "Chasse au trésor dinosaures à imprimer" }, chasse("Rexou le petit dino", "des dinosaures")),
  'chasse-tresor-princesses-fees': Object.assign({ titre: "Chasse au trésor princesses et fées à imprimer" }, chasse("Étoile la licorne, au château des Nuages", "des princesses et des fées")),
  'chasse-tresor-safari': Object.assign({ titre: "Chasse au trésor safari jungle à imprimer" }, chasse("Kiki le petit singe, parmi les animaux de la savane", "de la savane")),
  'chasse-tresor-sirenes-ocean': Object.assign({ titre: "Chasse au trésor sirènes et océan à imprimer" }, chasse("Pince le petit crabe, au fond de l'océan", "des sirènes et de l'océan")),

  'chasses-au-tresor-lot': {
    titre: "Lot de 5 chasses au trésor à imprimer",
    intro: [
      "Dinosaures, princesses et fées, pirates, safari, sirènes et océan : les 5 chasses au trésor réunies, chacune en version 4-7 ans et 7-10 ans, soit 10 jeux.",
      "De quoi animer plusieurs anniversaires, ou garder un jeu prêt pour chaque après-midi de pluie, à un prix bien plus doux."
    ],
    contenu: [
      "Les 5 chasses au trésor, chacune en version 4-7 ans et 7-10 ans : 10 jeux en tout",
      "Chaque jeu a sa propre cachette finale : l'enfant ne devine jamais",
      "Bien moins cher que les 5 thèmes achetés séparément (29,90 €)",
      "Disponible tout de suite après l'achat, aucun envoi postal"
    ],
    usage: [
      "Choisissez le thème du jour et imprimez-le.",
      "Cachez les 8 cartes en suivant le guide.",
      "Laissez les enfants mener l'enquête jusqu'au trésor."
    ],
    faq: [["Peut-on rejouer ?", "Oui, chaque thème a deux versions avec des parcours différents, et vous pouvez réimprimer autant que vous voulez."], faqPdf]
  }
};
