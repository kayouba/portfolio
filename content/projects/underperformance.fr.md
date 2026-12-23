---
slug: underperformance
locale: fr
order: 2
category: data
title: "« Si tu ne marques pas, tu encaisses » : vrai ou faux ?"
chapo: "C'est l'une des phrases les plus répétées du football. Je l'ai testée sur 12 605 matchs des cinq grands championnats : on ne voit pas de punition pour l'équipe qui gâche ses occasions."
heroStats:
  - value: "14 et 14"
    label: "équipes sur 100 encaissent dans les 10 minutes, sans et avec des occasions gâchées"
  - value: "38 / 22"
    label: "sur 100 marquent / encaissent ensuite, après une heure de domination à 0-0"
  - value: "12 605"
    label: "matchs, 2017/18 à 2023/24"
image: ./images/underperformance-v2.fr.png
imageAlt: "Sur 100 équipes, 14 encaissent dans les 10 minutes qui suivent, qu'elles aient gâché l'équivalent d'un but ou rien du tout"
heroChart: "fb-same-risk"
heroChartTitle: "Occasions gâchées ou pas, qui encaisse dans les 10 minutes ?"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Matplotlib", "pytest", "Jupyter", "Understat", "StatsBomb"]
links:
  github: "https://github.com/kayouba/football-underperformance"
  article: "https://tewkid.substack.com/p/jai-cherche-la-punition-sur-12-605"
briefTitle: "En 30 secondes"
brief:
  - label: "La question"
    text: "Une équipe qui crée des occasions sans marquer devient-elle plus vulnérable ?"
  - label: "La réponse"
    text: "On n'en voit pas la trace. Le risque d'encaisser est presque le même, qu'elle ait gâché l'équivalent d'un but ou rien du tout."
  - label: "Au pire"
    text: "Au plus haut de la marge d'erreur, une à deux équipes de plus sur 100 encaissent dans les 10 minutes."
  - label: "Pourquoi on y croit"
    text: "Parce que la punition arrive, et qu'elle marque les esprits : pendant une nette domination, 37 buts sur 100 sont pour l'autre équipe."
storyTitle: "Le match qui fait croire à l'adage"
practice:
  title: "Sur le banc"
  points:
    - title: "0-0 à l'heure de jeu, et vous dominez : pas de panique"
      text: "L'équipe qui a nettement plus créé marque le but suivant bien plus souvent qu'elle ne l'encaisse. C'est ce qu'on attend d'équipes de cette force, ni plus ni moins."
    - title: "« Finissez vos actions » tient la route"
      text: "Perdre le ballon sans tirer expose environ deux fois plus, dans les 30 secondes, qu'un tir sans but. Explication probable : un tir arrête souvent le jeu, et l'équipe a le temps de se replacer. Cela reste rare : 3 fois sur 1 000."
    - title: "Ce que l'étude ne dit pas"
      text: "S'il faut attaquer plus, ni combien de joueurs garder derrière. Le placement des joueurs n'est pas dans mes données."
methodTitle: "Dans le moteur"
methodSteps:
  - title: "Mesurer les occasions"
    text: "Les xG donnent à chaque tir sa chance d'être marqué : 0,5 xG, c'est une occasion qu'on marque une fois sur deux. J'additionne ceux créés sans marquer depuis le dernier but."
  - title: "Écrire les règles d'abord"
    text: "Hypothèses, modèle, seuils et règle de verdict sont fixés dans un protocole avant d'estimer le moindre effet."
  - title: "Séparer les saisons"
    text: "2014/15 à 2016/17 pour choisir la méthode, 2017/18 à 2023/24 pour le verdict."
  - title: "Comparer ce qui est comparable"
    text: "Même score, même minute, même force d'équipe, même domination dans le match : une régression de Poisson sur 2,3 millions de lignes."
  - title: "Ne pas gonfler la certitude"
    text: "Les minutes d'un même match se ressemblent. L'incertitude est donc calculée par match, pas par minute."
  - title: "Tester la machine"
    text: "Sur 300 mondes simulés sans aucun effet, la méthode n'a jamais annoncé que l'adage était vrai, ni l'inverse."
resultsTitle: "Les résultats en détail"
charts:
  - id: "fb-opening"
    section: "story"
    title: "Allemagne-Corée du Sud 2018 : dominer, rater, encaisser"
    caption: "Occasions créées au fil du match (xG cumulés). Avant le premier but, l'Allemagne avait tiré 23 fois, pour 2,2 buts attendus, contre 0,4 pour la Corée. Ce match illustre l'adage, il ne le prouve pas."
  - id: "fb-hour"
    section: "practice"
    title: "Dominer une heure sans marquer finit plus souvent bien que mal"
    caption: "Sur 100 équipes à 0-0 à l'heure de jeu qui ont créé nettement plus que l'adversaire (au moins 0,5 xG d'écart, 790 matchs). Rien d'anormal : des équipes de même force auraient fait 37, 22 et 41."
  - id: "fb-matches"
    section: "practice"
    title: "Trois dominations à 0-0, trois fins différentes"
    caption: "Occasions créées au fil du match (xG cumulés, hors penalty), en vert pour l'équipe qui domine. Les matchs sont choisis par une règle : le plus gros écart à 0-0 après 60 minutes, pour chaque fin possible. Vérone a aussi raté un penalty (3e), non compté ici."
  - id: "fb-beliefs"
    section: "practice"
    title: "Six phrases du foot, face aux données"
    caption: "Analyses exploratoires, faites après le test principal. Understat pour quatre phrases ; StatsBomb (2015/16) pour « finir ses actions » et les contres. « Pas visible » ne veut pas dire « impossible »."
  - id: "fb-unseen"
    title: "Près de deux attaques dangereuses sur trois échappent aux xG"
    caption: "Les xG ne comptent que les tirs. Sur 100 attaques qui entrent dans la surface ou tentent d'y faire une passe (1 517 matchs, 2015/16), 64 finissent sans tirer. En les ajoutant au calcul, l'adage ne revient pas : risque multiplié par 0,94 (0,80 à 1,11) pour 10 attaques sans tir de plus. Une seule saison, donc à prendre avec prudence."
  - id: "fb-leagues"
    title: "L'adage ne ressort dans aucun des cinq championnats"
    caption: "Pour 1 xG gâché de plus, le risque d'encaisser est multiplié par 0,96 (intervalle à 95 % : 0,91 à 1,02). Avec un autre modèle de xG, le résultat est presque le même. Pour les tournois, 314 matchs ne suffisent pas."
limits:
  - "La catégorie officielle est « non concluant ». Ma règle demandait d'écarter un effet de 10 % dans les deux sens. Le test principal écarte une hausse de 10 %, mais pas tout à fait une baisse : l'intervalle descend à 0,906, il fallait 0,909."
  - "Un petit effet retardé reste possible. Par tranches de 10 minutes, je trouve 1,04 (0,98 à 1,10). C'est le découpage le plus favorable à l'adage : en moyenne sur toutes les minutes, c'est 1,02 (0,96 à 1,08)."
  - "Un test secondaire va dans l'autre sens : on encaisse un peu plus après une grosse occasion ratée que marquée (12,5 % contre 11,0 %). L'écart disparaît presque quand on tient compte du temps perdu après un but : 1,02 (0,95 à 1,09). Cette correction est approximative et décidée après coup."
  - "C'est une moyenne. Elle ne dit pas qu'aucune équipe, dans aucun match, ne craque après une série d'occasions manquées."
  - "Les expulsions sont absentes d'Understat, et l'étude n'a pas eu de relecture extérieure."
reproduce:
  commands: |
    git clone https://github.com/kayouba/football-underperformance.git
    cd football-underperformance
    python3.12 -m venv .venv-v2
    source .venv-v2/bin/activate
    pip install -r requirements.txt
    python -m pytest tests
    jupyter nbconvert --to notebook --execute --inplace notebooks/*.ipynb
  note: "Les données se téléchargent au premier passage : environ 10 Mo pour Understat, et près de 7 Go lus en flux pour les contrôles StatsBomb. Les simulations sont déjà enregistrées."
---

27 juin 2018. L'Allemagne, championne du monde en titre, joue sa qualification contre la Corée du Sud. Elle tire, elle domine, elle ne marque pas. Puis elle encaisse à la 90e+3, et encore à la 90e+6. Éliminée.

« Si tu ne marques pas, tu encaisses. » On l'entend sur le terrain, devant la télé, dans les vestiaires. À force, on finit par y croire sans se poser de question. Moi le premier.

Mais est-ce la règle, ou juste un match dont on se souvient ? Pour le savoir, il faut aussi compter tous les matchs où il ne s'est rien passé. **Je l'ai fait sur 12 605 matchs, et la punition ne se voit pas.**

Je n'ai pas trouvé d'étude qui teste directement cette phrase avec une marge d'erreur. Les plus proches vont dans le même sens. En Serie A, [L'Ultimo Uomo](https://ultimouomo.com/possesso-palla-luoghi-comuni-statistiche) observe qu'on encaisse plutôt moins que d'habitude juste après une grosse occasion ratée. Et [deux économistes](https://ideas.repec.org/a/eee/jeborg/v149y2018icp137-168.html) n'ont trouvé aucun signe qu'un but juste avant la mi-temps change la suite du match.

J'avais déjà publié une première réponse ici : « mythe ». En relisant mon travail, j'y ai trouvé plusieurs erreurs : buts contre son camp ignorés, saisons centrées sur un seul club, incertitude sous-estimée. J'ai donc tout refait de zéro. « Mythe » allait trop loin ; « pas de punition visible », c'est ce que je peux défendre.
