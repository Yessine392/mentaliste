// Unité « Le cerveau du spectateur » : les neurosciences qui expliquent POURQUOI un tour fonctionne.
// Chaque leçon relie un mécanisme cérébral à un geste précis. `demo` insère une expérience interactive.
export const partNeuro = [
  {
    id: 'm21',
    level: 1,
    title: 'Le cerveau du spectateur',
    icon: '🧠',
    summary: "Attention, regard, prédiction, mémoire et sentiment de libre choix : ce que la recherche sur la magie a mesuré, et comment s'en servir geste par geste.",
    lessons: [
      {
        id: 'n1',
        title: 'Le projecteur de l’attention',
        duration: 6,
        demo: 'inattention',
        content: `
<p>Votre cerveau ne « filme » pas le monde. Il traite en détail une toute petite zone, celle où se porte l'<strong>attention</strong>, et devine le reste. Pour un mentaliste, c'est la donnée la plus importante de toute la psychologie.</p>
<h3>La cécité d'inattention</h3>
<p>Dans l'expérience du gorille, des observateurs comptent les passes d'une équipe de basket. Un homme déguisé en gorille traverse la scène pendant plusieurs secondes : environ <strong>la moitié</strong> des observateurs ne le voient pas (Simons et Chabris, 1999). <span class="ev ev-s">Prouvé</span></p>
<p>Ce n'est pas un problème de vue : l'image du gorille arrive bien sur la rétine. Elle n'est simplement <strong>pas traitée</strong>, parce que la tâche (compter) occupe l'attention.</p>
<h3>Regarder n'est pas voir</h3>
<p>Gustav Kuhn a filmé les yeux de spectateurs devant un tour où une cigarette tombe des mains du magicien. Certains spectateurs regardaient presque <strong>directement</strong> la main et ne voyaient pas la chute ; d'autres la voyaient du coin de l'œil (Kuhn et Tatler, 2005). <span class="ev ev-s">Prouvé</span></p>
<p>Conclusion : il ne suffit pas d'éloigner les <strong>yeux</strong> du public. Il faut occuper son <strong>attention</strong> avec quelque chose de plus intéressant.</p>
<h3>Ce qui attire l'attention</h3>
<ul>
<li><strong>Le regard du mentaliste</strong> : le public regarde là où vous regardez (Kuhn, Tatler et Cole, 2009). <span class="ev ev-s">Prouvé</span></li>
<li><strong>Le mouvement qui démarre</strong> attire l'œil plus qu'un mouvement déjà en cours (Abrams et Christ, 2003). <span class="ev ev-s">Prouvé</span></li>
<li><strong>Un mouvement courbe</strong> est suivi plus longtemps qu'un mouvement en ligne droite (Otero-Millan et al., 2011). <span class="ev ev-s">Prouvé</span></li>
<li><strong>Une question</strong> posée au spectateur : il cherche la réponse, son attention se tourne vers l'intérieur. <span class="ev ev-p">Praticien</span></li>
</ul>
<h3>La règle d'exécution</h3>
<p>Le geste secret doit toujours tomber pendant qu'une <strong>tâche</strong> occupe le spectateur : lire un mot, compter, se souvenir, répondre à une question. Un geste secret « dans le vide », sans tâche, est un geste vu.</p>
<div class="callout">🎯 À chaque routine de l'Atelier, la colonne « Où regarde le spectateur » vous dit quelle tâche couvre le geste.</div>`,
        keyPoints: ["L'attention traite une petite zone ; le reste n'est pas « vu », même devant les yeux.", 'Regarder n’est pas voir : il faut occuper l’attention, pas seulement le regard.', 'Le public suit votre regard, le mouvement qui démarre et les trajectoires courbes.', 'Un geste secret tombe toujours pendant une tâche du spectateur.'],
        exercise: "Ce soir, pendant une conversation, posez une question qui oblige à se souvenir (« C'était quand, votre dernier voyage ? ») et observez où va le regard de la personne pendant qu'elle cherche.",
        quiz: [
          { q: 'Dans l’expérience du gorille, quelle proportion d’observateurs ne le voit pas ?', options: ['Environ 5 %', 'Environ la moitié', 'Presque tous', 'Aucun'], answer: 1, explain: 'Simons et Chabris (1999) : environ la moitié des observateurs occupés à compter ne remarquent rien.' },
          { q: 'Kuhn et Tatler (2005) ont montré que…', options: ['Il suffit que le public regarde ailleurs', 'On peut regarder la main et ne pas voir le geste', 'Les yeux voient tout', 'Le public voit tout au ralenti'], answer: 1, explain: "Ce qui compte, c'est l'attention, pas la direction du regard." },
          { q: 'Quel est le meilleur moment pour un geste secret ?', options: ['Quand tout le monde vous regarde en silence', 'Pendant une tâche du spectateur (lire, compter, se souvenir)', 'Au tout début, avant de parler', 'N’importe quand si on va vite'], answer: 1, explain: "Une tâche occupe l'attention : le geste n'est pas traité." },
        ],
      },
      {
        id: 'n2',
        title: 'Les trous de la vision',
        duration: 6,
        demo: 'flicker',
        content: `
<p>Vous avez l'impression de voir une scène continue et nette. C'est une <strong>reconstruction</strong>. Vos yeux sautent trois à quatre fois par seconde, et votre cerveau efface ce qui se passe pendant ces sauts.</p>
<h3>Les saccades et les clignements</h3>
<p>Pendant une saccade (un saut de l'œil), la vision est fortement atténuée : c'est la <strong>suppression saccadique</strong> (Matin, 1974). Pendant un clignement, le cerveau supprime aussi la sensation de noir (Volkmann, Riggs et Moore, 1980). <span class="ev ev-s">Prouvé</span></p>
<p>Mais attention au mythe du « geste fait pendant le clignement » : vous ne pouvez pas synchroniser un geste avec les yeux de vingt personnes. En spectacle, c'est l'<strong>attention</strong> qui couvre un geste, pas les clignements. <span class="ev ev-p">Praticien</span></p>
<h3>La cécité au changement</h3>
<p>Quand une image change pendant une brève coupure (un flash gris), on peut mettre <strong>de longues secondes</strong> à voir le changement, même s'il est énorme (Rensink, O'Regan et Clark, 1997). <span class="ev ev-s">Prouvé</span></p>
<p>Dans la vraie vie, c'est encore plus fort : quand un inconnu qui demande son chemin est remplacé par un autre pendant qu'une porte passe entre eux, environ la moitié des passants ne s'en rendent pas compte (Simons et Levin, 1998). <span class="ev ev-s">Prouvé</span></p>
<h3>Ce que ça change pour vos tours</h3>
<ul>
<li>Un changement se cache derrière une <strong>interruption</strong> : un mouvement plus grand, un rire, un objet qu'on pose, un changement de place.</li>
<li>Le public ne compare pas deux états : il garde un <strong>résumé</strong>. Si le résumé reste vrai (« il y a cinq billets dans le verre »), le changement passe.</li>
<li>Plus la scène est simple et propre, plus un détail qui change attire l'œil. Une table encombrée ou un geste naturel cachent mieux.</li>
</ul>
<div class="callout">🔬 Faites l'expérience juste après cette carte : vous allez vivre la cécité au changement.</div>`,
        keyPoints: ['La vision est reconstruite : saccades et clignements sont effacés.', 'Le geste pendant le clignement est un mythe pratique : c’est l’attention qui couvre.', 'Un changement passe derrière une interruption (cécité au changement).', 'Le public garde un résumé de la scène, pas une photo.'],
        exercise: "Changez un objet de place sur votre bureau pendant que quelqu'un se retourne pour prendre quelque chose. Demandez-lui ensuite ce qui a changé.",
        quiz: [
          { q: 'Qu’est-ce que la suppression saccadique ?', options: ['Une technique de magicien', 'L’atténuation de la vision pendant un saut de l’œil', 'Un trouble rare', 'Un type d’hypnose'], answer: 1, explain: 'Matin (1974) : pendant une saccade, le cerveau atténue fortement la vision.' },
          { q: 'Faire un geste secret « pendant le clignement » du public…', options: ['Est la base du métier', 'Est irréaliste : on ne peut pas synchroniser vingt paires d’yeux', 'Est prouvé en spectacle', 'Fonctionne toujours'], answer: 1, explain: "Le phénomène existe, mais en spectacle c'est l'attention qui couvre un geste." },
          { q: 'Dans l’étude de la porte (Simons et Levin, 1998)…', options: ['Tout le monde remarque le changement de personne', 'Environ la moitié des passants ne remarquent pas qu’on a changé d’interlocuteur', 'Personne ne remarque rien', 'Seuls les enfants remarquent'], answer: 1, explain: 'La cécité au changement existe aussi en face à face.' },
        ],
      },
      {
        id: 'n3',
        title: 'Le cerveau qui prédit',
        duration: 6,
        content: `
<p>Le cerveau ne se contente pas de recevoir : il <strong>prédit</strong> en permanence ce qui va arriver et ne vérifie que les écarts (Clark, 2013). <span class="ev ev-d">Discuté</span> Le modèle exact est débattu, mais ses effets sur la magie sont, eux, mesurés.</p>
<h3>La balle qui disparaît en l'air</h3>
<p>Un magicien lance une balle deux fois, puis fait semblant de la lancer une troisième fois. Une majorité de spectateurs disent avoir vu la balle <strong>monter puis disparaître</strong>. Leurs yeux, eux, ne suivent pas la balle imaginaire : c'est le cerveau qui « voit » la suite attendue, guidée par le regard du magicien vers le haut (Kuhn et Land, 2006). <span class="ev ev-s">Prouvé</span></p>
<h3>Remplir ce qui est caché</h3>
<p>Quand un objet est partiellement caché, le cerveau le complète automatiquement. Une pièce derrière les doigts « est » une pièce entière. Une main fermée « contient » ce qu'elle semble contenir. Ekroll et ses collègues montrent que beaucoup d'effets reposent sur ces <strong>complétions</strong> involontaires, que même le savoir ne supprime pas (Ekroll, Sayim et Wagemans, 2017). <span class="ev ev-s">Prouvé</span></p>
<h3>Comment l'utiliser, geste par geste</h3>
<ul>
<li><strong>La répétition crée l'attente</strong> : faites un geste deux ou trois fois honnêtement, la troisième fois peut être fausse. C'est la structure de la balle qui disparaît.</li>
<li><strong>Le geste faux doit être identique</strong> au vrai : même vitesse, même son, même regard. C'est votre regard qui « vend » la trajectoire.</li>
<li><strong>Le naturel est un contrat</strong> : un geste qui ressemble à un geste quotidien (poser, ranger, prendre un stylo) ne génère aucune prédiction à vérifier.</li>
</ul>
<div class="callout">⚠️ L'inverse est vrai : un geste inhabituel crée un écart de prédiction, et le cerveau du spectateur se met à vérifier. Tout ce qui est « bizarre » est regardé.</div>`,
        keyPoints: ['Le cerveau prédit la suite et ne vérifie que les écarts.', 'Balle qui disparaît : la répétition et le regard créent une perception fausse.', 'Le cerveau complète ce qui est caché, même quand on sait.', 'Un geste bizarre crée un écart et attire l’attention.'],
        exercise: "Entraînez la balle qui disparaît avec une boule de papier : deux lancers réels, un faux. Filmez-vous et vérifiez que le faux lancer est identique (vitesse, regard).",
        quiz: [
          { q: 'Dans l’illusion de la balle qui disparaît, que font les yeux des spectateurs ?', options: ['Ils suivent la balle imaginaire', 'Ils ne la suivent pas, c’est le cerveau qui « voit » la suite', 'Ils se ferment', 'Ils regardent le public'], answer: 1, explain: 'Kuhn et Land (2006) : la perception de la balle vient de la prédiction, pas des yeux.' },
          { q: 'Pour que le faux geste trompe, il doit être…', options: ['Plus rapide que le vrai', 'Identique au vrai, regard compris', 'Accompagné d’un bruit', 'Fait les yeux fermés'], answer: 1, explain: 'Tout écart avec le geste attendu déclenche une vérification.' },
          { q: 'Selon Ekroll et al. (2017), les complétions perceptives…', options: ['Disparaissent quand on connaît le truc', 'Restent même quand on sait', 'N’existent que chez l’enfant', 'Sont un mythe'], answer: 1, explain: "Elles sont automatiques : c'est pour ça que certains effets trompent même les magiciens." },
        ],
      },
      {
        id: 'n4',
        title: 'La mémoire qui réécrit le tour',
        duration: 6,
        content: `
<p>Le tour ne se joue pas seulement devant les yeux. Il se joue aussi <strong>après</strong>, quand le spectateur se souvient et raconte. Et la mémoire est une reconstruction (Loftus et Palmer, 1974). <span class="ev ev-s">Prouvé</span></p>
<h3>Le mélange des souvenirs</h3>
<p>Quelques minutes après un effet, le spectateur ne se rappelle plus de l'<strong>ordre</strong> exact des étapes, ni de qui a touché quoi. Il garde le sens général : « j'ai choisi librement, il ne pouvait pas savoir ». Kuhn classe ce levier parmi les détournements de mémoire (Kuhn et al., 2014). <span class="ev ev-s">Prouvé</span></p>
<h3>Le décalage dans le temps</h3>
<p>Plus le geste secret est <strong>éloigné</strong> de la révélation, moins le spectateur fait le lien. C'est le principe du forçage par coupe croisée : on laisse passer 20 secondes de conversation entre la coupe et la révélation, et le spectateur ne se souvient plus de quel paquet était où. <span class="ev ev-p">Praticien</span></p>
<h3>Votre résumé fait foi</h3>
<p>Juste avant la révélation, le mentaliste <strong>résume</strong> ce qui s'est passé : « Vous avez pensé à un mot, personne ne l'a vu, vous avez déchiré le papier vous-même. » Les petites inexactitudes de ce résumé sont rarement corrigées, et elles deviennent le souvenir. <span class="ev ev-p">Praticien</span> Ce mécanisme rejoint l'effet de désinformation de Loftus. <span class="ev ev-s">Prouvé</span></p>
<h3>Règles d'exécution</h3>
<ul>
<li>Séparez le geste secret et la révélation par au moins <strong>une phrase sans rapport</strong>.</li>
<li>Faites toujours un <strong>résumé des conditions</strong> avant la révélation, avec vos mots.</li>
<li>Ne répétez jamais un effet au même public : la deuxième fois, il sait où regarder et quoi mémoriser.</li>
</ul>
<div class="callout">⚖️ Le résumé reste honnête sur l'essentiel : on simplifie, on ne ment pas sur ce qui a été fait au spectateur.</div>`,
        keyPoints: ['La mémoire reconstruit : l’ordre et les détails se perdent vite.', 'Éloigner le geste secret de la révélation casse le lien.', 'Le résumé des conditions devient le souvenir du public.', 'Ne jamais refaire un effet devant le même public.'],
        exercise: "Présentez un effet, puis demandez le lendemain à la personne de le raconter. Notez dans le journal chaque détail qu'elle a déformé.",
        quiz: [
          { q: 'Pourquoi attendre 20 secondes entre la coupe et la révélation dans la coupe croisée ?', options: ['Pour la politesse', 'Pour que le spectateur oublie la position exacte des paquets', 'Pour mélanger les cartes', 'Pour que la carte change'], answer: 1, explain: 'Le décalage dans le temps est un détournement de mémoire.' },
          { q: 'Le résumé des conditions sert à…', options: ['Expliquer le truc', 'Fixer la version que le public retiendra', 'Remplir le silence', 'Gagner du temps'], answer: 1, explain: 'Ce que vous dites juste avant la révélation devient souvent le souvenir.' },
          { q: 'Qui a montré que la formulation d’une question change le souvenir ?', options: ['Ekman', 'Loftus et Palmer', 'Cialdini', 'Corinda'], answer: 1, explain: 'Loftus et Palmer (1974) : « percuté » ou « touché » change la vitesse dont on se souvient.' },
        ],
      },
      {
        id: 'n5',
        title: 'L’illusion du libre choix',
        duration: 7,
        content: `
<p>Le forçage est la colonne vertébrale du mentalisme. La recherche a mesuré quelque chose d'étonnant : on peut <strong>orienter</strong> un choix, et le spectateur se sent malgré tout <strong>parfaitement libre</strong>.</p>
<h3>Ce que disent les études</h3>
<ul>
<li>Avec le forçage « au défilé » (on fait défiler les cartes et l'une reste visible un peu plus longtemps), la <strong>quasi-totalité</strong> des participants choisissent la carte visée, et la plupart pensent avoir choisi librement (Olson et al., 2015). <span class="ev ev-s">Prouvé</span></li>
<li>Quand une carte est simplement plus visible ou présentée plus longtemps, elle est choisie bien plus souvent, sans que les gens s'en rendent compte (Shalom et al., 2013). <span class="ev ev-s">Prouvé</span></li>
<li>Des gestes et des mots glissés dans la conversation peuvent orienter le choix d'une carte bien au-delà du hasard, mais <strong>loin d'être à coup sûr</strong> (Pailhès et Kuhn, 2020). <span class="ev ev-s">Prouvé</span></li>
<li>Quand on échange en secret l'objet choisi, la plupart des gens ne le remarquent pas et justifient le choix qu'ils n'ont pas fait : c'est la <strong>cécité au choix</strong> (Johansson et al., 2005). <span class="ev ev-s">Prouvé</span></li>
</ul>
<h3>Physique ou psychologique ?</h3>
<p>Les forçages <strong>physiques</strong> (coupe croisée, équivoque, 1089) marchent à 100 % si l'exécution est propre. Les forçages <strong>psychologiques</strong> (le 37, le dessin de la maison) marchent souvent, jamais toujours. Règle d'or : un forçage psychologique doit toujours avoir une <strong>sortie</strong>. <span class="ev ev-p">Praticien</span></p>
<h3>Ce qui rend un choix « libre » aux yeux du public</h3>
<ul>
<li>Le spectateur <strong>agit lui-même</strong> (il coupe, il touche, il calcule).</li>
<li>Vous ne touchez <strong>pas</strong> l'objet au moment clé, ou vous le faites de façon anodine.</li>
<li>Le choix semble <strong>difficile</strong> à prévoir (beaucoup d'options) mais la procédure est courte.</li>
<li>Vous <strong>insistez</strong> sur la liberté : « Vous auriez pu changer d'avis. » (Pailhès et Kuhn, 2021 discutent comment ce sentiment se construit.)</li>
</ul>
<div class="callout">🧪 Testez vos forçages psychologiques dans le Carnet de forçages du Labo : vos vrais chiffres valent mieux que n'importe quel livre.</div>`,
        keyPoints: ['On peut orienter un choix tout en laissant un sentiment de liberté.', 'Forçage physique : 100 % si l’exécution est propre. Psychologique : souvent, jamais toujours.', 'La cécité au choix : on défend un choix qu’on n’a pas fait.', 'Le spectateur doit agir lui-même au moment clé.'],
        exercise: "Entraînez le simulateur d'équivoque du Labo jusqu'à répondre sans hésiter, puis présentez l'objet choisi d'avance à deux personnes.",
        quiz: [
          { q: 'Dans l’étude d’Olson et al. (2015), combien de participants prennent la carte visée ?', options: ['Environ 10 %', 'La moitié', 'La quasi-totalité', 'Aucun'], answer: 2, explain: 'Et la plupart pensent avoir choisi librement.' },
          { q: 'Un forçage psychologique doit toujours avoir…', options: ['Un complice', 'Une sortie', 'Un jeu truqué', 'Une musique'], answer: 1, explain: 'Il marche souvent, jamais toujours.' },
          { q: 'La cécité au choix (Johansson et al., 2005), c’est…', options: ['Ne pas voir les couleurs', 'Ne pas remarquer qu’on a reçu un autre objet que celui choisi', 'Choisir les yeux fermés', 'Refuser de choisir'], answer: 1, explain: 'Les participants justifient même le choix qu’ils n’ont pas fait.' },
        ],
      },
      {
        id: 'n6',
        title: 'Le corps qui parle tout seul',
        duration: 6,
        content: `
<p>La lecture musculaire, le pendule et la baguette de sourcier reposent sur le même mécanisme : l'<strong>effet idéomoteur</strong>. Penser à un mouvement suffit à déclencher des micro-mouvements involontaires (Carpenter, 1852). <span class="ev ev-s">Prouvé</span></p>
<h3>Faraday et les tables tournantes</h3>
<p>En 1853, Faraday place sous les mains des participants un dispositif qui révèle leurs poussées. Résultat : ce sont bien leurs mains qui font tourner la table, sans qu'ils en aient conscience (Faraday, 1853). <span class="ev ev-s">Prouvé</span></p>
<h3>L'illusion de la volonté</h3>
<p>Daniel Wegner montre que nous nous attribuons une action quand une pensée la <strong>précède</strong> de peu et qu'elle lui <strong>correspond</strong>. À l'inverse, un mouvement qu'on n'a pas l'impression d'avoir décidé paraît venir « d'ailleurs » (Wegner et Wheatley, 1999 ; Wegner, 2002). <span class="ev ev-s">Prouvé</span></p>
<h3>Le corps peut être trompé</h3>
<p>Dans l'illusion de la main en caoutchouc, voir une fausse main caressée en même temps que la sienne (cachée) suffit pour sentir la fausse main comme la sienne (Botvinick et Cohen, 1998). <span class="ev ev-s">Prouvé</span> Le sentiment du corps est, lui aussi, une construction du cerveau.</p>
<h3>Ce que vous en tirez en pratique</h3>
<ul>
<li><strong>Lecture musculaire</strong> : demandez au spectateur de penser à une <strong>direction</strong> (« à gauche, à gauche… »), pas seulement à l'objet. Une pensée de mouvement produit plus de signal.</li>
<li><strong>Pendule</strong> : une chaîne longue (20 à 30 cm), un poids léger, le coude non appuyé : le moindre micro-mouvement s'amplifie.</li>
<li><strong>Ne surjouez pas</strong> : le spectateur doit sentir que <em>lui</em> n'a rien fait. Moins vous parlez du mécanisme, plus l'effet est fort.</li>
</ul>`,
        keyPoints: ['Penser à un mouvement déclenche des micro-mouvements (Carpenter, 1852).', 'Faraday : ce sont les mains des participants qui font tourner la table.', 'On s’attribue une action quand une pensée la précède et lui correspond (Wegner).', 'Faire penser à une direction donne plus de signal qu’à un objet.'],
        exercise: "Fabriquez un pendule (bague + fil de 25 cm). Demandez à quelqu'un de penser fortement « oui = avant-arrière » et regardez le pendule partir tout seul.",
        quiz: [
          { q: 'Qui a nommé l’effet idéomoteur ?', options: ['Faraday', 'Carpenter', 'Mesmer', 'Freud'], answer: 1, explain: 'William Carpenter, 1852.' },
          { q: 'Pour la lecture musculaire, que doit penser le spectateur ?', options: ['À sa couleur préférée', 'À la direction à prendre', 'À rien', 'À vous'], answer: 1, explain: 'Une pensée de mouvement produit des micro-mouvements dans cette direction.' },
          { q: 'L’illusion de la main en caoutchouc montre que…', options: ['Le toucher ne ment jamais', 'Le sentiment du corps est construit par le cerveau', 'Seuls les enfants y sont sensibles', 'C’est de l’hypnose'], answer: 1, explain: 'Botvinick et Cohen (1998).' },
        ],
      },
    ],
  },
];

export const neuroExercises = {
  n1: [
    { t: 'tf', s: 'Si le spectateur regarde ailleurs, le geste secret est forcément invisible.', a: false, e: "Regarder n'est pas voir, mais l'inverse est vrai aussi : on peut détecter un geste du coin de l'œil si l'attention est libre." },
    { t: 'pairs', p: [['Votre regard', 'Le public regarde au même endroit'], ['Mouvement qui démarre', 'Capture l’œil'], ['Trajectoire courbe', 'Suivie plus longtemps'], ['Question au spectateur', 'Attention tournée vers l’intérieur']] },
    { t: 'myth', s: 'Plus on connaît la magie, moins on est sensible à la cécité d’inattention.', a: false, e: "L'expertise aide un peu dans certaines tâches, mais la cécité d'inattention touche tout le monde (Memmert, 2006 : elle varie surtout avec l'âge et la tâche)." },
  ],
  n2: [
    { t: 'fill', s: 'Un changement passe mieux derrière une ___.', o: ['interruption', 'lumière vive', 'explication'], a: 0 },
    { t: 'myth', s: 'Les mentalistes font leurs gestes secrets pendant les clignements des yeux du public.', a: false, e: 'Impossible à synchroniser avec plusieurs personnes : c’est l’attention qui couvre.' },
    { t: 'tf', s: 'Une table très propre et vide cache mieux un changement qu’une table naturelle.', a: false, e: 'Sur une table vide, le moindre détail qui change saute aux yeux.' },
  ],
  n3: [
    { t: 'order', q: 'Remettez la balle qui disparaît dans l’ordre', items: ['Premier lancer réel', 'Deuxième lancer réel', 'La balle reste cachée dans la main', 'Faux lancer, le regard suit vers le haut', 'Mains ouvertes, la balle a « disparu »'] },
    { t: 'tf', s: 'Un geste inhabituel attire l’attention parce qu’il crée un écart avec ce que le cerveau prédit.', a: true, e: 'Tout ce qui est bizarre est vérifié.' },
  ],
  n4: [
    { t: 'pairs', p: [['Décalage dans le temps', 'Casser le lien geste-révélation'], ['Résumé des conditions', 'Fixer le souvenir'], ['Ne pas répéter', 'Le public saurait où regarder'], ['Loftus', 'Mémoire reconstructive']] },
    { t: 'fill', s: 'Entre le geste secret et la révélation, placez au moins une phrase ___.', o: ['sans rapport', 'qui explique', 'qui insiste'], a: 0 },
  ],
  n5: [
    { t: 'pairs', p: [['Coupe croisée', 'Forçage physique (100 %)'], ['Le 37', 'Forçage psychologique'], ['Équivoque', 'Forçage physique (100 %)'], ['Dessin de la maison', 'Forçage psychologique']] },
    { t: 'myth', s: 'Un spectateur qui se sent libre a forcément choisi librement.', a: false, e: 'Olson et al. (2015) et Johansson et al. (2005) montrent le contraire.' },
  ],
  n6: [
    { t: 'tf', s: 'Avec un pendule, une chaîne courte et lourde amplifie mieux les micro-mouvements.', a: false, e: 'Chaîne longue (20 à 30 cm) et poids léger.' },
    { t: 'order', q: 'Remettez l’histoire de l’idéomoteur dans l’ordre', items: ['Carpenter nomme l’effet', 'Faraday et les tables tournantes', 'Wegner et l’illusion de la volonté'] },
  ],
};
