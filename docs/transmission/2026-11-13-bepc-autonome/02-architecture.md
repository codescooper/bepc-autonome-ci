# Architecture expliquée

Cette carte décrit le code relu le 13 novembre 2026. Elle n’est pas une nouvelle exécution de l’application.

## 1. Vue d’ensemble

BEPC Autonome est une application Next.js/React. Le paquet Windows embarque le serveur et le moteur Node nécessaires. Le navigateur affiche les pages et conserve les résultats de l’élève. Le modèle Qwen, s’il est activé, s’exécute dans le navigateur ; il est facultatif.

```mermaid
flowchart TD
    USB[ZIP familial sur clé USB] --> INS[Installation pour le compte Windows]
    INS --> DISK[Application et PDF copiés sur le PC]
    DISK --> NODE[Serveur Node sur 127.0.0.1:3000]
    NODE --> UI[Navigateur : cours et exercices]
    UI --> RULES[Correction par règles]
    RULES --> RESULTS[Résultat et progression autorisée]
    UI --> STORE[Stockage du navigateur]
    STORE --> JSON[Sauvegarde JSON exportée]
    UI --> RETRIEVE[Recherche locale du pilote]
    RETRIEVE --> SOURCES[Passages de cours et indices préparés]
    SOURCES --> AI[Conseil Qwen facultatif]
```

Il n’existe pas de flèche Qwen → note dans ce schéma : le code conserve cette séparation. Aucun compte serveur ou stockage cloud n’est nécessaire au fonctionnement livré.

## 2. Carte des fichiers utiles

| Ensemble | Fichiers ou dossier | Rôle |
|---|---|---|
| Application et navigation | `app/`, `components/` | Accueil, catalogue, leçons, pilote, annales, entraînement espagnol et sauvegardes. |
| Référentiel | `lib/curriculum-3e.ts`, `data/3e/` | Matières, unités, métadonnées et corrections éditoriales. |
| Cours et vérifications | `lib/*-study-guides.ts`, modules pédagogiques | Explications, exemples, questions et règles spécifiques. |
| Évaluation | `components/LessonAssessment.tsx`, `lib/evaluation.ts`, `lib/hybrid-grader.ts` | Vérification, résultat, conseil séparé et fin d’évaluation. |
| Aide IA | `lib/portable-local-ai.ts` | Chargement, état du modèle, chat, sérialisation des générations et conseil. |
| Recherche et indices | `lib/pilot-learning.ts` | Corpus des trois unités du pilote, classement des passages et historique. |
| Sauvegarde | `lib/backup.ts`, `components/BackupControls.tsx` | Export, validation, confirmation de restauration et retour arrière. |
| Annales | `data/3e/annales-verifiees.json`, `public/annales/`, `scripts/prepare-offline-annales.mjs` | Catalogue suivi et copies PDF privées préparées séparément. |
| Distribution | `scripts/build-windows.mjs`, `scripts/windows/` | Paquet autonome, installateur, guide et lanceur. |
| Contrôles | `tests/`, `scripts/verify-windows-package.mjs`, `scripts/verify-usb-installation.mjs` | Logique, E2E et vérification d’une copie distribuée réelle. |

## 3. Pourquoi une réponse ne devient pas correcte sur décision du modèle

`LessonAssessment.verify()` appelle `gradeHybrid` sans juge IA pour produire le résultat. Le bouton de conseil est une action distincte, après vérification. Même lorsque le moteur hybride reçoit un juge, il conserve l’autorité de `gradeByRules` sur la validation.

`portableLocalJudge` renvoie un verdict `uncertain`, une confiance de zéro, aucun critère validé et une explication. Une explication convaincante n’est donc pas un score. Une réponse ouverte insuffisamment couverte par les critères reste à confirmer.

Des références React (`verifiedIndex`, `advancedIndex`, `completed`) empêchent de répéter la vérification, le passage de question et `onComplete` par double clic. `adviceVersion` permet d’ignorer un ancien conseil qui arrive après un changement de question.

Le catalogue `/programme/...` permet l’étude libre. Le parcours `/matiere/...` transmet un callback de progression, `completeAndContinue`. Rendre un cours consultable ne doit pas être confondu avec déverrouiller une leçon après une évaluation.

## 4. Ce que fait réellement le pilote

Il couvre trois unités : **masse et poids**, **calcul littéral**, **texte argumentatif**. Les passages sont issus des sections réelles de ces leçons et identifiés pour afficher des sources exactes. La recherche est lexicale et pondère notamment les mots rares. Le contexte de conseil est limité à trois sources ; trois indices préparés accompagnent les questions.

Ce mécanisme correspond à une forme limitée de recherche avant génération : on retrouve un extrait utile avant de demander éventuellement un conseil. Il ne faut pas le présenter comme une base vectorielle, un index exhaustif de toutes les matières ou une installation complète de DeepTutor. La recherche, les sources et les indices restent utilisables sans modèle.

## 5. Modèle, cache et disponibilité

Le code utilise `onnx-community/Qwen2.5-0.5B-Instruct`, avec Transformers.js 4.3.2, WebGPU et quantification `q4`. La quantification réduit la représentation des poids ; elle ne garantit pas l’exactitude des réponses. Une promesse mutualise le chargement ; une file sérialise le chat et les conseils pour éviter les générations concurrentes.

Les états sont `idle`, `loading`, `ready`, `error`. Les poids peuvent venir du cache du navigateur ; sinon ils demandent un téléchargement. Aucun poids Qwen, tokenizer ou fichier ONNX n’a été trouvé dans la recherche ciblée de `public/` pendant cette capitalisation. Le cache personnel du navigateur n’a pas été inspecté.

Le ZIP, les PDF et le JSON de sauvegarde n’emportent pas ce cache. Une activation réussie sur le PC de préparation ne rend pas le modèle disponible sur un autre PC. Les règles restent le chemin de fonctionnement normal lorsque le modèle est indisponible.

## 6. Où vivent les données

| Donnée | Emplacement | Transport |
|---|---|---|
| Pages, cours, exercices et règles | Fichiers de l’application | Paquet Windows complet. |
| Dix PDF et manifeste privé | `public/annales/`, puis `app/public/annales/` du paquet | Préparation explicite puis copie du paquet. |
| Progrès, historiques et brouillon | Stockage local de l’origine dans le profil navigateur | Boutons Sauvegarder/Restaurer. |
| Poids du modèle | Cache du navigateur | Non inclus dans la livraison ; disponibilité à contrôler séparément. |
| PID et journaux de serveur | `etat/` de la copie lancée | Diagnostic local, pas une sauvegarde élève. |

La sauvegarde générale autorise six catégories : progression, jeu, diagnostic maths, mini-examen maths, pilote et entraînement espagnol. Les schémas sont validés et la taille limitée à 5 Mo. L’interface demande une confirmation ; une écriture échouée prévoit un retour arrière.

## 7. Annales et distribution

La préparation vérifie identifiants, chemins, signature `%PDF-`, taille maximale de 25 Mo par fichier et SHA-256. Une empreinte SHA-256 permet de reconnaître le scan inspecté. Le téléchargement ne concerne que les documents manquants autorisés ; un fichier existant différent est signalé et conservé. `--verify` relit les copies sans réseau.

Le badge de présence s’appuie sur `useOfflineAnnales`. Le catalogue distant et la présence d’un PDF sur le disque sont deux informations distinctes. PDF, manifeste privé et fichiers `.part` restent ignorés par Git.

`next.config.ts` définit `output: 'standalone'`. Le constructeur copie les dépendances tracées, les fichiers publics et `.next/static`, puis le runtime Windows. L’installateur vérifie l’inventaire avant/après copie et crée les raccourcis. Le lanceur reste sur `127.0.0.1:3000` et vérifie la propriété du processus avant réutilisation ou arrêt.

En développement, les E2E utilisent par défaut le port 3100. Une origine de navigateur associe protocole, hôte et port : les résultats de `127.0.0.1:3100` ne sont donc pas ceux de `127.0.0.1:3000`.
