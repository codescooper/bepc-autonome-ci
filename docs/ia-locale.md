# IA locale : exercices et discussion

## Utiliser Qwen

1. Ouvrir `/programme/physique-chimie/masse-et-poids-d-un-corps` (ou une autre unité enrichie du programme).
2. Descendre à « Vérifie tes acquis » et cliquer « Activer Qwen (modèle portable) ». Le cache du navigateur est utilisé si les fichiers y sont disponibles ; sinon un téléchargement est nécessaire.
3. Attendre « WebGPU · Qwen2.5 0,5B q4 prêt ». Un fichier à 100 % ne signifie pas que tout le modèle est prêt.
4. Saisir une réponse à une question ouverte ou à ordonner, puis cliquer « Vérifier ma réponse ». La correction par règles et le conseil « Qwen utilisé · conseil local » sont séparés.
5. Pour discuter, ouvrir « Discuter avec Qwen », saisir une question, puis « Envoyer à Qwen ». Exemple : « Explique-moi la différence entre masse et poids. »

Dans le parcours guidé, les mêmes commandes sont proposées à l’étape « Je me teste ». Les boutons du tuteur « ? » conservent leurs explications préparées, sans génération.

## Sources affichées et garde-fous

- **Correction par règles** : correspondance de référence ou grille déterministe. Elle seule détermine le résultat et la progression.
- **Correction par règles · à confirmer** : la reformulation ne peut pas être validée automatiquement avec les critères disponibles.
- **Qwen utilisé · conseil local** : le modèle a réellement répondu et son conseil en texte a été retenu. Un avis positif du modèle ne modifie jamais la note.
- **IA native utilisée · conseil local** : conseil provenant de l’API LanguageModel, distinct de Qwen.
- **Qwen non utilisé** : modèle non activé, réponse vide, QCM, vrai/faux, numérique ou texte à compléter corrigé par règles.
- **Repli sur les règles** : génération en échec ou retour inexploitable. Le résultat déterministe est conservé, sans faux message de réussite du modèle. Après activation ou échec, le bouton « Demander un conseil à Qwen » permet une nouvelle demande sur une réponse déjà vérifiée.

Toutes les questions `short` et `order` actuelles peuvent demander un conseil, y compris sans ancienne grille et si la réponse est déjà correcte par règles. Sans grille, le modèle reçoit la question, la référence, l’explication et le contexte de la leçon ; aucune grille de notation fictive n’est créée. Les anciens critères déterministes restent disponibles.

Les doubles clics ne doivent pas enregistrer deux résultats. La saisie est figée après vérification, le passage reste bloqué pendant l’analyse et `onComplete` exige un bilan entièrement correct. Les auto-évaluations ne sont pas comptées comme correctes.

## Fonctionnement local

Le modèle reste `onnx-community/Qwen2.5-0.5B-Instruct`, via Transformers.js, WebGPU et `q4`. Aucun serveur de génération ni clé API n’est utilisé. Les réponses et messages ne sont pas envoyés à un service de génération. Le premier chargement peut télécharger les fichiers depuis les hébergeurs du modèle et du moteur ; le cache hors ligne n’est pas garanti.

Le chat et les exercices partagent la même session et leur état de chargement. Les générations sont exécutées l’une après l’autre pour éviter des appels simultanés sur la session. La discussion conserve au plus douze messages en mémoire et utilise les cinq derniers messages et un extrait du cours pour générer. Elle n’est pas sauvegardée sur disque. « Effacer la discussion » retire l’historique de l’interface ; il ne supprime pas le modèle du cache. Un rechargement complet de page demande une nouvelle activation du modèle, normalement depuis le cache si disponible.

L’avertissement ONNX sur certaines opérations exécutées sur CPU n’est pas à lui seul une preuve d’échec. Vérifier l’état « prêt » puis une réponse réelle. Un petit modèle peut se tromper ; ses conseils et sa discussion ne certifient pas la maîtrise de la leçon.

## Vérifier

- `npm run check` : intégrité et couverture pédagogiques, progression, résultats, réponses ordonnées, critères, conseils sur exercices actuels, cycle du modèle et chat simulés, build et TypeScript.
- `npm run test:e2e` : parcours existants, doubles clics, absence de déverrouillage par avis LLM, sources visibles, repli en erreur, chat au clavier et vues desktop/tablette/mobile.
- Pour réutiliser un serveur local : définir `PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000` avant les E2E. Par défaut, le serveur de test utilise le port 3100.

Les tests simulés ne chargent pas les poids de Qwen. Un essai réel WebGPU est nécessaire pour vérifier le téléchargement, la génération, la RAM, la latence et le cache de chaque appareil. Les grilles supplémentaires doivent être relues pédagogiquement ; aucun audit complet de sécurité, de performance ou d’accessibilité n’est revendiqué.


## Essai réel WebGPU — 1 novembre 2026

Test effectué dans le navigateur intégré sur `/programme/physique-chimie/masse-et-poids-d-un-corps`, avec les poids réels Qwen2.5-0.5B-Instruct q4, sans modèle simulé ni API native. Le téléchargement initial des poids a été mené à terme ; après rechargement de page, le modèle est redevenu prêt depuis le cache en une quinzaine de secondes sur cet environnement.

Discussion observée : « La masse est mesurée en kg (kilogrammes), tandis que le poids est mesuré en N (Newtons). » Une relance demandant le poids de 4 kg avec g=10 N/kg a donné 40 N.

Le premier essai de conseil structuré a échoué : le modèle a produit un JSON invalide, des champs inventés et une explication scientifiquement incorrecte. Le repli sur les règles a fonctionné. Le prompt portable a ensuite été simplifié pour demander un conseil bref en français, sans JSON ni verdict : aucun score ni critère de correction ne provient désormais de sa sortie. Les champs techniques retournés par l’adaptateur restent volontairement `uncertain`, confiance 0 et critères vides.

Après correction et réactivation réelle du modèle, une réponse élève « 40 kg » a produit le conseil affiché « M = 4 kg, g = 10 N/kg. P = 40 N. » sous « Qwen utilisé · conseil local ». Le résultat est resté « Correction à confirmer » : la réponse erronée n’a pas été comptée comme correcte. Un nouveau message de chat a ensuite reçu la réponse correcte sur les unités.

Ces observations valident l’inférence et le raccordement pour les cas testés, pas l’exactitude générale du petit modèle. La qualité du conseil reste limitée : il peut simplement redonner la référence sans expliquer précisément l’erreur. Les générations observées prennent plusieurs dizaines de secondes ; aucune mesure complète de performance ni garantie de cache sur un autre appareil n’est fournie.


Dernier essai avec la consigne générale (sans rappel de physique dans le système) : Qwen a affiché « La masse d'un objet est évaluée en kg, tandis que le poids est lié à la force en N. » Il a ensuite ajouté une explication vague et répétitive, au-delà des deux phrases demandées. Le conseil est techniquement raccordé mais sa qualité pédagogique reste limitée ; le résultat déterministe « à confirmer » est conservé. La capture finale du conseil correspond à cet essai général.

Une exécution de build simultanée aux E2E s’est interrompue dans un worker Windows (code 3221226505) après compilation et TypeScript. Une relance de `npm run check` seule a réussi ; ne pas attribuer avec certitude cet arrêt à une cause non diagnostiquée.
