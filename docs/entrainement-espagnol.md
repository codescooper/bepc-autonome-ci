# Entraînement original d’espagnol hors ligne

Accès : `/espagnol/entrainement`. Le texte, les questions, le modèle de rédaction, les critères et les renvois vers les leçons sont inclus dans l’application. Aucun modèle IA, compte ou connexion n’est nécessaire.

Le texte « Un club para aprender y ayudar » est original (206 mots), avec un lexique français. Huit questions de compréhension et douze tâches de langue couvrent les sept unités d’espagnol : informations, civilités, monde hispanophone, opinion, goûts, sentiments et ordre. Le sujet n’est ni une annale officielle ni une simulation certifiée du format de l’examen. Prévoir environ 60 à 90 minutes est un conseil d’organisation, pas une durée officielle.

L’élève peut naviguer entre les trois parties, reprendre son brouillon après fermeture du navigateur et imprimer le travail affiché. Les caractères espagnols sont accessibles par boutons après placement du curseur dans une réponse ou la rédaction. Les accents et ñ font partie des réponses en langue ; qué et que ne sont pas interchangeables.

La correction des vingt réponses fermées apparaît après la fin de l’essai. Chaque erreur affiche la réponse attendue, une explication et le lien de la leçon à revoir. Le modèle de rédaction n’est affiché qu’à ce moment. Il compte91mots et répond à une consigne d’environ80à100mots ; c’est un exemple possible, pas une réponse unique.

La rédaction et ses cinq critères restent une auto-évaluation. Même en cochant toutes les cases, elle n’est pas notée et n’entre pas dans le score des réponses fermées. Aucun résultat ne déverrouille les leçons.

Les vingt derniers essais conservent les réponses et la rédaction sous la clé `bepc-spanish-practice-v1`. Le brouillon est enregistré après une courte pause de saisie. Une sauvegarde inaccessible, corrompue ou pleine est signalée, sans remplacement des données endommagées. Une copie sur papier reste utile si le navigateur refuse le stockage. La sauvegarde générale de l’application transporte cette catégorie lorsqu’elle est raccordée dans `lib/backup.ts`.

Contrôles : `tests/spanish-practice.mjs` vérifie les vingt réponses, erreurs significatives (gustan/gusta, estar/ser, impératif négatif, accent de qué), les sept renvois, les schémas, le brouillon et les erreurs de stockage. `tests/e2e/spanish.spec.ts` couvre parcours, double validation, score séparé de la rédaction, reprise sans réseau externe et affichage responsive. Les résultats d’exécution sont consignés dans le rapport de livraison.
