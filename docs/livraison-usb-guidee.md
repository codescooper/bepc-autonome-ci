# Édition USB guidée — 13 novembre 2026

Application 0.3.0, build inchangé `zoxkJjt4MXppN0T--WO2s`, distribution `usb-1`, Windows Intel/AMD x64. Cette évolution porte sur le transport, l’installation et les consignes ; les cours et le moteur pédagogique de la 0.3 sont conservés.

## Ce qui est livré

- ZIP court `BEPC-USB.zip` contenant un unique dossier **BEPC Autonome**.
- **00 - COMMENCER ICI.html** autonome : étapes d’installation, parcours cours/annales/corrigés, sauvegarde, checklist sans Internet et dépannage. Sans JavaScript, ressources externes, police à télécharger ou lecteur Markdown requis. Version courte **AIDE RAPIDE.txt**.
- **Installer sur ce PC.cmd** copie uniquement les fichiers inventoriés dans le compte Windows et crée trois vrais raccourcis : démarrage, guide et arrêt. Aucun téléchargement ou besoin d’administration. Les états de serveur de la copie source ne sont pas transportés.
- Inventaire vérifié avant/après copie. Destination par build, révision et empreinte d’inventaire ; aucun écrasement d’une installation inconnue. Un raccourci appartenant à une autre copie reste intact, avec un suffixe pour le nouveau. L’échec des raccourcis est un succès partiel clairement indiqué, avec chemin et marche à suivre.
- Le lanceur refuse de réutiliser implicitement une autre copie active sur la même adresse, même si le build est identique. Il vérifie PID, exécutable, chemin et jeton ; sorties PowerShell en UTF-8 pour les dossiers avec accents.

## Vérifications réelles

- `BEPC_REQUIRE_OFFLINE=1 npm run test` : tests pédagogiques, progression, sauvegardes, garde-fous LLM et dix vrais PDF réussis. Pas de nouvelle installation de dépendances.
- `node tests/windows-install.mjs` réussi : copie sous noms accentués et avec espaces/& ; trois vrais fichiers LNK créés dans un Bureau de test ; réinstallation ; collisions préservées ; refus des fichiers corrompus et chemins hors paquet.
- ZIP final extrait : **1 871 empreintes**, **169 routes HTTP 200**, **10 PDF servis avec leurs SHA-256**, fichiers JavaScript locaux, double lancement, arrêt, second arrêt et redémarrage vérifiés. Les requêtes de contrôle sont exclusivement sur 127.0.0.1.
- `scripts/verify-usb-installation.mjs` : installation de la copie complète extraite vers un autre dossier **PC élève**, trois raccourcis vers ce dossier, refus du serveur d’une autre copie, démarrage et double lancement de l’installation avec accents, cours d’espagnol, guide, propositions et dix PDF vérifiés. Le serveur est laissé actif depuis cette copie installée. Aucun changement sur le vrai Bureau de l’utilisateur.
- Guide inspecté dans Chrome : bureau courant, 768 × 1000, 390 × 900 ; aucun débordement horizontal sur les deux petits formats. Ouverture d’une rubrique avec Entrée, focus visible et accès réel aux sept cours depuis le guide. Capture `guide-installation.jpg` dans la livraison.

Le test réel a détecté un problème de décodage des accents dans l’identification du processus, corrigé puis retesté sur une nouvelle archive. Une difficulté de lancement sous le très long alias du workspace a été résolue dans le vérificateur en utilisant son chemin réel D:. Les copies d’essai sont conservées. Ne remettre que l’archive finale ci-dessous.

## Archive finale

Fichier : `BEPC-Autonome-Windows-x64-2026-11-13T00-04-58-057Z/BEPC-USB.zip` dans le dossier de livraison **Installation-facile-USB**.

Taille : **68 716 642 octets**. Empreinte SHA-256 :

`a49c59000ac4ea6acb5cf24609de85937a9abd83bec3730e88a21d9f91baf779`

Prévoir environ 500 Mo libres pour extraction et installation. Les dix PDF restent des copies familiales privées ; aucune publication ou synchronisation Git des documents. Sources Windows : [extraction des ZIP, Microsoft](https://support.microsoft.com/fr-fr/windows/experience/storage-filemanagement/zip-and-unzip-files).

## Limites et remise

Le PC de l’élève et une clé physique n’ont pas été utilisés ici. Faire sur son PC la checklist du guide : retirer la clé, couper Internet, redémarrer, lancer, lire un cours, un sujet, le corrigé et exporter une sauvegarde. Le paquet ne contient pas toutes les annales historiques. Qwen reste facultatif, expérimental et ses poids ne sont pas inclus. Les progrès restent dans le navigateur et doivent être exportés séparément.

L’application n’ayant pas été modifiée, son build et ses 31 scénarios E2E de la livraison 0.3 sont réutilisés, sans prétendre les avoir tous réexécutés pour cette distribution. Les nouvelles vérifications concernent spécifiquement les scripts, les copies réelles et le guide. Aucun lecteur d’écran, Windows ARM/32 bits ou autre PC physique n’a été certifié.
