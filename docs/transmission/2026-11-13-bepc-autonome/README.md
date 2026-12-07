# BEPC Autonome — transmission du 13 novembre 2026

## Commencer selon son besoin

| Besoin | Lire |
|---|---|
| Comprendre ce qui a été demandé, livré et vérifié | [Synthèse et preuves](01-synthese-et-preuves.md) |
| Installer sur le PC de l’élève et travailler sans Internet | [Mode d’emploi sans IA](03-installer-et-utiliser.md) |
| Comprendre les composants et les données | [Architecture expliquée](02-architecture.md) |
| Reprendre le développement ou reconstruire un paquet | [Reprise technique](04-reprise-technique.md) |
| Comprendre les difficultés, choix et limites | [Incidents, décisions et suites](05-incidents-et-decisions.md) |

**État de référence relu :** dépôt `bepc-autonome-ci`, branche `integration-ia-locale`, commit `48c1197`. Application 0.3.0, édition Windows x64 `usb-1`. Les sources se trouvent sur ce poste dans `C:\Users\BEJ technologie\bepc-autonome-ci`.

**Une seule prochaine action :** réaliser la recette de remise sur le PC de l’élève, clé retirée et Internet coupé. Les étapes et critères de réussite sont dans le [mode d’emploi](03-installer-et-utiliser.md#6-recette-de-remise-sur-le-pc-de-lélève).

## Ce que signifie une preuve dans ces notes

- **Lu aujourd’hui** : constat tiré des fichiers, rapports ou de Git pendant cette capitalisation.
- **Vérifié aujourd’hui** : contrôle réellement exécuté pendant cette capitalisation. Il s’agit ici de documentation et d’intégrité, pas d’une nouvelle campagne fonctionnelle.
- **Historique rapporté** : résultat de l’exécution précédente, conservé dans le chat ou les rapports. Même si sa date est aussi le 13 novembre, il n’a pas été réexécuté pour ces notes.
- **Demandé sans exécution prouvée** : souhait ou autorisation qui ne vaut pas résultat.
- **Proposition / inconnu** : travail futur ou information manquante.

Cette tâche n’a ni modifié le produit, ni redémarré le serveur, ni reconstruit le ZIP, ni publié quoi que ce soit. Aucun secret ou fichier `.env` n’est nécessaire pour lire cette transmission.

## Où retrouver la livraison

Sur le poste de préparation, le dossier final est :

```text
C:\Users\BEJ technologie\Documents\Codex\2026-11-01\referenced-chatgpt-conversation-this-is-an\outputs\Livraison-BEPC-hors-ligne-0.3\Installation-facile-USB\BEPC-Autonome-Windows-x64-2026-11-13T00-04-58-057Z
```

Il contient `BEPC-USB.zip`, son empreinte `.sha256`, `COMMENCER-ICI.html`, une copie extraite et les rapports de contrôle. L’élève a besoin du ZIP complet ; elle n’a pas besoin du dépôt Git ni de toutes les copies d’essai du dossier de préparation.

Le dossier de livraison est une jonction vers D: sur ce poste. Cette particularité de stockage ne s’applique pas au PC destinataire. Si D: ou la jonction disparaît, le lien C: ne constitue pas une deuxième sauvegarde.

## Réutiliser la commande de mémoire

Dans un futur chat :

```text
$awema-memoire
```

Préciser le projet et la session si plusieurs travaux sont ouverts. Ajouter une nouvelle transmission datée, relire les preuves et mettre à jour STATUS avec une seule prochaine action. La procédure manuelle équivalente consiste à relire le code, consigner les décisions et résultats, contrôler les liens, puis copier uniquement ces notes dans le dossier BEPC du coffre Obsidian.
