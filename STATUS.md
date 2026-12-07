# BEPC Autonome CI — état du 14 novembre 2026

## Situation

Application locale Windows pour le BEPC de Côte d’Ivoire, option espagnol. Branche `integration-ia-locale`, commit local `f176b78` après `48c1197`. Application 0.3.1, édition USB `usb-2-skillnova`, build `IZN3bOQ9fPcuFuM-UVJq1`. Aucun push effectué dans le travail accessible.

Le paquet USB, son guide autonome et l’installation pour le compte Windows sont prêts. Dix annales BEPC et leurs corrections sont conservées. Nouvelle bibliothèque privée : 227 recueils Skill Nova gratuits, dont 33 de troisième, et huit archives de bac séparées. Les corrigés Skill Nova payants ne sont pas inclus. Qwen reste facultatif et ses poids ne sont pas inclus. Les résultats restent dans le navigateur et s’exportent séparément.

## Contrôles du 14 novembre

- Téléchargement de 235 PDF gratuits explicites (115 159 547 octets), SHA et lecture structurelle contrôlés ; 7 055 pages, échantillon visuel Thalès lisible.
- Check/TypeScript/build et 35 E2E réussis ; copie ZIP vérifiée : 2 110 empreintes, 170 routes, dix annales + 235 ressources locales. Installation réelle de contrôle et accès aux 235 PDF réussis ; clavier et trois formats inspectés.
- ZIP final 182 430 531 octets : SHA-256 `fc6db91d4caf889ebf739a685e258c5437d86a731264d9d027efc523de20ea8b`. Rapport : [livraison 0.3.1](docs/livraison-0.3.1-skillnova.md).
- Copies gratuites réservées à cette utilisation familiale, manifestes/PDF ignorés par Git ; ni QCM web non exportables, ni contenu premium, ni indexation des PDF dans Qwen.

## Mémoire du 13 novembre (historique)

- Lors de la capitalisation du 13 novembre : AGENTS, historique Git, code, rapports et métadonnées relus ; SHA-256 de l’ancien ZIP recalculé et conforme à `a49c59000ac4ea6acb5cf24609de85937a9abd83bec3730e88a21d9f91baf779`.
- Sept notes copiées à l’identique dans `Documents\MonCoffre\AwemA-Dev\Projets\BEPC Autonome`, liens de navigation contrôlés ; lien ajouté une seule fois à l’index racine du coffre et à l’index AwemA-Dev, sans modifier leurs blocs historiques.
- Résultats historiques documentés : tests pédagogiques et build 0.3, 31 E2E, puis contrôles ciblés de l’édition USB ; 1 871 empreintes, 169 routes, dix PDF exacts et installation dans un dossier avec accents.
- Aucun test fonctionnel, serveur, build, installation de produit, commit ou push exécuté pendant la tâche de mémoire du 13 novembre. Cette limite ne concerne pas les contrôles du 14 novembre listés ci-dessus.
- PC de l’élève, clé physique, lecteur d’écran et Windows ARM/32 bits non validés. Œuvre intégrale de français de sa classe encore inconnue.

## Décisions conservées

Correction et déverrouillage par règles ; pas de validation sur le seul avis du LLM ; protection des doubles clics et conseils périmés ; conservation des sauvegardes et anciennes copies ; adresse installée fixe `127.0.0.1:3000` ; aucune suppression destructive ou publication implicite ; PDF privés exclus de Git.

## Prochaine action unique

**Effectuer la recette de remise de la 0.3.1 sur le PC de l’élève, clé retirée et Internet coupé : après redémarrage, ouvrir une leçon, un sujet/corrigé BEPC et un PDF Skill Nova, puis exporter et retrouver une sauvegarde. Consigner le résultat réel.**

## Pour reprendre sans le chat

- [Transmission et modes d’emploi](docs/transmission/2026-11-13-bepc-autonome/README.md)
- [Dossier de mémoire local](docs/transmission/README.md)
- [Rapport historique de livraison USB](docs/livraison-usb-guidee.md)

Les nouveaux documents de transmission et STATUS restent non committés dans cette tâche de documentation.
