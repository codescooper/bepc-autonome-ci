# Livraison Windows hors ligne0.3 — 12 novembre2026

## Ce qui est prêt

Version privée familiale pour Windowsx64, Côte d’Ivoire, prioritéespagnolLV2. Cours, entraînements originaux, dixPDF installés, corrigés scannés et propositions commentées se consultent sans Internet lorsque le serveur local est lancé. Qwen n’est pas nécessaire et ses poids ne sont pas inclus.

## Installer sur le PC de l’élève

1. Copier le ZIP complet sur le PC, parcléUSB si nécessaire. Prévoir environ500Mo libres pour conserver le ZIP, extraire les176Mo de fichiers et laisser une marge.
2. Extraire dans Documents\BEPC ou un autre dossier accessible en écriture. Ne pas lancer depuis l’intérieur du ZIP.
3. Double-cliquer sur **Lancer BEPC.cmd**, puis ouvrir **Bien démarrer**. L’adresse reste `http://127.0.0.1:3000` ; utiliser le même navigateur et le même profil pour retrouver les progrès.
4. Vérifier un cours, un sujet et son corrigé après avoir coupé Internet. Les boutons de provenance et les autres dossiers d’archives restent explicitement externes.
5. Exporter la sauvegarde des résultats chaque semaine et avant une mise à jour. Elle comprend le brouillon et les tentatives du sujet original d’espagnol. Les PDF restent dans le dossier installé ; copier ce dossier en entier. Utiliser **Arreter BEPC.cmd** pour arrêter le serveur.

Aucun compte, abonnement, Git ou installation de Node n’est requis sur le PC destinataire. Le moteur est embarqué. Un navigateur récent avec lecteurPDF intégré, tel que Chrome ou Edge, convient. Pas d’installateurAndroid fourni.

## Cours développés

| Matière | Unités ciblées | Questions dans ces unités |
|---|---:|---:|
| Mathématiques |14|71|
| Français |17|82|
| Physique-chimie |14|67|
| SVT |11|55|
| Histoire-géographie |12|60|
| Anglais |8|40|
| EDHC |13|65|
| Espagnol |7|79|
| Total |96|519|

Ces nombres décrivent les contenus effectivement reliés aux unités canoniques, pas une certification de maîtrise ni une mesure d’alignement exhaustif avec toutes les habiletés de l’examen. Les46unités des matières complémentaires restent plus synthétiques.

Les cours développés comportent explications, conditions d’application, exemples résolus, erreurs à éviter et exercices thématiques. Les sources de vérification sont consignées dans documentation/ du paquet : DPFC, RAE, références de grammaire, UN/UA/UNESCO, OMS/NIH/FAO et sources scientifiques. Les textes d’apprentissage et exercices ajoutés sont originaux ; les questions rédigées restent à comparer aux critères.

## Espagnol

- Sept cours développés : mondehispanique, civilités, information, opinion, goûts/préférences, sentiments et ordre.
-72questions à réponse encadrée et7productions personnelles non validées automatiquement ; accents etñ respectés par la correction.
- Sujet original distinct d’une annale officielle : lecture de206mots,20questions fermées et rédaction guidée, avec modèle de91mots et critères. Brouillon repris après fermeture ; historique des20derniers essais.
- Clavier de caractères espagnols et liens locaux vers les leçons. Les productions libres ne déverrouillent rien sur la seule décision d’un modèle.

## Annales et corrigés présents dans l’installation

DixPDF,17 934 223octets, empreintes SHA-256 identiques aux scans inspectés :

-2025 : maths, PC, espagnol, anglais, SVT, HG, EDHC zoneI ; compositionfrançaise zoneIII.
-2024 : espagnol zoneII.
-2023 : espagnol zoneI.

SeptPDF contiennent un corrigé-barème scanné. Les trois autres sujets (espagnol2023/2024 etEDHC2025) ont une proposition pédagogique commentée locale, clairement nonofficielle, avec pages du sujet, explications et renvois vers les cours. Les ambiguïtés de2024 restent «àdiscuter» ; les rédactions restent manuelles et aucun fauxbarème n’est fabriqué.

Les dixPDF sont des copies privées de fichiers accessibles surFomesoutra, avec en-têtes MEN/DECO et provenance conservés. Leur authenticité n’a pas été confirmée directement auprès de laDECO. Aucune licence de redistribution publique n’est revendiquée ; PDF/manifeste restent exclus deGit. Les propositions originales ont été relues indépendamment à partir des pages réelles.

Les42dossiers historiques affichés de2013à2026 restent des liens externes et ne sont pas les dixdocuments installés. Toutes les sessions, toutes les zones et toutes les années duBEPC ne sont pas incluses.

## Fiabilité et conservation

- Correction par règles indépendante duLLM, unités complètes, accents/ñ espagnols préservés.
- ChoixQCM mélangés de façon stable pour éviter une réponse toujours enpremièreposition ; identifiants et labels préservés.
- ConseilsQwen facultatifs, jamais source de note ou de déverrouillage ; navigation non bloquée et réponses périmées ignorées.
- Doubles validations protégées, progression et règles de verrouillage conservées. Bibliothèque du programme accessible pour l’étude libre.
- Sauvegarde générale enrichie du brouillon/historiqueespagnol, validation avant restauration, catégories autorisées seulement, préservation des données endommagées et alertes dequota.
- Ancien cachePWA cache-first retiré ; les pages/PDF sont servis localement par le paquet après chaque redémarrage.

## Contrôles réellement exécutés

- `BEPC_REQUIRE_OFFLINE=1 npm run check` : tests de logique, progression, unités, rubriques, langues, huitmatières, recherche, sauvegardes et documents réels réussis ; TypeScript et build de production réussis.
- Relectures indépendantes : PC14guides, EDHC13guides, grammaireespagnole et les trois propositions de correction ; aucune erreur concrète restante relevée. Cela ne remplace pas une validation par des enseignants.
- Modèles IA testés par simulations ; aucun nouveau test d’inférenceQwen réel dans cette livraison. Les erreurs constatées précédemment justifient son caractère facultatif.
-31testsE2E réussis sur une première copie ZIP réellement extraite, sans test ignoré, y compris requêtes externes bloquées, lecture desPDF locaux, propositions commentées, reprise du brouillon après rechargement, corruption/quota et protections de progression.
- Après relecture visuelle, correction d’un panneau quotidien qui coupait la cinquième étape surmobile : rebuild final puis scénario ciblé desktop/tablette/mobile avec assertion que les cinqliens restent dans le panneau, réussi.
- DernierZIP réellement extrait et revérifié :1 866fichiers intègres,169pagesHTTP200,142unités/13matières accessibles, dixPDF servis avec empreinte identique, ressourceJavaScript locale, lancement/doublelancement/arrêt/secondarrêt/redémarrage réussis. Uniquement des requêtes à127.0.0.1.
- Captures inspectées sur1440/768/390px et contrôlemanuel du cours gustar, des sources et des liens du sujet/corrigé espagnol local. Pas d’audit complet lecteurd’écran et pas de test sur le PC de la sœur.

La coupure physique de la carte réseau du poste n’a pas été effectuée ; l’absence de dépendance réseau a été vérifiée par blocage des requêtes externes dans le navigateur et vérification des fichiers réels sans réseau.

## Paquet final

`BEPC-Autonome-Windows-x64-2026-11-12T07-36-43-876Z.zip`

Version0.3.0 ;68 641 312octets ; build `zoxkJjt4MXppN0T--WO2s`.

SHA-256 : `1ea6705e6aecb1bae64dfdcd8acace14d5778ee3640b56b0b606154bee01d8ce`

Rapport de copie extraite : `verification-paquet-mACnjU/verification-paquet.json`, dans le même dossier de livraison. Serveur laissé actif à127.0.0.1:3000.

Le disqueC: ayant manqué de place pendant une copie temporaire, la livraison est stockée surD: et accessible par le dossier lié `outputs/Livraison-BEPC-hors-ligne-0.3`. Une suppression de copie incomplète a été refusée par l’approbation automatique ; aucune suppression n’a été effectuée. AnciensZIP, fichiers pédagogiques et sauvegardes ont été préservés. Le PC de l’élève n’a pas besoin de posséder undisqueD: : le ZIP extrait est autonome.

## Points restant à personnaliser ou valider

- Titre de l’œuvre intégrale réellement étudiée en classe de français : demandé pour ajouter son analyse ; la fiche actuelle enseigne la méthode sans inventer un livre imposé.
- Confronter la progression aux consignes de son établissement et faire valider les productions libres/pointsambigus par un professeur.
- Étendre les sessions historiques au-delà des dixPDF retenus sans prétendre disposer de toutes les annales existantes.
- Les matières complémentaires restent plus synthétiques ; les activités pratiques ne remplacent pas un encadrement scolaire.

Aucun push ni déploiement public effectué. Les documents privés et le modèle ne sont pas ajoutés au dépôtGit.
