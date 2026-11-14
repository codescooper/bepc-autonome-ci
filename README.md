# BEPC Autonome CI — Windows hors ligne 0.3.1

Préparation de3e en Côte d’Ivoire, priorité espagnolLV2. Les cours, les entraînements originaux, les PDF installés, les corrigés scannés et les propositions commentées sont utilisables sans Internet lorsque le serveur local est lancé.

## Pour l’élève

Sur le PC destinataire, extraire **BEPC-USB.zip**, ouvrir le dossier **BEPC Autonome**, puis **00 - COMMENCER ICI.html**. Double-cliquer sur **Installer sur ce PC.cmd**, attendre la fin de la copie, puis ouvrir le raccourci **BEPC Autonome** sur le Bureau. La clé peut ensuite être retirée. Le guide et l’arrêt ont aussi leurs raccourcis. Aucun Node, npm, compte ni abonnement à installer sur ce PC. Garder le même navigateur/profil à `http://127.0.0.1:3000`. Une fiche courte et une checklist sans Internet sont incluses.

- `/programme/espagnol` : sept cours développés, textes/dialogues originaux, grammaire, exercices et productions guidées.
- `/espagnol/entrainement` : sujet original avec lecture,20questions fermées, rédaction personnelle et corrigés liés aux leçons. Le brouillon et les tentatives sont sauvegardés ; la rédaction n’est pas validée automatiquement.
- `/annales` : dix PDF locaux inspectés (2023–2025), dont trois sujets d’espagnol. Sept contiennent un corrigé scanné. Les sujets sans barème peuvent proposer une correction éditoriale locale clairement distincte d’un corrigé officiel.
- `/ressources-skillnova/index.html` : bibliothèque privée complémentaire de 227 recueils d’exercices gratuits, dont 33 de troisième reliés aux notions locales, et huit archives de bac classées à part. Les corrigés détaillés payants ne sont pas inclus. La page fonctionne aussi depuis le dossier, avec ses fichiers locaux.
- `/programme` : fiches du référentiel. Les huit matières ciblées sont développées ; les matières complémentaires restent plus synthétiques.
- `/pilote` : sources, indices progressifs et historique pour les trois unités du pilote.
- **Sauvegarder/Restaurer** : progression, révisions, historique du pilote, scores des mini-tests, brouillon et historique du sujet espagnol. Conserver le JSON séparément sur cléUSB.

Le dossier du programme doit être copié en entier. Les PDF ne sont pas dans la sauvegarde des résultats : ils sont déjà dans l’installation. Les poids Qwen ne sont pas inclus et ne sont pas nécessaires pour travailler. Leurs éventuels téléchargements/caches dépendent du navigateur ; les réponses de ce modèle expérimental peuvent être fausses.

## Construire un paquet complet

```powershell
npm install
npm run prepare:offline
npm run verify:offline
npm run prepare:skillnova
npm run verify:skillnova
npm run check
npm run test:e2e -- --workers=1
node tests/windows-install.mjs
npm run package:windows -- --usb --with-skillnova
```

La préparation télécharge uniquement les PDF manquants du catalogue vérifié, avec validation SHA-256. La vérification ne fait aucune requête réseau. La construction du ZIP refuse un PDF manquant ou différent. Voir [installation](docs/installation-windows.md) et [annales hors ligne](docs/annales-hors-ligne.md).

Les PDF et leur manifeste local sont exclus de Git et réservés à cette copie personnelle familiale. Les droits restent à leurs auteurs ; aucune licence de redistribution publique n’est revendiquée. Le code source conserve le catalogue et des propositions pédagogiques originales. Ne pas publier la copie privée des PDF.

Depuis un clone sans documents privés, les tests unitaires de préparation restent exécutables ; ils indiquent explicitement si la vérification des vrais PDF n’a pas été exécutée. Pour une livraison, `BEPC_REQUIRE_OFFLINE=1` impose leur présence et le constructeur du paquet l’impose toujours. Les tests navigateur marqués intégrationPDF nécessitent la préparation ; le paquet livré est testé avec les vrais documents, sans accès externe.

## Fiabilité et limites

Correction par règles, accents/ñ espagnols préservés, QCM à ordre stable varié, garde contre doubles validations ; un modèle ne modifie jamais les notes ni les verrouillages. Une production libre et un point d’interprétation ambigu restent à comparer aux critères avec un professeur. Les mini-tests de maths gardent cinq questions et ne sont pas des examens complets.

Les cours originaux et exercices ont été relus et contrôlés, mais ne sont pas certifiés par des enseignants. Vérifier la progression donnée par l’établissement. Les dossiers historiques2013–2026 sont des liens externes distincts ; toutes les sessions du BEPC ne sont pas installées. La présence d’un scan ne prouve pas son authentification directe par la DECO. Les chapitres de santé sont des cours généraux, sans prescription ni auto-diagnostic.

Pas de push, déploiement ou publication automatique. Les anciens paquets et sauvegardes sont conservés. La distribution cible Windows de bureau, avec moteur Node embarqué et serveur limité à127.0.0.1. Le fonctionnement hors ligne repose sur ce serveur, et non sur un cachePWA incomplet.
