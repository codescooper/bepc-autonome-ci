# Installer BEPC Autonome sur Windows

## Première utilisation

1. Copie **BEPC-USB.zip** sur la clé. Sur le PC de l’élève, clique droit sur le ZIP → **Extraire tout** → **Extraire**. Ouvre le dossier obtenu puis **BEPC Autonome**. Ne lance pas depuis l’intérieur du ZIP.
2. Ouvre **00 - COMMENCER ICI.html** : c’est le guide par étapes, lisible dans un navigateur sans Internet. Une version courte est dans **AIDE RAPIDE.txt**.
3. Double-clique sur **Installer sur ce PC.cmd**. Attends **Installation terminée**. Le programme vérifie ses fichiers, les copie dans le compte Windows et crée les raccourcis **BEPC Autonome**, **Guide BEPC Autonome** et **Arreter BEPC Autonome** sur le Bureau. Prévois au moins 1 Go libres pour extraire et installer.
4. Double-clique sur **BEPC Autonome** sur le Bureau. L’accueil apparaît à **http://127.0.0.1:3000/**. Tu peux alors retirer la clé ; le programme est sur le PC. Le guide reste accessible par son raccourci.
5. Choisis **Espagnol LV2** pour les cours, ou **Annales et corrigés**, puis **Espagnol LV2** et une année. Pour 2025, le sujet est aux pages 1–2 du PDF et le corrigé commence page 3. Pour 2023/2024, ouvre la proposition commentée non officielle et déplie les questions.

Sans installation, **Lancer BEPC.cmd** permet aussi de travailler depuis un dossier extrait et accessible en écriture. Si ce dossier est sur la clé, laisse-la branchée jusqu’à l’arrêt. Copier le seul fichier Lancer sur le Bureau ne suffit pas.

L’installation se trouve dans `%LOCALAPPDATA%\BEPC Autonome\versions\…`. Elle ne demande pas les droits administrateur, ne télécharge rien et ne remplace pas les données du navigateur. Elle conserve les anciennes copies. Ne déplace pas ce dossier pendant que BEPC fonctionne. Si une erreur s’affiche, conserve le message pour la personne qui a préparé la clé.

Aucune installation de Node, de Git, de Python, aucun compte et aucun abonnement ne sont nécessaires. Le paquet contient le moteur Node et les fichiers de l’application. Cette édition USB cible les PC Windows Intel/AMD 64 bits (x64) ; les métadonnées `version.json` précisent l’architecture. Le serveur n’écoute que sur ton ordinateur ; il n’est pas partagé sur le réseau. Si des raccourcis de même nom existent déjà, utilise les noms indiqués à la fin de l’installation, qui peuvent porter « (2) ». Une copie complète avec échec des raccourcis affiche un succès partiel explicite ; le guide explique comment ouvrir le dossier installé et réessayer.

Garde **le même navigateur et le même profil**, à la même adresse `127.0.0.1:3000`. Les résultats sont enregistrés dans ce navigateur. Le mode privé et l’effacement des données du navigateur peuvent supprimer cette sauvegarde. Les données ne sont pas stockées dans le dossier du programme.

## Tous les jours

- Ouvre **BEPC Autonome** sur le Bureau avant de travailler. Lancer une seconde fois ouvre la version déjà active.
- Quand tu as terminé, utilise **Arreter BEPC Autonome** sur le Bureau (ou **Arreter BEPC.cmd** dans le dossier). Fermer le navigateur seul laisse le serveur local actif.
- Après un redémarrage du PC, relance le fichier Lancer.
- Chaque élève doit utiliser son propre profil de navigateur pour ne pas mélanger ses résultats.

## Sans Internet et aide de Qwen

Les fichiers de cours, exercices, corrections par règles et pages de l’application sont inclus dans ce paquet. Ils fonctionnent sans Internet lorsque le serveur local est lancé, y compris après un redémarrage. Les dix PDF de la sélection, leurs sept corrigés scannés et les trois propositions commentées (espagnol 2023/2024 et EDHC 2025) sont inclus. Les liens vers les sources et les dossiers historiques non installés nécessitent Internet. La bibliothèque n’est pas exhaustive. Avant le départ, retire la clé, coupe la connexion, redémarre le PC, relance BEPC et vérifie un cours, un PDF, son corrigé et une sauvegarde. La checklist est dans le guide HTML.

Qwen est facultatif. Son premier chargement nécessite Internet pour télécharger les poids du modèle dans **le navigateur utilisé**, et du matériel compatible WebGPU. Attends l’état **Qwen prêt**, puis ouvre **Discuter avec Qwen**. Ses réponses peuvent être lentes et contenir des erreurs ; vérifie-les avec les passages du cours affichés. Qwen ne décide pas des notes. Le cache du navigateur peut être évincé : les poids ne sont pas inclus dans le ZIP, et le programme reste utilisable par règles si Qwen est indisponible.

## Ressources complémentaires Skill Nova

Depuis l’accueil, **Ressources Skill Nova** ouvre une bibliothèque locale avec filtre classe/matière, recherche et liens vers les cours. L’édition 0.3.1 inclut 227 recueils d’exercices gratuits (dont 33 de troisième) et huit archives de baccalauréat, rangées séparément. Les corrigés détaillés Skill Nova sont généralement payants et ne sont pas inclus ; les liens « Voir le corrigé » dans les PDF peuvent demander Internet et un achat. Cette bibliothèque complète les cours ; elle ne remplace pas les corrigés de nos annales ni une validation par le professeur. Voir `documentation/skillnova-hors-ligne.md` dans le paquet.

## Sauvegarder les résultats

Chaque semaine, clique sur **Sauvegarder** dans l’application. Retrouve **bepc-sauvegarde-AAAA-MM-JJ.json** dans **Téléchargements** (ou dans l’emplacement choisi), puis copie-le sur ta clé, dans **Mes sauvegardes BEPC**. Le dossier du programme ne contient pas tes progrès. Pour changer de PC ou de navigateur, exporte avant le changement, puis utilise **Restaurer** et confirme après lecture du récapitulatif. La sauvegarde comprend aussi le brouillon et les tentatives du sujet original d’espagnol. Elle ne transporte pas les fichiers PDF, qui restent dans le dossier du programme, ni le modèle Qwen ; il faudra le charger dans le nouveau navigateur. Avant une restauration, exporte aussi l’état courant.

L’historique du pilote possède également un bouton **Exporter cet historique** dans `/pilote` pour relire les tentatives. Un export de lecture de cet historique ne remplace pas la sauvegarde générale restaurable.

## Dépannage

- **Port 3000 occupé** : ferme l’ancienne version avec son propre fichier Arreter, ou arrête le serveur de développement si tu l’utilisais. Le lanceur ne change pas automatiquement de port, afin de garder les résultats au même endroit.
- **Page inaccessible** : lance Lancer, vérifie l’adresse exacte, puis consulte `etat/erreurs.log` si le problème persiste. Le dossier doit être extrait et accessible en écriture.
- **Plus de résultats** : vérifie d’abord le navigateur, son profil et l’adresse. Restaure ton JSON si tu as changé d’environnement.
- **Protection Windows** : ne désactive pas tes protections pour lancer un fichier dont tu ne connais pas l’origine. Demande à la personne qui a préparé le paquet de vérifier sa provenance et son empreinte SHA-256.
- **Mise à jour** : exporte ta sauvegarde, arrête l’ancienne version, extrais la nouvelle dans un autre dossier et lance-la. Garde le même navigateur et la même adresse. Conserve l’ancienne copie et la sauvegarde jusqu’à vérification.

## Préparer un nouveau paquet (développeur)

Sur Windows, avec les dépendances du projet installées :

```powershell
npm run prepare:offline
npm run verify:offline
npm run check
npm run test:e2e
node tests/windows-install.mjs
node scripts/build-windows.mjs --usb --output 'C:\chemin\livraisons'
```

La configuration Next doit comporter `output: 'standalone'`. La création du paquet copie le runtime Node utilisé, les fichiers nécessaires du serveur, les fichiers publics et les scripts du navigateur. Elle ne copie pas le dépôt, ses secrets `.env`, l’historique du navigateur ou les tests. Elle télécharge uniquement la licence officielle de la version de Node ; pour un poste sans réseau, passe `--node-license 'C:\chemin\LICENSE'` avec une copie officielle. Chaque paquet a un dossier unique, un ZIP, un inventaire SHA-256 et une empreinte du ZIP. Le script refuse d’écraser une copie existante.

Teste le **dossier extrait du ZIP**, le démarrage, l’arrêt, une navigation dans plusieurs matières et la restauration d’une sauvegarde avant de le confier à une élève. Le paquet n’atteste pas à lui seul que tous les contenus pédagogiques sont complets ou validés par un enseignant.
