# Pilote local : sources, indices et historique

## Accès

Ouvrir `/pilote`, également accessible depuis l’accueil par « Pilote : sources et indices ». Trois unités du programme sont incluses :

- `/programme/physique-chimie/masse-et-poids-d-un-corps`
- `/programme/mathematiques/calcul-litteral`
- `/programme/francais/le-texte-argumentatif`

Ces liens ouvrent l’entraînement du programme, comme les pages existantes. Ils ne marquent pas les leçons guidées comme terminées. Les prérequis et `onComplete` du parcours guidé restent inchangés.

## Recherche et sources

Le corpus est extrait des objets `RichLesson` actuels, sans copie parallèle du texte : 6 sections par unité (comprendre, approfondir, mémo, exemple, erreurs, prérequis), soit 18 passages. Chaque résultat contient le texte exact, un identifiant stable `matière:leçon:section`, une empreinte de contenu et un lien vers le cours complet. Ce sont les cours locaux du projet, pas une nouvelle certification de conformité pédagogique.

La recherche utilise des mots-clés normalisés, quelques synonymes, les termes courts des formules et une pondération par rareté des termes. Les mots de demande génériques (par exemple « donne » ou « cours ») sont écartés ; « exemple » ou « propriété » pèsent moins lorsqu’un sujet précis est présent. Elle ne nécessite ni embeddings, ni serveur de recherche, ni connexion externe. Au moins un terme doit correspondre au corps du passage ; le titre seul ne suffit pas. Le périmètre peut être un cours ou les trois unités. Une question sans passage correspondant produit un résultat vide, pas une source fabriquée.

Le chat pilote reste utilisable sans modèle : il affiche alors les extraits trouvés sous « Recherche locale · sans génération ». Les questions simples sur les unités de la masse et du poids sont traitées par une règle explicite et portent le libellé « Réponse du cours · règles ». Cette règle est limitée aux unités, sans traiter les appareils de mesure ou les masses volumiques. Elle ne valide aucun exercice.

Lorsqu’une génération est demandée, jusqu’à 3 passages complets sont fournis à Qwen, dans une limite de 2 600 caractères, et affichés sous « Passages transmis à Qwen ». Les liens et identifiants viennent de l’application, pas du texte généré. L’affichage prouve quels passages ont été fournis, pas que chaque phrase générée est fidèle. Sans passage pertinent, le chat affiche un message de recherche locale et n’appelle pas Qwen. Le contexte précédent n’est réutilisé que pour certaines relances courtes explicites ; un nouveau sujet commençant par « comment » ne réutilise pas automatiquement les anciennes sources.

Pour un conseil sur un exercice, les passages proviennent de l’unité concernée, avec la référence et l’explication déjà disponibles. Les sources sont consultables dans la correction. Le modèle reste facultatif.

## Indices progressifs

Les 9 questions actuelles des trois unités disposent de 3 indices écrits pour le pilote : notion, méthode, début de démarche. Ils ne proviennent pas d’une génération. Chaque indice propose une section source. Les étapes se dévoilent après clic, restent consultables après la vérification et repartent de zéro à la question suivante ou à la reprise des exercices. Le nombre d’indices consultés accompagne la tentative ; utiliser un indice ne vaut pas une preuve de maîtrise sans aide.

## Historique local

La clé dédiée `bepc-pilot-history-v1` conserve au plus 200 tentatives, indépendamment de `bepc-progress-v2`. L’enregistrement intervient lors de la vérification par règles, avant l’attente du modèle. Un double clic ne crée pas de deuxième tentative ; redemander un conseil IA n’enregistre pas de tentative supplémentaire.

Champs enregistrés : question, réponse (limitée à 1 200 caractères dans l’historique), référence, statut par règles, point à revoir, date, nombre d’indices et identifiants des sources proposées. Les points à revoir sont des orientations issues de l’exercice ; ils ne constituent pas un diagnostic de l’élève. Pour la question du poids, une réponse contenant kg est repérée comme un point de travail sur les unités.

L’interface montre les 12 dernières réponses à revoir du périmètre. Une réussite ultérieure à la même question est signalée sans supprimer l’erreur initiale. L’export JSON contient les tentatives conservées du périmètre, y compris les réussites. L’effacement demande une confirmation et ne retire que la clé du pilote ; il préserve la progression des leçons et les autres données.

Un stockage plein, bloqué ou endommagé est signalé. Les données endommagées ne sont pas écrasées silencieusement ; les exercices restent utilisables même si leur sauvegarde échoue. Les données sont propres au profil du navigateur, pas à un compte élève : plusieurs personnes dans le même profil partagent cet historique.

## Validation et fonctionnement hors connexion

La note, le bilan et le déverrouillage restent déterminés par les règles existantes. Un conseil ou un message de Qwen ne peut pas convertir une réponse en réussite. Les reformulations non reconnues restent à confirmer ; ce pilote n’ajoute pas de grille artificiellement « validée » par le modèle.

Les recherches, indices, corrections par règles et écritures d’historique fonctionnent sans réseau une fois la page et ses scripts chargés. Le pilote ne garantit pas le redémarrage complet de l’application sans serveur local, le cache de toutes les routes, ni le chargement de Qwen hors connexion sur tout appareil. Les poids restent soumis au téléchargement volontaire et à WebGPU.

## Vérification

`npm run check` exécute les contrôles existants, le nouveau jeu de 60 cas du pilote (24 recherches, 36 réponses selon les règles), les contrôles des sources/indices et du stockage, puis TypeScript et le build. Ces cas sont des fixtures du projet, sans annotation ni certification par des enseignants.

`npm run test:e2e` comprend 18 scénarios Chromium : parcours existants, indices sur les trois unités, absence de doublon, persistance après rechargement, fonctionnement hors connexion de la page chargée, reprise réussie, export, effacement ciblé, stockage plein/endommagé, clavier et vues de 1440 à 320 px. Les scénarios ont été rejoués avec un worker (`--workers=1`) sur le poste Windows. Les captures temporaires sont ignorées par Git.

Inspiration fonctionnelle : recherche documentaire, parcours et mémoire de [DeepTutor](https://github.com/HKUDS/DeepTutor). Aucune dépendance DeepTutor, aucun backend Python et aucun code de ce projet externe n’ont été installés ou copiés.


## Observation réelle pendant la réalisation

Le vrai Qwen WebGPU a reçu les bons passages de physique, affichés dans l’interface, mais a néanmoins répondu « L’unité du poids est le kilogramme (kg) ». Cela démontre que l’ajout de sources ne garantit pas leur respect par un petit modèle. La question factuelle sur les unités est désormais prise en charge par les règles du cours, sans appel au modèle ; l’interface le distingue de la génération.

La version finale a été essayée sans modèle : elle a répondu « Le poids est une force : il se mesure en newtons (N). », avec ses sources. Une tentative réelle de démonstration « 40 kg », après un indice, a été enregistrée comme à confirmer avec une référence « 40 N » et un point à revoir sur les unités. Cette entrée vient de l’essai du pilote, pas d’une évaluation d’un élève.


Une question naturelle (« Comment développer k(a+b) ? Donne la propriété du cours. ») a d’abord révélé des passages génériques mal classés à cause du mot « donne ». Le classement a été corrigé par des mots vides de demande, une pondération des termes rares et un poids réduit des mots génériques face au sujet. Cette formulation et d’autres demandes naturelles ont été ajoutées aux tests, ainsi qu’une demande hors périmètre formulée poliment. Les cas de base restent 60 ; les garde-fous supplémentaires ne sont pas une évaluation par enseignants.


Après correction du classement, un nouvel essai réel de « Comment développer k(a+b) ? Donne la propriété du cours. » a fourni trois passages de calcul littéral (approfondir, erreurs fréquentes, exemple guidé), même depuis le chat ouvert sur la page de physique. Qwen a alors produit la bonne égalité `k(a+b) = ka + kb`. Les trois références venaient de l’application et étaient affichées avec la réponse. Cette réussite ponctuelle ne garantit pas toutes les générations.

Les captures réelles `pilote-sources.jpg`, `pilote-historique.jpg` et `pilote-qwen-sources.jpg` se trouvent dans les outputs du chat Codex. L’onglet d’essai est conservé avec le modèle chargé ; la tentative d’exercice conservée provient de cette démonstration.
