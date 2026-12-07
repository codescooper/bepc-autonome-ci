# Incidents, décisions et apprentissages

## Fusion Git : préserver les deux fonctionnalités

**Demande et historique.** Le dépôt local avait des améliorations d’évaluation, le distant apportait l’IA portable et le pull ne pouvait pas écraser les modifications locales. Le commit de sauvegarde était `267b33e`, la branche de secours `sauvegarde-bepc-267b33e`, et le conflit principal concernait `components/LessonAssessment.tsx`.

La fusion `17dda9a` a deux parents relus dans Git : `267b33e` et `c52fded`. La conservation des garde-fous est visible dans le code actuel. Ne pas refaire la fusion en choisissant aveuglément un côté. Les interdictions de la session restent : pas de `reset --hard`, `clean -fd`, push forcé, suppression destructive ou push sans autorisation.

**Apprentissage :** une fusion sémantique réconcilie les comportements et types, pas seulement les lignes qui compilent. Les résultats et déverrouillages doivent être testés séparément des conseils IA.

## Modèle téléchargé : usage et qualité sont deux vérifications différentes

Le message fourni par l’utilisateur, `VerifyEachNodeIsAssignedToAnEp`, était un avertissement ONNX Runtime sur l’affectation de certaines opérations au CPU. Ce message seul ne prouve ni une panne, ni une bonne inférence. Le chargement doit être confirmé dans l’interface, puis essayé avec une vraie question et un conseil réel.

**Historique accessible :** Qwen a répondu correctement à certains échanges, mais a aussi produit une force de 400 N au lieu de 40 N alors que le contexte était correct. Une réponse de physique a ensuite été vague ou répétitive ; un exemple de calcul littéral a été réussi après amélioration du classement des sources. Aucun de ces essais ne certifie sa fiabilité générale.

**Décision conservée :** le modèle explique ou conseille sur demande, sans noter ni déverrouiller. Une règle ciblée couvre les questions simples d’unités et porte une provenance distincte. Les tests simulés du cycle de vie ne sont jamais présentés comme une nouvelle discussion réelle avec Qwen.

## Hors ligne : disponibilité des fichiers et disponibilité du modèle

Un lien vers un site d’annales ne rend pas son PDF disponible sans connexion. La solution a été de préparer explicitement les documents, enregistrer leurs empreintes et les servir depuis le paquet. Les documents déjà présents et corrompus sont préservés et signalés, sans remplacement silencieux.

Un ancien cache de pages pouvait aussi conserver des fichiers d’une version dépassée. La livraison repose donc sur le serveur local et ses fichiers complets ; elle ne promet pas une PWA autonome sur la seule base de pages déjà visitées.

Le modèle Qwen reste un cas séparé : les poids sont dans le cache d’un navigateur, non dans le ZIP. Le cache peut disparaître et WebGPU peut manquer. Les règles et les cours doivent rester utiles dans ces cas.

## Dossier de programme et résultats ne se transportent pas ensemble

Les résultats suivent l’origine du site dans un profil de navigateur. Passer de `127.0.0.1:3000` à une autre adresse ou utiliser un autre profil peut donner l’impression de les avoir perdus. Le port reste fixe ; le lanceur signale le conflit plutôt que de changer d’adresse discrètement.

Le paquet copie l’application ; **Sauvegarder** exporte les progrès. Les PDF et les poids ne sont pas dans ce JSON. Une restauration est validée avant écriture et prévoit un retour à l’état précédent en cas d’échec d’écriture.

## Disque plein et chemin Windows trop long

**Historique 0.3 :** C: a manqué de place pendant une copie temporaire. L’approbation automatique a refusé une suppression de copie incomplète, sans motif détaillé. Aucune suppression n’a été effectuée. La livraison a été préparée sur D:, accessible via une jonction dans `outputs`.

**Historique USB :** le très long chemin apparent C: du workspace a provoqué un `ENOENT` au lancement de l’exécutable, alors que les fichiers avaient été extraits. Le vérificateur utilise maintenant le chemin réel de la jonction avant de lancer Node. Ce correctif concerne l’outillage de contrôle ; il ne demande pas un disque D: sur le PC de l’élève.

**Apprentissage :** une jonction est un accès à la même copie, pas une sauvegarde. Garder des noms de ZIP/dossiers courts facilite le transport Windows ; contrôler l’extraction réelle au lieu de déduire sa réussite du ZIP créé.

## Accents et reconnaissance du processus

Le test d’installation réelle sous `PC élève` a détecté un échec au deuxième lancement. La commande PowerShell renvoyait les chemins avec un encodage différent de celui attendu par Node : le lanceur ne reconnaissait plus son propre processus.

**Correction relue :** sortie PowerShell explicitement UTF-8 ; comparaison de l’exécutable, du chemin du runner et d’un jeton aléatoire en plus du PID. Le paquet final a été reconstruit et l’essai avec accents réussi. Les numéros de processus des anciens rapports ne doivent jamais être réutilisés pour arrêter un programme aujourd’hui.

## Ne pas ouvrir la mauvaise copie après installation

Une copie sur la clé et une copie installée peuvent partager le même build. Réutiliser n’importe quel serveur du même build aurait permis au raccourci Bureau de dépendre encore de la clé. Le lanceur vérifie maintenant la propriété du processus avant de déclarer la copie déjà active.

L’installateur conserve les raccourcis d’une autre copie et peut créer un nom « (2) ». Le guide demande d’utiliser le nom réellement annoncé. Un échec de création des raccourcis donne un message de succès partiel et le chemin installé, plutôt qu’un faux succès complet.

## Limites pédagogiques et suite proposée

Les scans ne sont pas authentifiés directement par la DECO ; les propositions éditoriales sont non officielles, les ambiguïtés restent visibles et les rédactions restent manuelles. Ni le nombre de questions ni un test informatique réussi ne prouvent une préparation scolaire complète.

Après la recette sur le PC destinataire, il sera utile de recueillir les difficultés réelles de l’élève, connaître son œuvre intégrale de français, comparer la progression avec son établissement et faire relire les points ambigus par un professeur. Ce sont des **propositions**, pas des tâches exécutées par cette capitalisation. La seule prochaine action retenue dans STATUS reste la recette de remise.
