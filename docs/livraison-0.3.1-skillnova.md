# Livraison 0.3.1 — ressources Skill Nova — 14 novembre 2026

## Résultat

Ajout d’une bibliothèque familiale privée de **235 PDF gratuits explicitement proposés au téléchargement** : 227 recueils d’exercices, dont 33 de troisième, et huit collections de sujets de baccalauréat rangées à part. Les documents représentent **115 159 547 octets** et **7 055 pages** selon la lecture structurelle PDF. Les dix annales BEPC et leurs corrections existantes restent présentes.

Accueil → **Ressources Skill Nova**. Filtres classe/matière, recherche de thème, pagination et renvois vers les leçons locales. Troisième sélectionnée par défaut. La bibliothèque se lit aussi par son `index.html` avec tous ses fichiers voisins, sans lancer de serveur ; les liens de cours demandent que BEPC soit lancé.

Le jeu de correspondances des 33 fiches de troisième est original au projet : 20 relations directes, 11 partielles et deux compléments sans leçon dédiée. Une proximité thématique ne certifie pas la conformité à tous les attendus du BEPC ivoirien. Les nouveaux PDF restent des exercices sur papier ; ils ne deviennent pas automatiquement des questions notées ou des sources indexées par Qwen.

## Provenance et choix de collecte

[Skill Nova — exercices](https://skill-nova.academy/exercices/), [sujets](https://skill-nova.academy/sujets/), [mentions légales](https://skill-nova.academy/mentions-legales/). L’inventaire public appelé par ces pages a été lu normalement, sans compte. Sélection : prix zéro, type PDF, titre explicitement gratuit pour les recueils ; les cartes d’achat de corrigés, même à prix numérique zéro, sont exclues.

Les corrigés détaillés payants ne sont pas téléchargés. Certains PDF contiennent un bouton « Voir le corrigé » qui ouvre une offre en ligne : notice ajoutée dans la bibliothèque et le guide. Les cours HTML et QCM non exportables n’ont pas été recopiés. Aucune vidéo ou partie privée n’a été aspirée. Fichiers inchangés, marques et liens de provenance conservés, copie privée familiale uniquement ; aucune licence générale de redistribution publique revendiquée.

PDF, instantanés et manifestes sont exclus de Git. Les fichiers suivis ne contiennent que notre interface, scripts, documentation et correspondances thématiques. Aucun appel aux ressources nouvelles ne modifie les notes ou déverrouillages. Le cache et le modèle Qwen ne sont pas changés.

## Contrôles réellement exécutés

- Téléchargement des 235 PDF : hôte/bucket HTTPS vérifiés, signature, taille et SHA-256 enregistrés. Trois fichiers simultanés maximum ; sauvegarde de progression du manifeste. Aucun accès payant.
- Vérification sans réseau des 235 fichiers et de l’identité de l’index généré avec le manifeste.
- Lecture structurelle de tous les PDF avec pypdf : 235 ouvrables, 7 055 pages, aucun échec ou chiffrement signalé ; contrôle de l’entrée JavaScript nommée du catalogue. Ce contrôle n’est pas un audit complet de sécurité PDF.
- Échantillon rendu et inspecté : Thalès pages 3 et 7, diagrammes et texte lisibles. Pas de relecture pédagogique exhaustive des 7 055 pages ; l’extraction de texte de certaines polices contient des caractères de remplacement, alors que le rendu visuel de l’échantillon est lisible. Aucun texte extrait n’alimente la correction ou le modèle.
- `BEPC_REQUIRE_OFFLINE=1 npm run check` : tous les tests, TypeScript et build Next réussis. Nouveau test des liens canoniques, chemins interdits, hôte étranger, manifeste incomplet et fichier corrompu conservé.
- **35/35 E2E réussis** sur le programme du ZIP réellement extrait (1,2 min). Quatre scénarios Skill Nova : documents locaux et SHA réels, filtres/pagination/cours, catalogue absent/métadonnées hostiles, lecture `file://`. Les parcours espagnol, sauvegarde, progression, double clic et garde-fous LLM passent également.
- Copie ZIP : **2 110 empreintes**, **170 pages HTTP 200**, **10 annales + 235 PDF Skill Nova** servis avec leurs empreintes, ressources JavaScript, double lancement/arrêt/redémarrage ; uniquement 127.0.0.1 pour la vérification.
- Installation d’une vraie copie dans un autre dossier **PC élève**, trois raccourcis isolés, garde contre l’autre copie, double lancement, 10 annales et 235 nouveaux PDF vérifiés. Aucun changement au Bureau réel de l’utilisateur. Test Windows d’installation/collisions/accents aussi réussi.
- Revue manuelle Chrome : recherche « Thalès », accès réel à la leçon associée, parcours au clavier avec focus visible ; affichages courant, 768×1000 et 390×900 inspectés, sans débordement horizontal aux deux petites largeurs. Capture `bibliotheque-thales.jpg` dans les outputs de ce chat.

Des timeouts ont affecté `fetch` Node vers le site ; `curl` Windows a permis le téléchargement normal de l’inventaire et des fichiers. La préparation utilise donc `curl` sur le poste de préparation, sans ajouter de dépendance sur le PC élève.

## Paquet final

- Version **0.3.1**, distribution **usb-2-skillnova**, build `IZN3bOQ9fPcuFuM-UVJq1`.
- `BEPC-Autonome-Windows-x64-2026-11-14T16-06-39-629Z/BEPC-USB.zip`.
- **182 430 531 octets** ; prévoir environ **1 Go libre** pour extraction et installation.
- SHA-256 : `fc6db91d4caf889ebf739a685e258c5437d86a731264d9d027efc523de20ea8b`.
- Stockage réel : `D:\Awema-Temp\BEJ\bepc-skillnova-20261114` ; accès depuis `outputs/Skill-Nova-2026-11-14/livraison` dans le workspace.
- Rapports : `verification-paquet-kL8Hbs/BEPC Autonome/verification-paquet.json` et `verification-paquet-kL8Hbs/installation-test-y8aff0/verification-installation.json`.

Cette organisation sur D: concerne uniquement le poste de préparation. Le ZIP est autonome. Le serveur de contrôle est laissé actif à `127.0.0.1:3000` depuis la copie installée de test.

## Remise et limites

Avant mise à jour, exporter la sauvegarde des progrès et arrêter l’ancienne copie avec son propre lanceur. Extraire la nouvelle archive puis utiliser **Installer sur ce PC.cmd** ; employer le nom de raccourci annoncé (éventuellement suffixé). Conserver ancien paquet et sauvegarde jusqu’à la recette.

PC de l’élève, clé physique et coupure réelle de sa connexion non testés ici. Les contrôles bloquent les accès externes sur les parcours concernés et servent de vrais fichiers locaux ; ils ne remplacent pas la recette matérielle. Qwen n’a pas été essayé à nouveau en inférence réelle pour cette addition. Les rédactions, ambiguïtés et corrigés propriétaires gardent leurs limites précédentes. Aucun push ni publication publique des documents.
