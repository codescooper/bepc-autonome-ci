# Reprise technique sur une autre machine

Les commandes ci-dessous sont des procédures à exécuter au moment d’une reprise. **Elles n’ont pas été exécutées pour cette capitalisation.** Certaines téléchargent, copient, construisent ou lancent des processus : lire les préconditions avant exécution.

## 1. Choisir le bon chemin de reprise

Pour utiliser le programme, suivre uniquement le [mode d’emploi élève](03-installer-et-utiliser.md). Le ZIP inclut Node ; aucun npm ou Git n’est nécessaire sur son PC.

Pour développer, il faut les sources, Git, Node/npm et les dépendances. L’instantané a été préparé avec Node **24.16.0**, Next **16.4.6**, React **19**, Transformers.js **4.3.2**. `package-lock.json` décrit les versions résolues. Le dépôt distant enregistré est :

```text
https://github.com/codescooper/bepc-autonome-ci.git
```

Les commits de livraison sont **locaux** et leur présence sur GitHub n’a pas été démontrée. Pour transporter cet état sans push, préparer un bundle Git. Un bundle est un fichier contenant des commits et références Git ; il n’inclut pas les fichiers ignorés ni les modifications non committées.

Exemple à adapter sur le PC source, après avoir choisi un dossier de passation neuf :

```powershell
Set-Location -LiteralPath 'C:\Users\BEJ technologie\bepc-autonome-ci'
git status --short
git log -4 --oneline
git bundle create 'D:\Passation-BEPC\bepc-autonome-ci.bundle' integration-ia-locale
git bundle verify 'D:\Passation-BEPC\bepc-autonome-ci.bundle'
```

Le dossier de destination doit exister. Adapter D: à un disque disponible ; le bundle n’a pas été créé dans cette tâche. Copier séparément les nouveaux `docs/transmission/` et `STATUS.md`, qui restent non committés. Pour une préparation privée hors ligne, copier aussi les PDF/manifeste et la licence Node locale ; les garder hors d’un dépôt ou site public.

Sur le nouveau poste :

```powershell
git clone --branch integration-ia-locale 'X:\Passation-BEPC\bepc-autonome-ci.bundle' 'C:\Projets\bepc-autonome-ci'
Set-Location -LiteralPath 'C:\Projets\bepc-autonome-ci'
git log -1 --oneline
git status --short
```

Résultat attendu pour cet instantané : `48c1197 Add guided USB installation and offline student handbook`. Adapter X: à la lettre de la clé. Le bundle transporte les sources suivies, pas l’archive finale privée ni les nouveaux documents non committés.

## 2. Lire avant de modifier

Lire `AGENTS.md`, `STATUS.md`, les notes de cette transmission et les guides pertinents de `node_modules/next/dist/docs/` après installation. Les consignes Next avertissent de changements d’API : ne pas supposer les conventions d’une ancienne version.

Ne pas supprimer les fichiers inconnus ou annuler les changements locaux pour « rendre Git propre ». Les fichiers non suivis préexistants du poste source ont été conservés. Aucun `reset --hard`, `clean -fd`, `--ours`/`--theirs` aveugle ou push forcé n’appartient à cette procédure.

## 3. Installer les dépendances et préparer les documents

Sur un poste de développement Windows x64 doté de Node/npm :

```powershell
npm ci
npm run verify:offline
```

`npm ci` reconstruit `node_modules` à partir du lockfile ; il demande Internet si les paquets ne sont pas déjà disponibles. Le poste élève n’a pas à exécuter cette commande.

Si les PDF privés ont été transportés, placer les dix fichiers et leur manifeste dans `public/annales/`, puis relancer la vérification. Sinon, avec une connexion et dans le cadre de cette copie familiale :

```powershell
npm run prepare:offline
npm run verify:offline
```

Attendu : dix documents correspondant aux empreintes connues. Le mode de vérification ne télécharge rien. Si un document existant est signalé comme abîmé ou différent, conserver le fichier et le message ; ne pas remplacer silencieusement le scan ou modifier le catalogue pour faire passer le contrôle.

## 4. Lancer le développement et les tests

Pour une séance de développement :

```powershell
npm run dev -- --hostname 127.0.0.1 --port 3100
```

Ouvrir `http://127.0.0.1:3100/`. Ce stockage navigateur est distinct de celui de l’installation élève au port 3000. Arrêter le serveur de développement dans son terminal avec Ctrl+C une fois la séance terminée.

Pour un contrôle complet du code et des vrais documents :

```powershell
$env:BEPC_REQUIRE_OFFLINE='1'
npm run check
npm run test:e2e -- --workers=1
node tests/windows-install.mjs
```

`check` lance les tests de logique puis le build Next/TypeScript. La variable impose la présence des documents privés réels : un simple contrôle sur fixtures ne doit pas suffire à signer une livraison hors ligne. Les E2E peuvent démarrer ou réutiliser un serveur au port 3100 ; contrôler la configuration `playwright.config.ts` et son éventuel `PLAYWRIGHT_BASE_URL` avant d’interpréter le résultat.

Le test Windows crée des dossiers isolés et de vrais raccourcis dans un Bureau de test, pas sur le Bureau de l’utilisateur. Les traces temporaires ne sont pas des contenus pédagogiques et restent ignorées par Git.

## 5. Construire une nouvelle archive

Préconditions : contrôles satisfaisants, `.next/standalone/server.js` présent après build, PDF vérifiés, espace disque suffisant. Construire sur Windows avec l’architecture du runtime à embarquer.

```powershell
npm run package:windows -- --usb --output 'C:\Livraisons-BEPC'
```

Cette commande crée un nouveau dossier horodaté, un dossier **BEPC Autonome**, `BEPC-USB.zip`, son empreinte et un aperçu du guide. Elle ne réutilise pas un ancien dossier. Le constructeur exige les PDF ; il ne les télécharge pas à cette étape. Par défaut il récupère la licence officielle de la version Node utilisée. Pour cette partie sans réseau, fournir une copie officielle locale :

```powershell
node scripts/build-windows.mjs --usb --output 'C:\Livraisons-BEPC' --node-license 'C:\Passation-BEPC\Node-LICENSE.txt'
```

Ne pas lancer deux builds simultanément sur la même sortie `.next`. Conserver les anciens ZIP tant que la nouvelle copie n’a pas passé les contrôles. `.gitignore` protège les PDF privés, mais vérifier explicitement les fichiers à committer avant toute future demande de commit.

## 6. Tester le paquet réellement distribué

Libérer proprement le port 3000 en arrêtant l’ancienne copie avec son propre lanceur. Ne pas terminer tous les processus Node du poste.

```powershell
node scripts/verify-windows-package.mjs 'C:\Livraisons-BEPC\DOSSIER-HORODATE\BEPC-USB.zip'
```

Le script extrait une nouvelle copie, vérifie les empreintes, les routes et PDF, teste les lancements/arrêts puis **laisse cette copie démarrée**. Il affiche le chemin réel `extracted` et enregistre `verification-paquet.json`. Ce n’est pas une commande de lecture seule.

Puis, en utilisant ce chemin exact :

```powershell
node scripts/verify-usb-installation.mjs 'CHEMIN-EXTRACTED-AFFICHE'
```

**Précondition essentielle :** la copie extraite doit être active à la suite du premier script. Le second vérificateur attend que l’autre copie soit refusée, arrête la source puis lance la copie installée. Le lancer seul sans cette précondition ferait échouer l’assertion de conflit. Il crée un Bureau de test isolé et laisse l’installation de contrôle active ; le rapport donne son dossier.

Ne pas recopier un PID ou un jeton d’un ancien rapport. Pour l’arrêt, ouvrir le fichier **Arreter BEPC.cmd** dans le dossier de la copie effectivement lancée. Pour un contrôle sans ouvrir le navigateur, utiliser **son runtime embarqué**, pas un Node d’un autre emplacement :

```powershell
& 'CHEMIN-INSTALLATION\runtime\node.exe' 'CHEMIN-INSTALLATION\outils\launcher.cjs' stop --sans-navigateur
```

L’identité de l’exécutable fait partie des vérifications du lanceur. Enfin réaliser la recette sur le PC destinataire ; le seul succès d’un script sur le poste de préparation ne vaut pas ce test matériel.

## 7. Préserver et transmettre

Conserver le code, le lockfile, les catalogues suivis, la documentation, le ZIP vérifié, l’empreinte et les rapports. Garder les PDF privés et les sauvegardes JSON de l’élève séparés d’une éventuelle publication. Un clone Git ne contient pas les copies privées ignorées ; le cache Qwen ne fait partie d’aucun de ces transports.

Cette capitalisation ne fait aucun commit ni push. Pour une future livraison, demander une autorisation distincte si une publication est souhaitée et vérifier les modifications exactes avant de la réaliser.
