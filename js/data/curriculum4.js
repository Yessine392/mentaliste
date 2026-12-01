// Neurosciences de l'illusion : ce que la recherche sur le cerveau apprend au mentaliste
export const part4 = [
  {
    id: 'm21',
    level: 1,
    title: 'Neurosciences de l’illusion',
    icon: '🧬',
    summary: 'Attention, perception, mémoire et libre arbitre : pourquoi les méthodes marchent, d’après les laboratoires qui étudient la magie.',
    lessons: [
      {
        id: 'm21l1',
        title: 'Les angles morts de l’attention',
        duration: 9,
        content: `
<p>Votre cerveau ne filme pas le monde. Il reçoit bien plus d'informations qu'il ne peut en traiter, et l'<strong>attention</strong> sélectionne une infime partie de la scène. Tout le reste existe à peine pour la conscience. C'est la faille que le mentaliste exploite.</p>
<h3>La cécité d'inattention</h3>
<p>Dans l'expérience du gorille, des participants comptent les passes d'une équipe de basket. Un homme déguisé en gorille traverse la scène : environ <strong>la moitié</strong> ne le voit pas (Simons et Chabris, 1999). <span class="ev ev-s">Prouvé</span></p>
<h3>Regarder n'est pas voir</h3>
<p>Kuhn et Tatler (2005) ont filmé les yeux de spectateurs pendant qu'un magicien faisait disparaître une cigarette en la laissant tomber. Beaucoup de ceux qui ont raté le geste <strong>regardaient pourtant au bon endroit</strong>. Ce n'est pas le regard qui compte, c'est l'attention. <span class="ev ev-s">Prouvé</span></p>
<h3>La cécité au changement</h3>
<p>Un passant demande son chemin. Pendant qu'une porte passe entre eux, il est remplacé par une autre personne. Environ la moitié des gens ne remarquent pas qu'ils parlent à quelqu'un d'autre (Simons et Levin, 1998). <span class="ev ev-s">Prouvé</span></p>
<h3>Ce que ça change pour vos méthodes</h3>
<ul>
<li><strong>Donnez une tâche</strong> au cerveau du spectateur (compter, se souvenir, imaginer) : il a moins de ressources pour surveiller vos mains ou vos billets.</li>
<li><strong>Le moment détendu</strong> : juste après un temps fort (une révélation, un rire), l'attention retombe. C'est là que les professionnels placent le coup d'œil ou l'échange. <span class="ev ev-p">Praticien</span></li>
<li><strong>Un grand mouvement couvre un petit</strong> : le geste ample attire l'attention, le geste minuscule passe inaperçu. <span class="ev ev-p">Praticien</span></li>
</ul>
<div class="callout">🧠 Retenez : le spectateur ne voit pas ce qui est devant ses yeux, il voit ce qui occupe son attention. Votre travail consiste à décider de ce qui l'occupe.</div>`,
        keyPoints: ['L’attention ne sélectionne qu’une petite partie de la scène.', 'Regarder au bon endroit ne suffit pas pour voir (Kuhn et Tatler, 2005).', 'Les gestes secrets se placent quand l’attention retombe.'],
        exercise: "Regardez la vidéo du gorille (Simons et Chabris) avec deux proches sans les prévenir. Notez qui a vu le gorille. Puis, pendant le 1089, repérez le moment exact où l'attention du spectateur est la plus occupée.",
        quiz: [
          { q: 'Dans l’expérience du gorille, combien de participants ne le voient pas ?', options: ['Presque personne', 'Environ la moitié', 'Tout le monde', 'Seulement les enfants'], answer: 1, explain: 'Environ la moitié des participants ratent le gorille (Simons et Chabris, 1999).' },
          { q: 'Kuhn et Tatler (2005) montrent que…', options: ['Les spectateurs qui ratent le geste regardent souvent au bon endroit', 'Il suffit de fixer les mains pour tout voir', 'Les yeux suivent toujours la cigarette', 'Seuls les magiciens voient le geste'], answer: 0, explain: 'Regarder n’est pas voir : c’est l’attention qui manque, pas le regard.' },
          { q: 'Quand placer un geste secret ?', options: ['Au moment où tout le monde est le plus attentif', 'Juste après un temps fort, quand l’attention retombe', 'En annonçant « attention »', 'N’importe quand'], answer: 1, explain: 'Le moment détendu qui suit un climax est le plus sûr.' },
        ],
      },
      {
        id: 'm21l2',
        title: 'Le cerveau qui prédit',
        duration: 9,
        content: `
<p>Le cerveau ne se contente pas de recevoir des images : il <strong>prédit</strong> en permanence ce qui va arriver, et comble les trous avec ses attentes. Une grande partie de ce que vous « voyez » est une hypothèse (Clark, 2013). <span class="ev ev-s">Prouvé</span></p>
<h3>La balle qui disparaît</h3>
<p>Un magicien lance une balle en l'air deux fois. Au troisième lancer, il la garde en main, mais fait le même geste et suit des yeux une trajectoire imaginaire. Environ deux tiers des spectateurs <strong>voient la balle monter puis disparaître</strong> (Kuhn et Land, 2006). Leurs yeux, eux, ne suivent pas la balle : c'est la prédiction qui crée l'image. <span class="ev ev-s">Prouvé</span></p>
<h3>Le regard du magicien guide le public</h3>
<p>Dans la même étude, l'illusion était plus forte quand le magicien <strong>regardait</strong> la trajectoire imaginaire. Le public suit votre regard : c'est un indice social très puissant. <span class="ev ev-s">Prouvé</span></p>
<h3>Appliquer la prédiction</h3>
<ul>
<li><strong>Répétez pour créer l'attente</strong> : deux gestes identiques, puis le troisième, différent, est vu comme les deux premiers.</li>
<li><strong>Regardez là où vous voulez que le public regarde</strong>, jamais vos mains au moment du secret.</li>
<li><strong>Le geste naturel</strong> : un mouvement qui correspond à ce que le cerveau attend ne déclenche aucune alerte. Un geste inhabituel, même minuscule, attire l'attention.</li>
</ul>
<div class="callout">🎯 Pour le coup d'avance : ouvrir chaque billet « pour vérifier » est un geste répété et attendu. Le cerveau du public le classe comme normal, et c'est précisément là que vous lisez.</div>`,
        keyPoints: ['La perception est en grande partie une prédiction.', 'Deux gestes identiques créent l’attente du troisième.', 'Le public regarde là où vous regardez.'],
        exercise: "Apprenez le lancer de balle imaginaire : deux vrais lancers, le troisième feint, en suivant des yeux la trajectoire. Testez-le sur trois personnes et demandez ce qu'elles ont vu.",
        quiz: [
          { q: 'Dans l’illusion de la balle qui disparaît, que voient la plupart des spectateurs au 3e lancer ?', options: ['La balle rester dans la main', 'La balle monter puis disparaître', 'Rien du tout', 'Deux balles'], answer: 1, explain: 'Environ deux tiers voient une balle qui n’a jamais été lancée (Kuhn et Land, 2006).' },
          { q: 'Qu’est-ce qui renforce l’illusion ?', options: ['Le magicien regarde la trajectoire imaginaire', 'Le magicien ferme les yeux', 'Le magicien parle plus fort', 'La balle est plus grosse'], answer: 0, explain: 'Le regard du magicien est un indice social qui guide la prédiction du public.' },
          { q: 'Pourquoi répéter un geste avant le geste secret ?', options: ['Pour gagner du temps', 'Pour créer une attente que le cerveau projette sur le geste suivant', 'Pour fatiguer le public', 'Ça ne sert à rien'], answer: 1, explain: 'La prédiction comble le geste manquant.' },
        ],
      },
      {
        id: 'm21l3',
        title: 'La mémoire, votre complice',
        duration: 9,
        content: `
<p>Un tour se joue deux fois : pendant le spectacle, puis dans la mémoire du spectateur. Et la mémoire n'est pas un enregistrement : elle se <strong>reconstruit</strong> à chaque rappel.</p>
<h3>Les mots changent le souvenir</h3>
<p>Après avoir vu un accident filmé, les participants à qui l'on demande à quelle vitesse les voitures se sont « écrasées » l'une contre l'autre estiment une vitesse plus élevée que ceux à qui l'on dit « heurtées ». Une semaine plus tard, ils sont plus nombreux à se souvenir de verre brisé… qui n'existait pas (Loftus et Palmer, 1974). <span class="ev ev-s">Prouvé</span></p>
<h3>Le résumé qui réécrit le tour</h3>
<p>Les mentalistes concluent souvent par un <strong>résumé</strong> : « Vous avez coupé où vous vouliez, vous avez pris la carte vous-même, je n'ai jamais touché le jeu. » Chaque phrase est vraie ou presque, mais le résumé efface les détails qui trahiraient la méthode. Le lendemain, c'est cette version que le spectateur racontera. <span class="ev ev-p">Praticien</span></p>
<h3>Le détournement temporel</h3>
<p>Plus le temps passe entre la méthode et la révélation, plus la méthode s'efface du souvenir. C'est pourquoi on parle 15 à 30 secondes dans la coupe croisée, et pourquoi on lit un billet bien après qu'il a été écrit. <span class="ev ev-p">Praticien</span></p>
<h3>Appliquer</h3>
<ul>
<li><strong>Séparez</strong> la méthode et la révélation par un temps et une autre activité.</li>
<li><strong>Résumez</strong> le tour en mots simples qui mettent en avant la liberté du spectateur.</li>
<li><strong>Ne détaillez jamais</strong> la procédure exacte en conclusion : vous rappelleriez les moments où vous aviez le contrôle.</li>
</ul>
<div class="callout">⚖️ Le résumé reste honnête dans le cadre du spectacle : vous embellissez un tour, pas la réalité. En dehors de la scène, on ne manipule pas les souvenirs des gens.</div>`,
        keyPoints: ['La mémoire se reconstruit à chaque rappel.', 'Les mots choisis modifient le souvenir (Loftus et Palmer, 1974).', 'Séparer méthode et révélation, puis résumer avec des mots simples.'],
        exercise: "Écrivez le résumé final de la prédiction du livre en trois phrases qui insistent sur la liberté du spectateur. Après une présentation, demandez au spectateur de raconter le tour : notez ce qu'il a oublié.",
        quiz: [
          { q: 'Qu’ont montré Loftus et Palmer (1974) ?', options: ['La mémoire est un enregistrement fidèle', 'Les mots d’une question modifient le souvenir', 'On ne retient que les chiffres', 'L’hypnose améliore la mémoire'], answer: 1, explain: '« Écrasées » plutôt que « heurtées » fait augmenter la vitesse estimée et les faux souvenirs.' },
          { q: 'À quoi sert le résumé final d’un tour ?', options: ['À expliquer la méthode', 'À réécrire le souvenir en effaçant les détails qui trahissent la méthode', 'À faire durer le spectacle', 'À rien'], answer: 1, explain: 'C’est la version que le spectateur racontera le lendemain.' },
          { q: 'Pourquoi attendre entre la méthode et la révélation ?', options: ['Pour que la méthode s’efface du souvenir', 'Pour laisser sécher l’encre', 'Par politesse', 'Pour tester la patience du public'], answer: 0, explain: 'C’est le détournement temporel.' },
        ],
      },
      {
        id: 'm21l4',
        title: 'L’illusion du libre choix',
        duration: 10,
        content: `
<p>Nous sommes convaincus de savoir pourquoi nous choisissons. La recherche montre que cette conviction est souvent une <strong>histoire racontée après coup</strong>.</p>
<h3>La cécité au choix</h3>
<p>On montre deux photos de visages, la personne choisit la plus séduisante. L'expérimentateur, par un geste de magicien, lui tend en réalité l'autre photo et lui demande pourquoi elle l'a choisie. La plupart <strong>ne remarquent pas l'échange</strong> et justifient avec assurance un choix qu'elles n'ont jamais fait (Johansson et al., 2005). <span class="ev ev-s">Prouvé</span></p>
<h3>Le forçage mesuré en laboratoire</h3>
<p>Olson et ses collègues (2015) ont étudié un forçage de cartes classique : on feuillette le jeu devant le spectateur, une carte est montrée un peu plus longtemps. Presque tous les participants ont pris la carte visée, et la grande majorité était persuadée d'avoir choisi librement. <span class="ev ev-s">Prouvé</span></p>
<h3>Les choix « au hasard » ne le sont pas</h3>
<p>Quand on demande un chiffre au hasard, le 7 sort bien plus souvent que prévu (Kubovy et Psotka, 1976). Les gens évitent ce qui leur semble « trop évident » et choisissent ce qui « a l'air aléatoire ». <span class="ev ev-s">Prouvé</span></p>
<h3>Appliquer</h3>
<ul>
<li><strong>Insistez sur la liberté</strong> (« vous auriez pu changer d'avis ») : le spectateur la confirmera lui-même.</li>
<li><strong>Ne demandez jamais « pourquoi ce choix ? »</strong> pendant le tour : vous risquez de faire remarquer la contrainte.</li>
<li><strong>Prévoyez des sorties</strong> : un forçage psychologique reste une probabilité, jamais une certitude.</li>
</ul>
<div class="callout">🔬 Ces études ont été menées par des chercheurs qui sont souvent eux-mêmes magiciens. La magie est devenue un vrai laboratoire pour comprendre la conscience (Kuhn, Amlani et Rensink, 2008).</div>`,
        keyPoints: ['On justifie souvent après coup des choix qu’on n’a pas faits (cécité au choix).', 'Un forçage bien fait laisse un sentiment de liberté totale.', 'Les choix « au hasard » sont prévisibles, mais jamais à 100 %.'],
        exercise: "Faites l'équivoque des trois objets à deux personnes. Juste après, demandez-leur : « Aviez-vous l'impression de choisir librement ? » Notez leurs réponses dans le journal.",
        quiz: [
          { q: 'Dans l’expérience de cécité au choix, que font la plupart des participants ?', options: ['Ils remarquent tout de suite l’échange', 'Ils justifient un choix qu’ils n’ont pas fait', 'Ils refusent de répondre', 'Ils choisissent au hasard'], answer: 1, explain: 'Johansson et al. (2005) : la majorité ne détecte pas l’échange.' },
          { q: 'Après un forçage réussi, le spectateur…', options: ['Sait qu’il a été forcé', 'Se sent en général libre de son choix', 'Se sent manipulé', 'Ne se souvient de rien'], answer: 1, explain: 'Olson et al. (2015) : la grande majorité se croit libre.' },
          { q: 'Pendant le tour, faut-il demander « pourquoi ce choix ? »', options: ['Oui, toujours', 'Non, cela risque de faire remarquer la contrainte', 'Seulement au premier spectateur', 'Seulement si ça rate'], answer: 1, explain: 'On met en avant la liberté, on n’analyse pas le choix.' },
        ],
      },
    ],
  },
];
