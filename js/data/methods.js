// L'Atelier des méthodes : chaque effet décomposé en étapes précises.
// Pour chaque étape : le geste ou la phrase (do), le point critique (key) et l'erreur fréquente (err).
export const methods = [
  {
    id: 'nombre37', lesson: 'm0l1', icon: '🔢', name: 'Le nombre 37', family: 'Forçage psychologique', difficulty: 1,
    effect: 'Un spectateur pense librement à un nombre. Votre prédiction, posée avant, est la bonne.',
    setup: ['« 37 » écrit sur un papier plié', '« 35 » noté dans votre téléphone (sortie)'],
    steps: [
      { do: 'Écrire la prédiction sans la montrer, plier, poser sur la table.', key: 'La prédiction est posée AVANT la question : c’est elle qui crée l’impossible.', err: 'Écrire après avoir entendu le nombre : l’effet disparaît.' },
      { do: '« Pensez à un nombre entre 1 et 50. »', key: 'Le ton est léger, comme une simple expérience.', err: 'Annoncer « je vais deviner » : la pression pousse à choisir bizarrement.' },
      { do: '« Deux chiffres, tous les deux impairs. Par exemple 15… mais pas 15. »', key: 'L’exemple 15 élimine 15 tout en donnant le modèle « deux chiffres impairs ».', err: 'Oublier « pas 15 » : 15 devient la réponse la plus fréquente.' },
      { do: '« Et deux chiffres différents : pas 11, pas 33. »', key: 'Il ne reste que 13, 17, 19, 31, 35, 37 et 39.', err: 'Dire les contraintes lentement : elles paraissent alors suspectes.' },
      { do: '« Dites-le à voix haute. »', key: 'La réponse est dite AVANT toute révélation.', err: 'Faire déplier le papier avant d’entendre le nombre.' },
      { do: '37 : « Dépliez. » · 35 : montrer le téléphone · autre : « Gardez ce nombre en tête. »', key: 'Une réplique prête pour chaque cas, sans une seconde d’hésitation.', err: 'Hésiter ou s’excuser : le public sent que ça aurait pu rater.' },
    ],
  },
  {
    id: 'livre1089', lesson: 'm0l2', icon: '📖', name: 'La prédiction du livre', family: 'Principe mathématique', difficulty: 1,
    effect: 'Un calcul libre sur le téléphone du spectateur donne une page et un mot. Vous l’aviez prédit.',
    setup: ['Un livre : noter le 9e mot de la page 108 (choisir un mot visuel)', 'Le mot écrit, dans une enveloppe ou sous un verre'],
    steps: [
      { do: '« Ouvrez la calculatrice de votre téléphone. »', key: 'Son téléphone, pas le vôtre : aucune suspicion de trucage.', err: 'Faire calculer de tête : les erreurs de calcul sont fréquentes.' },
      { do: '« Un nombre à trois chiffres, tous différents, du plus grand au plus petit. Pas le mien (852). »', key: 'Décroissants et différents : la soustraction tombe toujours sur un nombre qui mène à 1089.', err: 'Accepter 333 ou 121 : le calcul donne 0 ou 99, et l’effet échoue.' },
      { do: '« Retournez-le et soustrayez le petit du grand. »', key: 'Exemple : 852 − 258 = 594.', err: 'Regarder l’écran : vous devez être tourné, loin du téléphone.' },
      { do: '« Retournez le résultat et additionnez les deux. »', key: '594 + 495 = 1089. Toujours.', err: 'Retourner le mauvais nombre : c’est le résultat de la soustraction qu’on retourne, pas le nombre de départ.' },
      { do: '« Les trois premiers chiffres : une page. Le dernier : un mot. Comptez. »', key: 'Le nombre 1089 n’est jamais prononcé : il « devient » une page et un mot.', err: 'Dire « 1089 » à voix haute : un spectateur peut reconnaître le principe.' },
      { do: '« Lisez le mot… Ouvrez l’enveloppe. »', key: 'Le mot est lu à voix haute avant l’ouverture.', err: 'Ouvrir l’enveloppe avant : le public compare au lieu de ressentir.' },
    ],
  },
  {
    id: 'equivoque', lesson: 'm0l3', icon: '🗝️', name: 'L’objet choisi d’avance', family: 'Équivoque', difficulty: 2,
    effect: 'Trois objets. Le spectateur élimine librement. Il reste la clé, prédite depuis le début.',
    setup: ['Trois objets : clé (forcée), pièce, stylo', '« LA CLÉ » écrit sous votre verre'],
    steps: [
      { do: '« Posez un doigt sur deux objets. »', key: 'Le mot « posez » ne dit ni garder ni éliminer.', err: 'Dire « choisissez » ou « éliminez » : vous vous enfermez dans une seule branche.' },
      { do: 'Clé non touchée : « Parfait, on écarte ces deux-là. »', key: 'Les deux objets touchés sont éliminés : il reste la clé.', err: 'Marquer un temps de réflexion avant d’interpréter.' },
      { do: 'Clé touchée : écarter l’objet non touché. « Donnez-m’en un. »', key: '« Donnez-m’en un » reste ambigu : donner peut vouloir dire garder ou jeter.', err: 'Dire « choisissez-en un » : cela fixe le sens du choix.' },
      { do: 'Il donne l’autre objet : « Merci. Il vous reste la clé. »', key: 'Donner = éliminer.', err: 'Prendre la clé dans sa main à lui.' },
      { do: 'Il donne la clé : « Vous avez choisi celui-ci. » Poser la clé au centre.', key: 'Donner = choisir. Même assurance que dans les autres branches.', err: 'Changer de ton dans cette branche : le public perçoit l’ajustement.' },
      { do: '« Vous auriez pu changer d’avis, d’accord ? Soulevez mon verre. »', key: 'Le résumé efface la procédure de la mémoire du public.', err: 'Récapituler les étapes exactes : cela rappelle les alternatives.' },
    ],
  },
  {
    id: 'coupecroisee', lesson: 'm2l1', icon: '✂️', name: 'Le forçage par coupe croisée', family: 'Forçage de carte', difficulty: 2,
    effect: 'Le spectateur coupe le jeu où il veut. La carte « coupée » est celle que vous aviez prédite.',
    setup: ['La carte à forcer sur le dessus du paquet', 'Votre prédiction déjà écrite'],
    steps: [
      { do: 'Poser le paquet face en bas. « Coupez où vous voulez. »', key: 'La carte forcée est sur le dessus du paquet du bas après la coupe.', err: 'Laisser le spectateur mélanger avant : la carte quitte le dessus.' },
      { do: '« Posez la moitié du bas en croix sur l’autre. »', key: 'Guider le geste de la main pour obtenir la croix sans hésitation.', err: 'Poser la moitié du haut en croix : la carte forcée ne sera plus au bon endroit.' },
      { do: 'Parler 15 à 30 secondes d’autre chose (la prédiction, le hasard…).', key: 'Ce délai est le cœur du forçage : la mémoire de la procédure se brouille.', err: 'Révéler tout de suite : le spectateur reconstitue l’ordre des paquets.' },
      { do: 'Soulever la moitié en croix : « Prenez la carte où vous avez coupé. »', key: 'Désigner la carte du dessus du paquet du bas : c’est la carte forcée.', err: 'Prendre la carte vous-même : le spectateur doit la prendre.' },
      { do: '« Regardez-la, montrez-la à tout le monde. » Puis révéler la prédiction.', key: 'Le spectateur tient la carte : il devient témoin de son propre « choix ».', err: 'Montrer la prédiction avant que la carte soit vue par tous.' },
    ],
  },
  {
    id: 'coupdavance', lesson: 'm2l2', icon: '✉️', name: 'Le coup d’avance', family: 'Billets', difficulty: 3,
    effect: 'Plusieurs spectateurs écrivent une pensée. Vous les lisez une à une, billets fermés.',
    setup: ['Un billet dont vous connaissez le contenu', 'Ce billet plié de façon reconnaissable (en quatre, coin corné)'],
    steps: [
      { do: 'Faire écrire et plier les billets, les mélanger dans un bol avec le vôtre.', key: 'Votre billet connu doit être repérable d’un coup d’œil, sans fouiller.', err: 'Un pli identique aux autres : vous ne le retrouvez plus.' },
      { do: 'Prendre un billet AUTRE que le vôtre, le porter au front.', key: 'Ne jamais prendre votre billet en premier.', err: 'Ouvrir le billet avant de « deviner ».' },
      { do: 'Annoncer le contenu du billet CONNU.', key: 'Le propriétaire de ce billet confirme : le public vous croit.', err: 'Annoncer trop vite et trop précisément, sans hésitation dramatique.' },
      { do: 'Ouvrir le billet « pour vérifier » : le lire et le mémoriser en disant « Oui ».', key: 'Ce coup d’œil vous donne la prochaine information : c’est le coup d’avance.', err: 'Lire longtemps : le geste doit durer moins d’une seconde.' },
      { do: 'Prendre le billet suivant et annoncer ce que vous venez de lire.', key: 'Répéter le cycle : toujours une information d’avance.', err: 'Perdre le fil de qui a écrit quoi : notez mentalement le nom.' },
      { do: 'Finir sur VOTRE billet : l’ouvrir pour « vérifier » la dernière annonce.', key: 'Le dernier billet ouvert est le vôtre : il ne reste aucune trace.', err: 'Laisser votre billet dans le bol : quelqu’un pourrait le lire.' },
    ],
  },
  {
    id: 'chiffre9', lesson: 'm2l3', icon: '9️⃣', name: 'Le chiffre manquant', family: 'Principe mathématique', difficulty: 2,
    effect: 'Le spectateur entoure un chiffre d’un résultat secret. Il vous dit les autres, vous trouvez le chiffre entouré.',
    setup: ['Rien : une calculatrice, un papier et un stylo'],
    steps: [
      { do: '« Écrivez un grand nombre, par exemple de 4 ou 5 chiffres. »', key: 'Plus le nombre est long, plus l’effet paraît impossible.', err: 'Le faire à voix haute : vous ne devez rien savoir du nombre.' },
      { do: '« Additionnez ses chiffres, puis soustrayez ce total du nombre. »', key: 'Nombre − somme de ses chiffres = toujours un multiple de 9.', err: 'Laisser faire de tête : une erreur de calcul fausse tout.' },
      { do: '« Entourez un chiffre du résultat, sauf un zéro. »', key: 'Le zéro est interdit : 0 et 9 donnent la même somme et deviennent indiscernables.', err: 'Oublier d’interdire le zéro.' },
      { do: '« Dites-moi les autres chiffres, dans n’importe quel ordre. »', key: 'Additionnez-les mentalement pendant qu’il parle.', err: 'Lui demander la somme : cela révèle le principe.' },
      { do: 'Annoncer : le multiple de 9 suivant moins la somme entendue.', key: 'Somme 12 → 18 − 12 = 6. Somme multiple de 9 → le chiffre est 9.', err: 'Annoncer tout de suite : laissez un temps de « concentration ».' },
    ],
  },
  {
    id: 'stebbins', lesson: 'm11l1', icon: '♠️', name: 'La carte devinée (Si Stebbins)', family: 'Jeu arrangé', difficulty: 3,
    effect: 'Le jeu est coupé librement, un spectateur prend une carte : vous la nommez sans la voir.',
    setup: ['Un jeu monté en Si Stebbins : +3 à chaque carte, couleurs Trèfle, Cœur, Pique, Carreau'],
    steps: [
      { do: 'Faire couper le jeu autant de fois que le spectateur veut.', key: 'Des coupes simples ne cassent pas l’ordre cyclique.', err: 'Faire mélanger à l’américaine : l’ordre est détruit.' },
      { do: 'Étaler légèrement le jeu face en bas : « Prenez une carte. »', key: 'Retenir l’endroit exact où la carte est retirée.', err: 'Étaler les cartes face en haut : l’ordre +3 devient visible.' },
      { do: 'Couper le jeu à l’endroit du trou : la partie du haut passe dessous.', key: 'La carte qui était juste au-dessus de la carte prise se retrouve sous le jeu.', err: 'Refermer l’étalement sans couper : vous perdez la carte repère.' },
      { do: 'Jeter un coup d’œil à la carte du dessous en égalisant le jeu.', key: 'Le coup d’œil se fait pendant un geste justifié (taper le jeu sur la table).', err: 'Retourner le jeu pour regarder : le geste est visible.' },
      { do: 'Calculer : valeur + 3, couleur suivante. Révéler lentement.', key: '9♦ → D♣ ; V♥ → A♠. Révéler couleur, puis valeur, comme une lecture.', err: 'Annoncer instantanément la carte complète : cela ressemble à un calcul.' },
    ],
  },
];

export const methodById = Object.fromEntries(methods.map((m) => [m.id, m]));
export const methodByLesson = Object.fromEntries(methods.map((m) => [m.lesson, m]));
