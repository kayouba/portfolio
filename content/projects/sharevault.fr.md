---
slug: sharevault
locale: fr
order: 1
category: software
title: "Comment partager un document sans en perdre le contrôle ?"
chapo: "Un lien qui expire, se limite et se révoque, et un journal d'accès dont on peut prouver qu'il n'a pas été modifié. Une application full-stack en production, de la base de données à l'intégration continue."
heroStats:
  - value: "230"
    label: "tests automatisés"
  - value: "1 / 10"
    label: "téléchargements simultanés accordés"
  - value: "16"
    label: "décisions d'architecture documentées"
image: ./images/sharevault-links-journal.png
imageAlt: "Interface ShareVault : les liens de partage d'un contrat avec leur état (révoqué, actif) et le journal d'accès, dont l'intégrité est vérifiée par chaînage SHA-256"
stack: ["Java 21", "Spring Boot 3.5", "Spring Security", "PostgreSQL 16", "Flyway", "Angular 22", "Docker", "GitHub Actions", "Testcontainers", "Playwright"]
links:
  github: "https://github.com/kayouba/sharevault"
  demo: "https://sharevault-9ea5.onrender.com"
methodTitle: "Ce que le projet met en œuvre"
methodSteps:
  - title: "Concurrence"
    text: "Le compteur avance par un UPDATE conditionnel unique, jamais SELECT puis UPDATE. Sur un lien à une consultation, 10 téléchargements simultanés : un seul est accordé."
  - title: "Journal chaîné"
    text: "Chaque entrée contient le hash SHA-256 de la précédente, sous verrou consultatif PostgreSQL. Un trigger interdit UPDATE, DELETE et TRUNCATE ; un endpoint signale la première rupture."
  - title: "Réponse uniforme"
    text: "Lien inexistant, révoqué ou expiré : même 404, même corps. Un test compare les trois réponses octet par octet."
  - title: "Logique métier isolée"
    text: "AccessEvaluator ne dépend ni de Spring Web ni de JPA et reçoit une horloge injectée : l'expiration se teste à la seconde près."
  - title: "Qualité bloquante"
    text: "Checkstyle, seuil JaCoCo de 80 % sur la couche service, tests d'intégration Testcontainers sur un vrai PostgreSQL."
  - title: "Mise en production"
    text: "5 jobs GitHub Actions, images Docker multi-étapes non root, et un redéploiement Render qui n'a lieu que si tout est vert."
figuresTitle: "L'application"
figures:
  - image: ./images/sharevault-documents.png
    imageAlt: "Liste des documents d'un utilisateur, avec taille, date de dépôt et accès aux liens"
    caption: "L'espace du propriétaire : dépôt de PDF, d'images, de texte ou de Word (10 Mo maximum), et accès aux liens de chaque document."
  - image: ./images/sharevault-public-page.png
    imageAlt: "Page publique d'un lien protégé : le visiteur doit saisir le mot de passe avant de télécharger"
    caption: "Côté destinataire, sans compte : pour un lien protégé, le nom du fichier n'est pas révélé avant la saisie du mot de passe. Chaque tentative est journalisée pour le propriétaire."
brief:
  - label: "Question"
    text: "Comment partager un document par lien sans en perdre le contrôle (expiration, quota, mot de passe, révocation), et prouver qui y a accédé ?"
  - label: "Périmètre"
    text: "Un projet personnel complet : API Spring Boot, front Angular, PostgreSQL, intégration continue et mise en production sur Render et Neon."
  - label: "Approche"
    text: "Règles évaluées dans un ordre strict, consultation consommée par un UPDATE conditionnel atomique, journal d'accès chaîné par SHA-256."
  - label: "Résultat"
    text: "En production. 230 tests ; sur 10 téléchargements simultanés d'un lien à usage unique, un seul est accordé."
  - label: "Limite assumée"
    text: "Le chaînage prouve la cohérence interne du journal, pas son inviolabilité face à quelqu'un qui contrôlerait toute la base."
charts:
  - id: "sv-flow"
    section: "method"
    title: "Le parcours d'un téléchargement public"
    caption: "AccessEvaluator applique les règles dans l'ordre et le premier échec l'emporte. Il ne dépend ni de Spring Web ni de JPA et reçoit une horloge injectée : l'expiration se teste à la seconde près."
  - id: "sv-sql"
    section: "method"
    title: "Vérifier et consommer en une seule requête"
  - id: "sv-chain"
    section: "method"
    title: "Un journal qu'on ne peut pas réécrire en silence"
    caption: "Chaque entrée s'ajoute en fin de chaîne sous verrou consultatif PostgreSQL, et un trigger interdit UPDATE, DELETE et TRUNCATE sur la table. La chaîne est propre à chaque lien."
  - id: "sv-architecture"
    title: "L'architecture"
    caption: "L'architecture lancée par Docker Compose. En ligne, une variante tient dans l'offre gratuite de Render : Spring Boot sert aussi le front Angular, et les fichiers sont stockés dans PostgreSQL."
  - id: "sv-tests"
    title: "Les tests, couche par couche"
    caption: "Checkstyle et un seuil JaCoCo de 80 % sur la couche service sont bloquants. Chaque push passe par 5 jobs GitHub Actions, et Render ne redéploie que si tout est vert."
resultsTitle: "Ce qui tourne en production"
limits:
  - "Le chaînage prouve la cohérence interne du journal, pas son inviolabilité face à quelqu'un qui contrôlerait entièrement la base."
  - "Le seuil de couverture de 80 % s'applique au package service, là où vit la logique métier, pas au projet entier."
  - "Choix assumés pour une première version : un monolithe plutôt que des microservices, et des fichiers stockés sur disque plutôt qu'en stockage objet."
reproduce:
  commands: |
    git clone https://github.com/kayouba/sharevault.git
    cd sharevault
    cp .env.example .env   # remplacer chaque valeur par un secret aléatoire
    docker compose up --build
  note: "Prérequis : Docker avec Docker Compose. L'application répond sur http://localhost:8080, et la stack refuse de démarrer si un secret manque."
---

Chez Sopra Steria, mon travail se faisait sur une application client confidentielle : rien que je puisse montrer. Il me fallait un projet full-stack à moi, visible de bout en bout, du schéma de base de données jusqu'à la mise en production. ShareVault est ce projet.

Sur le papier, c'est simple : déposer un document et le partager par un lien. La vraie difficulté est ailleurs. Que se passe-t-il quand ce lien doit expirer à une date précise, ne servir que deux fois, demander un mot de passe, pouvoir être révoqué sur-le-champ, et que deux personnes cliquent au même instant ? Le cœur du projet n'est pas l'upload. C'est de décider, au moment de la requête, si l'accès est autorisé, et de prouver que le journal d'accès n'a pas été modifié.

Chaque tentative d'accès, accordée ou refusée, est inscrite dans un journal chaîné : chaque entrée contient le hash de la précédente, un trigger PostgreSQL interdit toute modification, et le propriétaire vérifie l'intégrité de la chaîne en un clic. Limite assumée et documentée : ce chaînage prouve la cohérence interne du journal, pas son inviolabilité face à quelqu'un qui contrôlerait entièrement la base.

La sécurité se joue dans les détails. Un lien révoqué, expiré ou inexistant renvoie exactement la même réponse, au même octet près : quelqu'un qui teste des tokens au hasard ne peut pas savoir s'il est tombé sur un lien qui a existé. Les adresses IP ne sont jamais stockées en clair, le type de chaque fichier est vérifié par sa signature binaire, et une CSP stricte bloque tout script externe.

La démo en ligne est préremplie avec quatre comptes fictifs (une avocate, un responsable RH, une designer, un trésorier d'association), leurs documents et des liens dans tous les états possibles. Le scénario le plus parlant se joue dans deux fenêtres. La propriétaire crée un lien limité à deux consultations et protégé par mot de passe. Le destinataire se trompe de mot de passe, télécharge, puis épuise le quota. La propriétaire prolonge le lien, le révoque, puis annule la révocation. Le journal garde la trace de chaque tentative.

Le projet tourne en production réelle, à coût nul : Render pour l'application, Neon pour PostgreSQL, UptimeRobot pour la surveillance. Sur un dixième de CPU, Spring Boot mettait 5 min 30 à démarrer ; le JIT C1, le GC série et un cache de classes CDS ont ramené ce temps à 1 min 30. Chacun des 16 choix d'architecture est documenté avec ses alternatives et ses limites.
