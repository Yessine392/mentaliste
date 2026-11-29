// L'univers narratif : l'Observatoire de l'Esprit et le voyage initiatique guidé par le Veilleur.
// Les citations sont données en traduction française, avec leur œuvre d'origine.

export const MASTER = {
  name: 'Le Veilleur',
  title: 'Gardien de l’Observatoire',
};

// Prologue affiché à la première visite
export const PROLOGUE = [
  'Il existe, au-dessus des villes endormies, un observatoire que personne ne trouve par hasard.',
  'On n’y regarde pas les planètes. On y étudie un ciel plus étrange : celui de l’esprit humain.',
  'Chaque attention, chaque souvenir, chaque choix que l’on croit libre y brille comme une étoile.',
  'Je suis le Veilleur. J’ai appris à lire ce ciel, et je vais vous l’apprendre à mon tour.',
  'Il n’y a pas de magie ici. Seulement de la science, de l’art… et beaucoup de patience.',
  'Votre voyage commence à la lisière d’une forêt. Suivez la première lueur.',
];

// Les cinq chapitres du voyage (un par niveau)
export const CHAPTERS = [
  {
    n: 1, roman: 'I', name: 'La Forêt des Signes', color: '#9fd5c0',
    tagline: 'Apprendre que tout est signe',
    modules: ['m0', 'm2', 'm3', 'm15', 'm1'],
    epigraph: { text: 'L’homme y passe à travers des forêts de symboles / Qui l’observent avec des regards familiers.', author: 'Charles Baudelaire', work: 'Correspondances' },
    intro: 'La forêt est pleine de signes que les passants ne voient pas. Ici, vous apprendrez vos premiers miracles, les principes secrets qui les rendent possibles et la voix qui les fait exister.',
    trial: {
      name: 'L’Épreuve de la Clairière',
      intro: 'Au centre de la forêt se trouve une clairière où les arbres se taisent. Le Veilleur vous y attend, assis sur une souche. « Montrez-moi ce que vous avez appris à voir. »',
      win: 'Les arbres s’écartent. Au loin, on aperçoit les lumières d’une cité où chacun porte un masque.',
      seal: 'Sceau de la Forêt',
    },
  },
  {
    n: 2, roman: 'II', name: 'La Cité des Masques', color: '#c9a7e3',
    tagline: 'Lire ce que les visages cachent',
    modules: ['m4', 'm5', 'm6'],
    epigraph: { text: 'L’homme est moins lui-même quand il parle en son nom propre. Donnez-lui un masque, et il vous dira la vérité.', author: 'Oscar Wilde', work: 'Le Critique comme artiste' },
    intro: 'Dans la Cité, personne ne montre son vrai visage, et pourtant tout se lit : les fils invisibles de l’influence, les émotions qui affleurent, et la mémoire qui garde tout.',
    trial: {
      name: 'L’Épreuve du Bal Masqué',
      intro: 'Un bal est donné ce soir sur la grand-place. Mille masques dansent. « Trouvez qui ment, qui doute, et souvenez-vous de chacun », murmure le Veilleur.',
      win: 'Les masques tombent un à un. Sous la ville, un passage s’ouvre vers un labyrinthe où l’on entend chuchoter.',
      seal: 'Sceau des Masques',
    },
  },
  {
    n: 3, roman: 'III', name: 'Le Labyrinthe des Murmures', color: '#8fb8e8',
    tagline: 'Faire parler les secrets',
    modules: ['m7', 'm8', 'm9', 'm16', 'm17'],
    epigraph: { text: 'Je pensai à un labyrinthe de labyrinthes, à un sinueux labyrinthe croissant qui embrasserait le passé et l’avenir.', author: 'Jorge Luis Borges', work: 'Le Jardin aux sentiers qui bifurquent' },
    intro: 'Dans le labyrinthe, chaque couloir chuchote un secret. Vous y apprendrez à lire une vie dans un regard, à connaître un mot jamais prononcé, à prédire ce qui n’a pas encore eu lieu.',
    trial: {
      name: 'L’Épreuve du Fil d’Ariane',
      intro: 'Les murmures se mêlent et se contredisent. Le Veilleur vous tend un fil d’or : « Seule votre méthode vous fera sortir d’ici. »',
      win: 'Le fil vous mène à un escalier de marbre. En haut, les portes d’un palais immense, où chaque salle garde une prouesse.',
      seal: 'Sceau des Murmures',
    },
  },
  {
    n: 4, roman: 'IV', name: 'Le Palais de la Mémoire', color: '#e6c57e',
    tagline: 'Accomplir l’impossible',
    modules: ['m10', 'm11', 'm18', 'm19', 'm12'],
    epigraph: { text: 'Les mystérieux papillons de l’âme, dont le battement d’ailes nous révélera peut-être un jour le secret de la vie mentale.', author: 'Santiago Ramón y Cajal', work: 'Souvenirs de ma vie (à propos des neurones)' },
    intro: 'Le Palais abrite les prouesses : calendriers des siècles, jeux de cartes appris par cœur, esprits qui communiquent sans un mot, métal qui se plie. Rien de surnaturel, tout est entraînement.',
    trial: {
      name: 'L’Épreuve des Mille Salles',
      intro: 'Les salles du Palais se succèdent à l’infini. Dans chacune, une épreuve. « Le palais ne s’ouvre qu’à ceux qui s’en souviennent », dit le Veilleur.',
      win: 'La dernière porte donne sur la nuit. Devant vous, une scène posée sous les étoiles, et un public qui attend en silence.',
      seal: 'Sceau du Palais',
    },
  },
  {
    n: 5, roman: 'V', name: 'Le Théâtre des Étoiles', color: '#f0a98e',
    tagline: 'Devenir celui qu’on vient voir',
    modules: ['m13', 'm14', 'm20'],
    epigraph: { text: 'Le monde entier est un théâtre, et tous, hommes et femmes, n’en sont que les acteurs.', author: 'William Shakespeare', work: 'Comme il vous plaira' },
    intro: 'Le dernier chapitre ne se lit pas : il se joue. Construire un spectacle, créer ses propres effets, garder l’esprit critique et faire de cet art un métier.',
    trial: {
      name: 'La Grande Représentation',
      intro: 'Le rideau se lève. Le Veilleur s’assoit au dernier rang, comme un spectateur parmi d’autres. Ce soir, c’est vous qui tenez la scène.',
      win: 'Le public se lève. Le Veilleur sourit : « Vous n’avez plus besoin de moi. À votre tour, maintenant, de veiller. »',
      seal: 'Sceau des Étoiles',
    },
  },
];

// Une constellation par module : nom poétique, scène du Veilleur, citation, ancrage scientifique
export const CONSTELLATIONS = {
  m0: {
    name: 'Les Premières Lueurs',
    scene: 'Le Veilleur allume une bougie et la pose entre vous. « Avant toute théorie, je veux que vous voyiez le regard de quelqu’un qui vit un petit miracle. Trois effets, ce soir même. Le reste viendra. »',
    quote: { text: 'Le seul véritable voyage […] ce ne serait pas d’aller vers de nouveaux paysages, mais d’avoir d’autres yeux.', author: 'Marcel Proust', work: 'La Prisonnière' },
    science: 'Quand on demande un nombre « au hasard », les réponses se concentrent sur quelques valeurs, comme 7 (Kubovy et Psotka, 1976).',
  },
  m2: {
    name: 'Le Sentier Dérobé',
    scene: 'Un sentier se sépare en trois. « Le spectateur croit choisir son chemin. Votre art, c’est d’avoir déjà tracé les trois. »',
    quote: { text: 'La nature aime à se cacher.', author: 'Héraclite', work: 'Fragment 123' },
    science: 'Avec un forçage bien exécuté, presque tous les spectateurs prennent la carte prévue, et la plupart se sentent pourtant libres (Olson et al., 2015).',
  },
  m3: {
    name: 'Le Masque du Conteur',
    scene: 'Le Veilleur vous tend un masque de cuir. « La méthode fait le secret. Le personnage fait le miracle. Qui êtes-vous quand vous montez sur scène ? »',
    quote: { text: 'Le prestidigitateur […] est un acteur jouant un rôle de magicien.', author: 'Jean-Eugène Robert-Houdin', work: 'Les Secrets de la prestidigitation' },
    science: 'La magie est devenue un objet de science : la mise en scène guide l’attention et la mémoire du public (Kuhn, Amlani et Rensink, 2008).',
  },
  m15: {
    name: 'L’Écho des Clairières',
    scene: 'Dans la clairière, le moindre mot résonne. « Écoutez le silence entre deux phrases. C’est là que le public se penche vers vous. »',
    quote: { text: 'Le silence éternel de ces espaces infinis m’effraie.', author: 'Blaise Pascal', work: 'Pensées' },
    science: 'On reconnaît les émotions dans la voix d’un inconnu, même dans une langue qu’on ne parle pas (Scherer, Banse et Wallbott, 2001).',
  },
  m1: {
    name: 'Les Racines Anciennes',
    scene: 'Au pied d’un chêne immense, le Veilleur pose la main sur l’écorce. « Robert-Houdin, Annemann, Corinda… Vous marchez sur leurs racines. Et vous héritez aussi de leurs règles. »',
    quote: { text: 'Deux choses remplissent le cœur d’une admiration et d’une vénération toujours nouvelles : le ciel étoilé au-dessus de moi et la loi morale en moi.', author: 'Emmanuel Kant', work: 'Critique de la raison pratique' },
    science: 'Présenté comme un « pouvoir », le même tour fait davantage croire au paranormal que présenté comme un tour (Lesaffre et al., 2018).',
  },
  m4: {
    name: 'Les Fils Invisibles',
    scene: 'Entre les maisons de la Cité, des fils d’argent relient les passants. « Personne ne les voit. Pourtant chacun tire et se laisse tirer. Apprenez à les sentir. »',
    quote: { text: 'Le cœur a ses raisons que la raison ne connaît point.', author: 'Blaise Pascal', work: 'Pensées' },
    science: 'Six grands principes d’influence : réciprocité, engagement, preuve sociale, autorité, sympathie et rareté (Cialdini, 1984).',
  },
  m5: {
    name: 'Le Bal des Visages',
    scene: 'Sur la place, mille masques. « Le masque cache le visage, pas le corps. Regardez les épaules, les mains, le rythme du souffle. »',
    quote: { text: 'Nous sommes si accoutumés à nous déguiser aux autres qu’enfin nous nous déguisons à nous-mêmes.', author: 'François de La Rochefoucauld', work: 'Maximes' },
    science: 'Des expressions de base sont reconnues dans de nombreuses cultures (Ekman et Friesen, 1971), mais détecter le mensonge reste très difficile, même pour les experts.',
  },
  m6: {
    name: 'La Tour des Souvenirs',
    scene: 'Une tour s’élève au bout de la Cité, chaque fenêtre éclairée d’un souvenir. « Votre mémoire est un bâtiment. Je vais vous apprendre à en dessiner les plans. »',
    quote: { text: 'L’ordre des lieux conserve l’ordre des choses.', author: 'Cicéron', work: 'De l’orateur' },
    science: 'Les champions de mémoire n’ont pas un cerveau hors norme : ils utilisent surtout la méthode des lieux (Maguire et al., 2003).',
  },
  m7: {
    name: 'Le Miroir des Âmes',
    scene: 'Dans un couloir du labyrinthe, un miroir sans tain. « Quand vous décrivez quelqu’un, il se reconnaît. Mais c’est souvent l’humanité entière qu’il voit dans le miroir. »',
    quote: { text: 'Chaque homme porte la forme entière de l’humaine condition.', author: 'Michel de Montaigne', work: 'Essais, III, 2' },
    science: 'Des étudiants jugent très juste une description de personnalité… qui était la même pour tous (Forer, 1949).',
  },
  m8: {
    name: 'Les Billets Scellés',
    scene: 'Le Veilleur glisse un billet plié dans une enveloppe. « Ils sont persuadés que vous ne l’avez jamais lu. Ils ont vu, mais n’ont pas observé. »',
    quote: { text: 'Vous voyez, mais vous n’observez pas.', author: 'Arthur Conan Doyle', work: 'Un scandale en Bohême' },
    science: 'Environ la moitié des observateurs ne voient pas un gorille traverser la scène quand leur attention est occupée ailleurs (Simons et Chabris, 1999).',
  },
  m9: {
    name: 'La Main qui Guide',
    scene: 'Une main se pose sur votre poignet, si légère que vous ne la sentez pas. « Le corps parle avant la pensée. Il suffit de l’écouter du bout des doigts. »',
    quote: { text: 'Le corps est une grande raison.', author: 'Friedrich Nietzsche', work: 'Ainsi parlait Zarathoustra' },
    science: 'L’action idéomotrice (Carpenter, 1852) a permis à Faraday (1853) d’expliquer les tables tournantes : ce sont les mains des participants qui bougent, sans qu’ils le sachent.',
  },
  m16: {
    name: 'L’Oracle de Papier',
    scene: 'Sur une table de pierre, une enveloppe scellée depuis des jours. « Une prédiction ne voyage pas dans le temps. Elle voyage dans l’architecture de votre numéro. »',
    quote: { text: 'Le temps est la substance dont je suis fait.', author: 'Jorge Luis Borges', work: 'Nouvelle réfutation du temps' },
    science: 'Après coup, on croit avoir « toujours su » ce qui allait arriver : c’est le biais rétrospectif (Fischhoff, 1975).',
  },
  m17: {
    name: 'Le Carrefour des Hasards',
    scene: 'À un carrefour du labyrinthe, les chemins changent à chaque instant. « Sans accessoires, sans préparation, avec ce que le monde vous donne. Le hasard aime les esprits prêts. »',
    quote: { text: 'Dans les champs de l’observation, le hasard ne favorise que les esprits préparés.', author: 'Louis Pasteur', work: 'Discours de Lille, 1854' },
    science: 'Nous surestimons notre contrôle sur le hasard : c’est l’illusion de contrôle (Langer, 1975).',
  },
  m10: {
    name: 'L’Horloge des Siècles',
    scene: 'Dans la première salle du Palais, une horloge aux mille cadrans. « Donnez-moi une date, n’importe laquelle, et je vous dirai quel jour c’était. Ce n’est que de l’arithmétique, mais quelle arithmétique ! »',
    quote: { text: '[L’univers] est écrit dans la langue mathématique.', author: 'Galilée', work: 'L’Essayeur' },
    science: 'Retrouver le jour d’une date repose sur le calcul modulo 7, rendu célèbre par la règle du « Doomsday » de John Conway (1973).',
  },
  m11: {
    name: 'Le Jeu des Cinquante-Deux',
    scene: 'Cinquante-deux portes, une carte sur chacune. « Un jour, vous saurez où se trouve chaque carte sans même regarder. »',
    quote: { text: 'Penser, c’est oublier des différences, c’est généraliser, abstraire.', author: 'Jorge Luis Borges', work: 'Funes ou la mémoire' },
    science: 'L’expertise vient surtout d’une pratique délibérée, longue et structurée (Ericsson, Krampe et Tesch-Römer, 1993).',
  },
  m18: {
    name: 'Les Esprits Jumeaux',
    scene: 'Deux silhouettes, de part et d’autre d’une salle. L’une pense, l’autre répond. « On a cru les Zancig télépathes. Ils avaient simplement un langage que personne n’entendait. »',
    quote: { text: 'Je est un autre.', author: 'Arthur Rimbaud', work: 'Lettre du Voyant' },
    science: 'Au début du XXe siècle, les Zancig ont trompé de nombreux observateurs grâce à des codes verbaux d’une grande finesse.',
  },
  m19: {
    name: 'Le Métal qui Rêve',
    scene: 'Une cuillère repose sur un coussin de velours. « Le métal ne plie pas par la pensée. Mais le public, lui, se souviendra qu’il a plié. »',
    quote: { text: 'Toute technologie suffisamment avancée est indiscernable de la magie.', author: 'Arthur C. Clarke', work: 'Profils du futur' },
    science: 'Une simple phrase suggérant qu’une clé continue de se plier suffit pour que des témoins la voient plier (Wiseman et Greening, 2005).',
  },
  m12: {
    name: 'Le Sommeil Éveillé',
    scene: 'Dans la dernière salle, une lumière très douce. « On l’appelle sommeil, mais personne ne dort. C’est l’imagination qui accepte de suivre. »',
    quote: { text: 'Nous sommes de l’étoffe dont sont faits les rêves.', author: 'William Shakespeare', work: 'La Tempête' },
    science: 'L’hypnose n’est pas un sommeil : la réponse dépend surtout des attentes et de la suggestibilité de chacun (Kirsch et Lynn, 1995).',
  },
  m13: {
    name: 'L’Architecture du Rêve',
    scene: 'Le Veilleur déroule un plan de théâtre. « Un spectacle est une cathédrale : chaque effet est une pierre, et le public ne doit voir que la lumière. »',
    quote: { text: 'L’essentiel est invisible pour les yeux.', author: 'Antoine de Saint-Exupéry', work: 'Le Petit Prince' },
    science: 'La magie sert de laboratoire pour étudier la perception, l’attention et le sentiment d’impossible (Kuhn, 2019).',
  },
  m14: {
    name: 'La Lanterne du Sceptique',
    scene: 'Il vous confie une lanterne. « Plus vous saurez tromper, plus vous devrez refuser de vous tromper vous-même. Cette lumière-là ne s’éteint jamais. »',
    quote: { text: 'Le premier principe est que vous ne devez pas vous tromper vous-même, et vous êtes la personne la plus facile à tromper.', author: 'Richard Feynman', work: 'La Science du culte du cargo' },
    science: 'Lors du Projet Alpha (1979 à 1981), deux jeunes magiciens ont trompé un laboratoire de parapsychologie pendant des mois.',
  },
  m20: {
    name: 'Le Chemin des Scènes',
    scene: 'Au-delà du théâtre, mille scènes vous attendent : salons, entreprises, festivals. « Le trac ne vous quittera jamais. Faites-en votre allié. »',
    quote: { text: 'Soyez patient envers tout ce qui n’est pas résolu dans votre cœur, et essayez d’aimer les questions elles-mêmes.', author: 'Rainer Maria Rilke', work: 'Lettres à un jeune poète' },
    science: 'Se dire « je suis excité » plutôt que « je dois me calmer » améliore la performance avant une prise de parole (Brooks, 2014).',
  },
};

// Paroles du Veilleur, une par jour
export const MASTER_LINES = [
  'Ce soir, regardez une personne et devinez son humeur avant qu’elle ne parle. Puis vérifiez.',
  'Le public ne se souvient pas de la méthode. Il se souvient de ce qu’il a ressenti.',
  'Un raté assumé avec le sourire vaut mieux qu’un miracle récité sans âme.',
  'La patience est une technique. La plus difficile de toutes.',
  'Observer, c’est d’abord se taire.',
  'Chaque esprit est un ciel. Certains sont couverts, d’autres limpides. Aucun n’est vide.',
  'N’affirmez jamais un pouvoir que vous n’avez pas. Votre art suffit.',
  'Répétez à voix haute. Les mots que l’on ne dit jamais restent des mots de papier.',
  'La plus belle illusion est celle que le spectateur raconte lui-même le lendemain.',
  'Aujourd’hui, écoutez davantage que vous ne parlez. Vous serez étonné de ce que l’on vous dit.',
  'La mémoire aime les images absurdes. Plus c’est étrange, mieux on s’en souvient.',
  'Un bon mentaliste doute plus que son public.',
  'Le silence n’est pas un vide. C’est une scène où le spectateur entre seul.',
  'Celui qui croit tout voir ne regarde plus.',
];

// Citations pour clore le rituel quotidien
export const RITUAL_QUOTES = [
  { text: 'Nous pouvons être aveugles à l’évidence, et aveugles, de plus, à notre propre cécité.', author: 'Daniel Kahneman', work: 'Système 1 / Système 2' },
  { text: 'Je ne suis rien. Je ne serai jamais rien. […] À part ça, je porte en moi tous les rêves du monde.', author: 'Fernando Pessoa (Álvaro de Campos)', work: 'Bureau de tabac' },
  { text: 'Connaître les autres, c’est sagesse. Se connaître soi-même, c’est sagesse supérieure.', author: 'Lao-tseu', work: 'Tao-tö-king, 33' },
  { text: 'Vous voyez, mais vous n’observez pas.', author: 'Arthur Conan Doyle', work: 'Un scandale en Bohême' },
  { text: 'On ne voit bien qu’avec le cœur. L’essentiel est invisible pour les yeux.', author: 'Antoine de Saint-Exupéry', work: 'Le Petit Prince' },
  { text: 'Dans les champs de l’observation, le hasard ne favorise que les esprits préparés.', author: 'Louis Pasteur', work: 'Discours de Lille, 1854' },
  { text: 'Le seul véritable voyage […] ce ne serait pas d’aller vers de nouveaux paysages, mais d’avoir d’autres yeux.', author: 'Marcel Proust', work: 'La Prisonnière' },
  { text: 'Soyez patient envers tout ce qui n’est pas résolu dans votre cœur, et essayez d’aimer les questions elles-mêmes.', author: 'Rainer Maria Rilke', work: 'Lettres à un jeune poète' },
  { text: 'Chaque homme porte la forme entière de l’humaine condition.', author: 'Michel de Montaigne', work: 'Essais, III, 2' },
];

// Consignes du rituel d'observation (une par jour, environ 75 secondes chacune)
export const OBSERVATIONS = [
  'Sans bouger la tête, nommez mentalement cinq objets bleus autour de vous.',
  'Fermez les yeux. Comptez tous les sons que vous entendez, du plus proche au plus lointain.',
  'Regardez l’objet le plus proche pendant 20 secondes, puis fermez les yeux et décrivez-le dans ses moindres détails.',
  'Pensez à la dernière personne à qui vous avez parlé. Quelle était la position de ses mains ?',
  'Observez votre propre respiration. Où la sentez-vous le plus : le nez, la poitrine, le ventre ?',
  'Trouvez dans la pièce trois choses que vous n’aviez jamais remarquées.',
  'Repensez à votre trajet d’aujourd’hui. Retrouvez cinq détails visuels, dans l’ordre.',
  'Choisissez une couleur, puis cherchez-la partout autour de vous jusqu’à la fin du minuteur.',
  'Écoutez votre propre voix intérieure. Quel est le premier mot qui revient le plus ?',
  'Regardez vos mains comme si c’était la première fois. Combien de plis sur votre index ?',
  'Imaginez la pièce vue du plafond. Placez chaque meuble, puis ouvrez les yeux et vérifiez.',
  'Pensez à un visage familier. Quelle est la forme exacte de ses sourcils ?',
  'Repérez la source de lumière principale. Suivez les ombres qu’elle dessine.',
  'Fermez les yeux et touchez la surface la plus proche. Décrivez sa texture en trois mots.',
];
