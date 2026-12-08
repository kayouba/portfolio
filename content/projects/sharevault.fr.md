---
slug: sharevault
locale: fr
order: 1
category: software
title: "Comment partager un document sans en perdre le contrôle ?"
chapo: "Un lien qui expire, se limite et se révoque — et un journal d'accès dont on peut prouver qu'il n'a pas été modifié. Une application full-stack mise en production, de la base de données au pipeline d'intégration continue."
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
extraStatsTitle: "Les tests, couche par couche"
extraStats:
  - value: "165"
    label: "tests backend"
  - value: "62"
    label: "tests Angular"
  - value: "3"
    label: "parcours Playwright de bout en bout"
figuresTitle: "L'application"
figures:
  - image: ./images/sharevault-architecture.png
    imageAlt: "Schéma d'architecture : navigateur, Nginx, Spring Boot, PostgreSQL"
    caption: "L'architecture lancée par Docker Compose. En ligne, une variante tient dans l'offre gratuite de Render : Spring Boot sert aussi le front Angular, et les fichiers sont stockés dans PostgreSQL."
  - image: ./images/sharevault-documents.png
    imageAlt: "Liste des documents d'un utilisateur, avec taille, date de dépôt et accès aux liens"
    caption: "L'espace du propriétaire : dépôt de PDF, d'images, de texte ou de Word (10 Mo maximum), et accès aux liens de chaque document."
  - image: ./images/sharevault-public-page.png
    imageAlt: "Page publique d'un lien protégé : le visiteur doit saisir le mot de passe avant de télécharger"
    caption: "Côté destinataire, sans compte : pour un lien protégé, le nom du fichier n'est pas révélé avant la saisie du mot de passe. Chaque tentative est journalisée pour le propriétaire."
---

Chez Sopra Steria, mon travail se faisait sur une application client confidentielle : rien que je puisse montrer. Il me fallait un projet full-stack à moi, visible de bout en bout, du schéma de base de données jusqu'à la mise en production. ShareVault est ce projet.

Le principe paraît simple : déposer un document et le partager par un lien. La vraie question est ailleurs. Que se passe-t-il quand ce lien doit expirer à une date précise, ne servir que deux fois, exiger un mot de passe, pouvoir être révoqué sur-le-champ — et que deux personnes cliquent au même instant ? Le cœur du projet n'est pas l'upload : c'est l'évaluation d'une autorisation à l'instant de la requête, et la preuve que le journal d'accès n'a pas été modifié.

Chaque tentative d'accès, accordée ou refusée, est inscrite dans un journal chaîné : chaque entrée contient le hash de la précédente, un trigger PostgreSQL interdit toute modification, et le propriétaire vérifie l'intégrité de la chaîne en un clic. Limite assumée et documentée : ce chaînage prouve la cohérence interne du journal, pas son inviolabilité face à quelqu'un qui contrôlerait entièrement la base.

La sécurité se joue dans les détails. Un lien révoqué, expiré ou inexistant renvoie exactement la même réponse, au même octet près : quelqu'un qui teste des tokens au hasard ne peut pas savoir s'il est tombé sur un lien qui a existé. Les adresses IP ne sont jamais stockées en clair, le type de chaque fichier est vérifié par sa signature binaire, et une CSP stricte bloque tout script externe.

Le projet tourne en production réelle, à coût nul : Render pour l'application, Neon pour PostgreSQL, UptimeRobot pour la surveillance. Sur un dixième de CPU, Spring Boot mettait 5 min 30 à démarrer ; le JIT C1, le GC série et un cache de classes CDS ont ramené ce temps à 1 min 30. Chacun des 16 choix d'architecture est documenté avec ses alternatives et ses limites.
