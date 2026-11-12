# Installer BEPC Autonome sur Windows

## Première utilisation

1. Copie le ZIP `BEPC-Autonome-Windows-…zip` sur le PC de l’élève, par clé USB si nécessaire.
2. Clique droit sur le ZIP → **Extraire tout**. Place le dossier dans Documents, à un emplacement où tu peux écrire. Ne lance pas directement depuis l’intérieur du ZIP.
3. Double-clique sur **Lancer BEPC.cmd**. Le programme ouvre ton navigateur à **http://127.0.0.1:3000/**. Si le navigateur ne s’ouvre pas, recopie cette adresse dans Chrome ou Edge.
4. Commence par Bien démarrer, les cours d’espagnol ou le sujet original guidé. Le pilote avec sources et indices est à **http://127.0.0.1:3000/pilote**.

Aucune installation de Node, de Git, de Python, aucun compte et aucun abonnement ne sont nécessaires. Le paquet contient le moteur Node et les fichiers de l’application. Il doit correspondre à l’architecture Windows indiquée dans son nom (x64 ou arm64). Le serveur n’écoute que sur ton ordinateur ; il n’est pas partagé sur le réseau.

Garde **le même navigateur et le même profil**, à la même adresse `127.0.0.1:3000`. Les résultats sont enregistrés dans ce navigateur. Le mode privé et l’effacement des données du navigateur peuvent supprimer cette sauvegarde. Les données ne sont pas stockées dans le dossier du programme.

## Tous les jours

- Lance **Lancer BEPC.cmd** avant de travailler. Lancer une seconde fois ouvre la version déjà active.
- Quand tu as terminé, utilise **Arreter BEPC.cmd**. Fermer le navigateur seul laisse le serveur local actif.
- Après un redémarrage du PC, relance le fichier Lancer.
- Chaque élève doit utiliser son propre profil de navigateur pour ne pas mélanger ses résultats.

## Sans Internet et aide de Qwen

Les fichiers de cours, exercices, corrections par règles et pages de l’application sont inclus dans ce paquet. Ils fonctionnent sans Internet lorsque le serveur local est lancé, y compris après un redémarrage. Les dix PDF de la sélection, leurs sept corrigés scannés et les deux propositions commentées d’espagnol2023/2024 sont inclus. Les liens vers les sources et les dossiers historiques non installés nécessitent Internet. Avant le départ, coupe la connexion, relance le programme et vérifie l’ouverture d’un PDF et de son corrigé.

Qwen est facultatif. Son premier chargement nécessite Internet pour télécharger les poids du modèle dans **le navigateur utilisé**, et du matériel compatible WebGPU. Attends l’état **Qwen prêt**, puis ouvre **Discuter avec Qwen**. Ses réponses peuvent être lentes et contenir des erreurs ; vérifie-les avec les passages du cours affichés. Qwen ne décide pas des notes. Le cache du navigateur peut être évincé : les poids ne sont pas inclus dans le ZIP, et le programme reste utilisable par règles si Qwen est indisponible.

## Sauvegarder les résultats

Utilise régulièrement **Sauvegarder** dans l’application. Garde le JSON exporté sur une clé USB ou dans un dossier distinct du programme. Pour changer de PC ou de navigateur, exporte avant le changement, puis utilise **Restaurer** dans le nouveau navigateur. La sauvegarde comprend aussi le brouillon et les tentatives du sujet original d’espagnol. Elle ne transporte pas les fichiersPDF, qui restent dans le dossier du programme, ni le modèle Qwen ; il faudra le charger dans le nouveau navigateur. Avant une restauration, exporte aussi l’état courant.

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
node scripts/build-windows.mjs --output 'C:\chemin\livraisons'
```

La configuration Next doit comporter `output: 'standalone'`. La création du paquet copie le runtime Node utilisé, les fichiers nécessaires du serveur, les fichiers publics et les scripts du navigateur. Elle ne copie pas le dépôt, ses secrets `.env`, l’historique du navigateur ou les tests. Elle télécharge uniquement la licence officielle de la version de Node ; pour un poste sans réseau, passe `--node-license 'C:\chemin\LICENSE'` avec une copie officielle. Chaque paquet a un dossier unique, un ZIP, un inventaire SHA-256 et une empreinte du ZIP. Le script refuse d’écraser une copie existante.

Teste le **dossier extrait du ZIP**, le démarrage, l’arrêt, une navigation dans plusieurs matières et la restauration d’une sauvegarde avant de le confier à une élève. Le paquet n’atteste pas à lui seul que tous les contenus pédagogiques sont complets ou validés par un enseignant.
