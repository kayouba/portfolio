---
slug: underperformance
locale: fr
order: 2
category: data
title: "« Si tu ne marques pas, tu encaisses » : vrai ou faux ?"
chapo: "C'est l'une des phrases les plus répétées du football. Je l'ai testée sur 12 605 matchs des cinq grands championnats : on ne voit pas qu'une équipe qui gâche ses occasions encaisse nettement plus."
heroStats:
  - value: "12 605"
    label: "matchs, 2017/18 à 2023/24"
  - value: "× 0,96"
    label: "risque d'encaisser par xG gâché (0,91 à 1,02)"
  - value: "38 / 22"
    label: "sur 100 marquent / encaissent ensuite, après une heure de domination à 0-0"
image: ./images/underperformance-v2.fr.png
imageAlt: "Sur 100 équipes, 14 encaissent dans les 10 minutes qui suivent, qu'elles aient gâché l'équivalent d'un but ou rien du tout"
heroChart: "fb-same-risk"
heroChartTitle: "Occasions gâchées ou pas, qui encaisse dans les 10 minutes ?"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Matplotlib", "pytest", "Jupyter", "Understat", "StatsBomb"]
links:
  github: "https://github.com/kayouba/football-underperformance"
brief:
  - label: "Question"
    text: "Une équipe qui crée des occasions sans marquer devient-elle plus vulnérable ?"
  - label: "Données"
    text: "Understat : tous les matchs disponibles de Premier League, Liga, Serie A, Bundesliga et Ligue 1. StatsBomb Open Data en contrôle, sans jamais mélanger les deux."
  - label: "Méthode"
    text: "Le risque d'encaisser, minute par minute, à score, minute, force des équipes et domination comparables. Règle de verdict écrite avant de voir les résultats."
  - label: "Résultat"
    text: "Pas de trace d'une punition. Pour 1 xG gâché de plus, le risque est multiplié par 0,96 (intervalle à 95 % : 0,91 à 1,02)."
  - label: "Verdict"
    text: "Non concluant selon la règle fixée d'avance : une hausse de 10 % est écartée par le test principal, mais un petit effet inverse reste possible."
methodTitle: "Comment éviter de se raconter une histoire"
methodSteps:
  - title: "Écrire les règles d'abord"
    text: "Hypothèses, modèle, seuils et règle de verdict sont fixés dans un protocole avant d'estimer le moindre effet."
  - title: "Séparer les saisons"
    text: "2014/15 à 2016/17 pour choisir la méthode, 2017/18 à 2023/24 pour le verdict, une seule fois."
  - title: "Comparer ce qui est comparable"
    text: "Même score, même minute, même force d'équipe, même domination dans le match : une régression de Poisson sur 2,3 millions de lignes."
  - title: "Ne pas gonfler la certitude"
    text: "Les minutes d'un même match se ressemblent. L'incertitude est donc calculée par match, pas par minute."
  - title: "Tester la machine"
    text: "Sur 300 mondes simulés sans aucun effet, la méthode n'a jamais annoncé que l'adage était vrai, ni l'inverse."
  - title: "Changer de source"
    text: "Mêmes 1 517 matchs, autre modèle de xG : 0,90 avec Understat, 0,91 avec StatsBomb."
resultsTitle: "Ce que disent les données"
charts:
  - id: "fb-hour"
    title: "Dominer une heure sans marquer finit plus souvent bien que mal"
    caption: "Sur 100 équipes à 0-0 à l'heure de jeu qui ont créé nettement plus que l'adversaire (0,5 xG d'écart ou plus, 790 matchs). Rien d'anormal : des équipes de même force auraient fait 37, 22 et 41."
  - id: "fb-matches"
    title: "Trois dominations à 0-0, trois fins différentes"
    caption: "Occasions créées au fil du match (xG cumulés, hors penalty), en vert pour l'équipe qui domine. Les matchs sont choisis par une règle, pas à la main : le plus gros écart à 0-0 après 60 minutes, pour chaque fin possible. Vérone a aussi raté un penalty (3e), non compté ici."
  - id: "fb-counter"
    title: "Le but contre le cours du jeu existe"
    caption: "Sur 100 buts marqués pendant qu'une équipe domine nettement (4 806 buts), 37 sont pour l'autre. C'est peut-être pour ça qu'on s'en souvient. Mais dominer n'expose pas plus : l'équipe qui subit marque 12 fois sur 100 en 10 minutes, contre 14 quand le match est équilibré."
  - id: "fb-leagues"
    title: "L'adage ne ressort dans aucun des cinq championnats"
    caption: "Avec un autre modèle de xG, le résultat est presque le même. Pour les tournois, 314 matchs ne suffisent pas : on ne peut pas savoir."
limits:
  - "Le verdict est fragile : il se joue à quelques millièmes. Avec une autre façon de compter, par fenêtres de 10 minutes, on trouve 1,04 (0,98 à 1,10) : une hausse proche de 10 % n'y est pas tout à fait exclue. C'est le découpage le plus favorable à l'adage : en moyenne sur toutes les minutes, on trouve 1,02 (0,96 à 1,08)."
  - "Un test secondaire va dans l'autre sens : on encaisse un peu plus après une grosse occasion ratée que marquée (12,5 % contre 11,0 %). L'écart disparaît presque quand on tient compte du temps perdu après un but : 1,02 (0,95 à 1,09). Cette correction est approximative et a été décidée après coup."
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
    jupyter notebook notebooks/   # exécuter les notebooks 01 à 07 dans l'ordre
  note: "Les données se téléchargent au premier passage : environ 10 Mo pour Understat, et plus de 6 Go lus en flux pour les contrôles StatsBomb. Les simulations sont déjà enregistrées."
---

« Si tu ne marques pas, tu encaisses. » On l'entend sur le terrain, devant la télé, dans les vestiaires, après chaque occasion manquée. À force, on finit par y croire sans se poser de question. Moi le premier.

J'avais déjà publié une réponse ici : « mythe ». Puis j'ai relu mon travail comme un lecteur qui cherche la faille, et j'en ai trouvé plusieurs. Les buts contre son camp étaient ignorés. Beaucoup de saisons ne contenaient que les matchs d'un seul club. Chaque minute comptait comme une observation indépendante, ce qui donne une fausse impression de certitude. **J'ai donc tout refait de zéro**, avec d'autres données et des règles écrites à l'avance.

L'idée est simple. À chaque minute, on additionne les occasions qu'une équipe a créées sans marquer depuis le dernier but, mesurées en xG : 1 xG, c'est l'équivalent d'un but attendu. Puis on regarde si elle encaisse à cette minute, en la comparant à des équipes dans la même situation.

**Résultat : pas de trace d'une punition.** Le risque d'encaisser reste presque le même, que l'équipe ait gâché l'équivalent d'un but ou rien du tout. Mais « mythe » allait trop loin. Mes données laissent la place à un petit effet, et la règle que je m'étais fixée dit « non concluant ». Je préfère l'écrire que l'arrondir.

Alors pourquoi y croit-on autant ? Sans doute parce que la punition existe, et qu'elle marque : quand une équipe domine nettement, plus d'un but sur trois est pour l'autre. On oublie plus facilement toutes les fois où il ne s'est rien passé.
