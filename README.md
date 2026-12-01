# 🔮 Mentaliste — de débutant à expert

Application web (PWA, installable et utilisable hors ligne) pour apprendre le **mentalisme de A à Z**, en français, en s'appuyant sur les traditions et références françaises, anglaises, américaines, allemandes et espagnoles.

> Le mentalisme est un **art du spectacle**. Aucune technique enseignée ici ne relève du surnaturel, et l'application intègre une charte éthique.

## Une pédagogie de micro-leçons

- **Leçons de 5 minutes** découpées en petites cartes, avec des exercices intercalés : QCM, vrai/faux, associer les paires, remettre dans l'ordre, compléter la phrase, « Mythe ou réalité ? » (carte à glisser).
- **Cœurs** (5, un perdu par erreur, rechargés avec le temps ou par l'entraînement ; mode zen possible), **combos**, **sons**, **objectif quotidien**, **série de jours** avec gel de série, **succès** et une mascotte 🔮.
- **Chemin d'apprentissage** visuel : les leçons se débloquent une par une.
- **Entraînement intelligent** : répétition espacée (boîtes de Leitner) sur vos points faibles. Les erreurs d'une leçon reviennent à la fin de la session.
- **Sources** : chaque leçon cite ses références (54 études scientifiques et ouvrages de référence, page « Sources et méthode »). Les affirmations clés portent un **badge de preuve** : Prouvé, Discuté, Savoir de praticien ou Mythe.

## Nouveautés : maîtrise technique et neurosciences

- **Unité « Le cerveau du spectateur »** (6 leçons) : attention et cécité d'inattention, trous de la vision et cécité au changement, cerveau prédictif, mémoire reconstructive, illusion du libre choix, effet idéomoteur. Deux **expériences interactives** à vivre avant la leçon (croix rouge invisible, image qui change sous vos yeux). 20 nouvelles références (Kuhn, Rensink, Simons, Olson, Pailhès, Ekroll, Wegner…).
- **Atelier d'exécution** (nouvel onglet) : 10 routines complètes geste par geste (coupe croisée, équivoque, nombre 37, prédiction du livre 1089, coup d'avance à 4 billets, chiffre manquant, déchirage central, lecture musculaire, cuillère qui plie, Si Stebbins). Pour chaque geste : action, texte, **où est l'attention du public**, **point critique**, lien avec la neuroscience. Erreurs fréquentes, sorties, exercice d'entraînement.
- **Couronnes de maîtrise** sur le parcours (1 = terminée, 2 = 90 % et plus, 3 = sans faute, nœud doré) et **célébration plein écran** à chaque nouveau rang.
- **4 étoiles de maîtrise** par routine : étudiée, mémorisée (quiz généré à partir des étapes), répétée (répétition guidée avec chrono, mode « sans filet » et miroir caméra), jouée en vrai (journal de représentations).
- **Mécaniques de jeu** : 3 quêtes du jour et un coffre, Défi éclair de 60 secondes, combos qui rapportent de l'XP, profil de compétences en radar, simulateur d'équivoque, nouveaux succès.
- **Parcours recentré** : la scène, la voix et la rhétorique deviennent des bonus facultatifs ; le programme de 52 semaines intègre les routines de l'Atelier.

## Contenu

**Programme de formation de 52 semaines** : 5 phases, une pratique quotidienne guidée (20 à 35 min), un défi concret chaque semaine et 6 jalons de représentation, jusqu'à un spectacle de 30 minutes en semaine 52.

**Parcours en 5 niveaux, 21 unités, 50 leçons, plus de 200 exercices**

| Niveau | Thèmes |
|---|---|
| 1 · Débutant | Histoire (Robert-Houdin, Annemann, Corinda, Derren Brown…), familles d'effets, éthique, forçages, coup d'avance, principes mathématiques, présentation |
| 2 · Apprenti | Voix, présence et trac, influence (Cialdini), biais cognitifs (Forer, Loftus, cécité au choix), langage persuasif et limites de la PNL, langage corporel, micro-expressions (Ekman), mythes de la détection du mensonge, Système Majeur, palais de mémoire, PAO |
| 3 · Praticien | Lecture à froid (techniques d'Ian Rowland), lecture tiède/chaude, billets, double réalité, Q&A act, effet idéomoteur, lecture musculaire, prédictions, tests du livre, mentalisme impromptu et close-up |
| 4 · Avancé | Calendrier mental (Doomsday), carré magique 4×4, racines cubiques, Si Stebbins, jeu mémorisé, transmission de pensée à deux (Zancig, Piddington), psychokinèse, hypnose de spectacle et sécurité |
| 5 · Expert | Superposition des méthodes et sorties, structure d'un numéro, création d'effets, communauté, esprit critique (Randi, Projet Alpha, Majax), devenir professionnel, gérer les imprévus |

Chaque leçon contient : cours, points clés, exercice pratique et quiz (70 % pour valider). Les niveaux se débloquent progressivement (option « tout débloquer » dans Réglages).

**Labo : 13 outils d'entraînement interactifs**
Réflexe sorties (6 secondes pour trouver la bonne réplique quand un effet rate) · Lecture flash (coup d'œil) · Codes de seconde vue · Système Majeur · Palais de mémoire · Micro-expressions (mode flash) · Lecture à froid (identifier les techniques + générateur de lecture) · Calendrier mental · Carré magique · Racines cubiques · Si Stebbins · Carnet de forçages psychologiques (vos statistiques réelles, comparées au hasard) · Journal du mentaliste.

**Aussi** : XP, rangs, série de jours, révision express, glossaire multilingue (FR/EN/DE/ES), bibliothèque internationale par niveau, sauvegarde/import de la progression.

**Design** : interface sombre en verre dépoli, fond animé, anneaux de progression, transitions, confettis et retours haptiques, avec une barre de navigation flottante. Les animations sont réduites si l'appareil le demande.

## Lancer en local

Aucune dépendance, aucun build :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne (GitHub Pages)

Dans le dépôt GitHub : **Settings → Pages → Deploy from a branch → `main` / `(root)`**. L'application sera disponible à l'adresse `https://<utilisateur>.github.io/mentaliste/` et pourra être installée sur téléphone (« Ajouter à l'écran d'accueil »).

## Structure

```
index.html, css/style.css, sw.js, manifest.webmanifest, icons/
js/app.js          routeur et vues
js/store.js        progression (localStorage)
js/data/           programme, glossaire, bibliothèque
js/tools/          outils du Labo
```

Pour ajouter une leçon : ajoutez un objet dans `js/data/curriculum1.js` ou `curriculum2.js` (champs `content`, `keyPoints`, `exercise`, `quiz`).
