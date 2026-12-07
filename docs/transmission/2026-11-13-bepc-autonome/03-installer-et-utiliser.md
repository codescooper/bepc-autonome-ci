# Installer et utiliser sans IA

## 1. Identifier la bonne copie

Utiliser l’archive finale **BEPC-USB.zip** de l’édition USB `usb-1`, environ 69 Mo, pour Windows Intel/AMD 64 bits. Prévoir environ 500 Mo libres pour extraction et installation. Les anciens ZIP et copies de contrôle ne sont pas les fichiers à remettre au hasard à l’élève.

Le [point d’entrée](README.md#où-retrouver-la-livraison) donne le dossier exact sur le poste de préparation. Son empreinte de référence est :

```text
a49c59000ac4ea6acb5cf24609de85937a9abd83bec3730e88a21d9f91baf779
```

Une empreinte est un calcul sur le contenu du fichier : si elle change, la copie n’est plus identique. Elle ne remplace pas une signature d’éditeur ou la vérification de la provenance.

## 2. Installer une seule fois

1. Copier le ZIP complet sur la clé USB.
2. Sur le PC de l’élève : clic droit sur le ZIP, **Extraire tout**, puis **Extraire**. Windows peut afficher seulement « BEPC-USB » si les extensions sont masquées.
3. Ouvrir le dossier obtenu, puis **BEPC Autonome**. Ouvrir **00 - COMMENCER ICI.html** pour retrouver toutes ces consignes hors ligne.
4. Double-cliquer sur **Installer sur ce PC.cmd**. Attendre **INSTALLATION TERMINÉE**, puis appuyer sur une touche.
5. Sur le Bureau, ouvrir **BEPC Autonome**. Si le nom porte « (2) », utiliser le nom indiqué à la fin de l’installation. Attendre l’accueil, puis éjecter et retirer la clé.

La réussite est observable : l’accueil affiche « Que veux-tu travailler ? » à `http://127.0.0.1:3000/`. Cette adresse désigne le PC lui-même. Elle ne demande pas Internet lorsque le programme est lancé.

L’installation copie les cours, documents et moteur dans le compte Windows, sous `%LOCALAPPDATA%\BEPC Autonome\versions\…`. Elle crée trois vrais raccourcis : **BEPC Autonome**, **Guide BEPC Autonome**, **Arreter BEPC Autonome**. Un raccourci est un lien vers un fichier installé ; copier seulement « Lancer BEPC.cmd » sur le Bureau ne transporte pas le programme.

Une fenêtre disant **COPIE TERMINÉE · Les accès sur le Bureau restent à créer** indique un succès partiel. Conserver le chemin « Dossier installé » ; ouvrir ce chemin dans l’Explorateur Windows, puis lancer **Lancer BEPC.cmd**. Le guide décrit comment réessayer la création des raccourcis. Ne pas transformer un message partiel en « installation entièrement réussie ».

## 3. Retrouver les cours et corrections

Après chaque redémarrage du PC, ouvrir **BEPC Autonome** sur le Bureau avant les liens de cours.

| Pour… | Parcours |
|---|---|
| Étudier l’espagnol | Accueil → **Espagnol LV2** → une des sept leçons → Comprendre, Approfondir, exemple, exercices. |
| Faire un sujet réel | Accueil → **Annales et corrigés** → Matière → Année → mention **PDF installé · disponible hors ligne** → **Ouvrir le sujet PDF**. |
| Lire le barème espagnol 2025 | **Ouvrir le corrigé** ; il commence page 3 du même PDF, après les deux pages du sujet. |
| Comparer espagnol 2023/2024 | **Lire la proposition de corrigé commenté hors ligne** → déplier la question → **Revoir la leçon correspondante**. |
| Utiliser des indices progressifs | **Pilote** → choisir une unité → lire les sources → demander les indices dans l’ordre. |
| Préparer une rédaction | **Entraînement espagnol** → lire, répondre, rédiger puis comparer aux critères et au modèle. |

Traiter d’abord le sujet sur papier. Noter l’erreur, relire la règle, refaire un exemple sans regarder la réponse. Un exemple de séance : dix minutes de cours, quinze minutes d’exercice, cinq minutes de correction expliquée.

Les boutons **Source**, les références externes et les autres années du site d’archives nécessitent Internet. Le contenu installé ne dépend pas de Qwen. Une production personnelle ou un passage signalé « à discuter » reste à confronter aux critères avec un professeur.

## 4. Sauvegarder les progrès

Utiliser le même navigateur et le même profil, à la même adresse. Éviter la navigation privée et l’effacement des données du site. Le programme enregistre les résultats dans le navigateur, pas dans la clé ni dans son propre dossier.

Chaque semaine et avant une mise à jour :

1. Dans BEPC, cliquer sur **Sauvegarder**.
2. Retrouver `bepc-sauvegarde-AAAA-MM-JJ.json` dans **Téléchargements**, ou dans l’emplacement choisi.
3. Copier ce fichier sur la clé dans **Mes sauvegardes BEPC**. Garder les sauvegardes datées.

Ce fichier transporte notamment les progrès, révisions, historique du pilote, brouillon et essais d’espagnol. Il ne transporte ni les PDF ni les poids Qwen. Le bouton **Exporter cet historique** du pilote sert à la lecture ; il ne remplace pas la sauvegarde générale restaurable.

Pour changer de PC : installer BEPC sur le nouveau PC, sauvegarder les éventuels résultats déjà présents, choisir **Restaurer**, sélectionner le JSON et lire le récapitulatif. **Confirmer la restauration** remplace les catégories prévues par le fichier ; ne confirmer qu’après vérification.

## 5. Arrêter ou comprendre un blocage

À la fin, utiliser **Arreter BEPC Autonome** sur le Bureau. Fermer la page du navigateur laisse le serveur local actif.

| Symptôme | Première action sûre | Signe de réussite / suite |
|---|---|---|
| Page inaccessible | Ouvrir BEPC depuis le Bureau, attendre, vérifier `http://127.0.0.1:3000/`. | L’accueil apparaît ; sinon conserver le message et consulter le guide. |
| Autre copie déjà ouverte | L’arrêter avec le fichier Arrêter de son propre dossier ; ou redémarrer le PC puis ouvrir le raccourci installé. | Le lancement ne dépend plus d’une autre copie située sur la clé. |
| Progrès absents | Vérifier navigateur, profil et adresse avant toute restauration. | Les résultats réapparaissent, ou restauration depuis le JSON conservé. |
| PDF absent | Vérifier la mention PDF installé et ouvrir depuis les annales. | PDF local visible ; si fichier manquant, demander une copie complète. |
| Qwen indisponible | Continuer avec cours et correction par règles. | L’étude reste utilisable sans activer le modèle. |
| Alerte Windows ou copie corrompue | Conserver le message, vérifier la provenance avec la personne qui a préparé la clé. | Ne pas désactiver les protections ni effacer cours et sauvegardes. |

Le dossier `etat` contient les journaux de diagnostic. Il ne doit pas être confondu avec une sauvegarde des résultats de l’élève.

## 6. Recette de remise sur le PC de l’élève

Ce contrôle reste à réaliser sur sa machine ; les rapports du poste de préparation ne le remplacent pas.

1. Installer le paquet, retirer la clé, couper le Wi-Fi ou débrancher le réseau, puis redémarrer.
2. Ouvrir BEPC sur le Bureau : l’accueil doit apparaître.
3. Ouvrir une leçon d’espagnol et ses exercices.
4. Ouvrir le sujet espagnol 2025 et le corrigé à partir de la page 3.
5. Ouvrir la proposition 2024 et déplier une réponse avec son lien de cours.
6. Exporter une sauvegarde et retrouver le JSON dans Téléchargements.
7. Arrêter puis relancer BEPC, en vérifiant que les résultats sont retrouvés dans le même navigateur.

Consigner date, Windows/navigateur utilisés et résultat de chaque étape. Tout échec doit conserver son message exact ; ne pas signer cette recette avant l’exécution réelle.
