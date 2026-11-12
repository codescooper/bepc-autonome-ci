# Livraison locale Windows 0.2 — 12 novembre 2026

## Résultat

Version installable pour PC Windows x64, Côte d’Ivoire, accès direct espagnol LV2. Le programme de révision fonctionne sans Internet avec son serveur local lancé. Ni les PDF externes ni le modèle Qwen ne sont inclus dans le ZIP. Cette livraison technique n’est pas la certification d’un outil principal couvrant intégralement le BEPC.

## Installation

Extraire le ZIP dans un dossier court tel que Documents\BEPC. Double-cliquer sur **Lancer BEPC.cmd**, puis suivre `/bien-demarrer`. Utiliser **Arreter BEPC.cmd** pour fermer le serveur. Aucun Node, npm, compte ou droit administrateur requis sur le PC destinataire. Garde le même navigateur/profil et l’adresse `http://127.0.0.1:3000` ; exporte une sauvegarde chaque semaine.

## Changements réalisés

- `scripts/build-windows.mjs`, `scripts/verify-windows-package.mjs`, `scripts/windows/`, `next.config.ts` : distribution standalone, moteur Node et licences embarqués, lancement/arrêt local limité au processus identifié, intégrité et tests de copie extraite.
- `app/annales/`, `data/3e/annales-verifiees.json`, `docs/annales.md` : 8 scans 2025, 7 corrigés présents, 27 renvois thématiques vers les cours ; 42 dossiers externes affichés de 2013 à 2026, non vérifiés document par document. EDHC sans corrigé signalé ; authenticité des scans republiés non confirmée auprès de la DECO.
- `app/bien-demarrer/`, accueil et santé : démarrage, espagnol, couverture réelle, limites et usage avec le cahier.
- `lib/curriculum-3e.ts`, pages programme : neuf correspondances d’identifiants réparées ; 142 unités ouvrent une fiche, ce qui ne mesure pas leur profondeur.
- `lib/evaluation.ts`, `lib/hybrid-grader.ts`, `lib/grading-rubrics.ts` : valeurs et unités contrôlées ensemble ; réponses ouvertes anglaises conservées à confirmer ; mots isolés insuffisants pour valider un argument ; avis LLM sans effet sur score/verrouillage.
- `components/LessonAssessment.tsx`, chat et modèle : correction immédiate sans appel automatique au modèle, conseils facultatifs et navigation indépendante ; réponses IA périmées ignorées ; calcul masse/poids explicite traité par règles ; génération raccourcie. Les trois unités du pilote conservent sources, indices progressifs et historique.
- `lib/math-practice.ts`, `components/MathPractice.tsx`, pages mini-test/diagnostic : correction des cinq réponses, méthodes, cours associés, protection contre doubles validations et erreur de stockage visible.
- Sauvegardes : validation avant restauration, confirmation, compatibilité v1/v2, historique inclus, récupération après échec d’écriture, données corrompues préservées et avertissement visible.
- `public/sw.js`, service worker : retrait de l’ancien cache-first pouvant mélanger les builds. Le mode sans Internet repose sur le serveur local installé, pas sur un cache PWA exhaustif.
- Next 16.4.6 et Transformers.js 4.3.2, manifeste et lock cohérents.

## Contrôles réellement exécutés

- `npm install` de mise à jour : réussi ; audit npm : 0 vulnérabilité connue signalée.
- `npm run check` : logique, progression, unités, rubriques, recherche/historique, sauvegardes et annales réussis ; TypeScript et build de production réussis. Rebuild final après ajustements visuels réussi.
- E2E contre la copie Windows réellement extraite : **25/25 réussis, 54,2 s**, un worker. Premier passage révélait deux sélecteurs de tests ambigus (alertes Next et libellé de liste) ; corrigés, suite complète relancée avec succès.
- Copie ZIP : **1 809 fichiers** contrôlés par empreinte ; **164 pages HTTP 200** (142 unités, 13 matières, 9 pages principales), ressource JavaScript servie ; double lancement, arrêt, second arrêt et redémarrage réussis.
- Inspection visuelle : accueil desktop 1440, mobile 390, guide tablette 768 ; tests d’absence de débordement sur trois formats et défilement de la liste jusqu’aux instructions finales. Annale espagnole/source/cours vérifiée manuellement dans le navigateur.
- Aucun nouveau test d’inférence réelle de Qwen après la mise à jour. Les tests du modèle sont simulés ; les essais réels antérieurs ont produit une erreur (400 N au lieu de 40 N). Cette version ne prétend pas rendre Qwen fiable pour noter ou corriger seul.
- Pas de test sur le PC de la sœur, ni d’audit complet au lecteur d’écran ; distribution cible Windows de bureau, pas installateur Android/mobile.

## Paquet

ZIP : `BEPC-Autonome-Windows-x64-2026-11-12T06-07-48-100Z.zip`

50 512 771 octets ; build `ybhfRE7pwSg7n6u4eGZdU`.

SHA-256 : `394cb82640e1c6d9b440ecb2e7313586849fbc4b79516187758e07a8900c6bea`

Le rapport de vérification du paquet est dans le dossier de copie extraite `verification-paquet-F2PGZF/verification-paquet.json`, à côté de cette livraison dans outputs. Les fichiers .env, Git et données personnelles du dépôt ne sont pas embarqués.

## Ce qui empêche encore de le considérer comme outil principal complet

1. Enrichir les fiches synthétiques et varier les exercices, avec validation des notions, corrections et progressions par des enseignants, notamment en espagnol et en réponses rédigées.
2. Constituer l’archive historique complète année/matière/zone/corrigé, vérifier chaque document et ses droits/conditions d’accès. La sélection actuelle et les liens de dossiers ne valent pas exhaustivité.
3. Ajouter de véritables épreuves blanches complètes, barèmes et analyses par habileté. Les cinq questions de maths restent un mini-entraînement.
4. Faire un essai d’usage autonome sur le PC de l’élève, vérifier sauvegarde/restauration et matériel ; conserver les cahiers, manuels et corrections du professeur.

Aucun push ni déploiement effectué. Les sauvegardes Git antérieures restent intactes.
