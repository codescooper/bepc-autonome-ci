# Synthèse, demandes et preuves

Périmètre : messages accessibles dans ce chat, éléments de continuité disponibles, état local du dépôt et rapports conservés. La conversation ChatGPT référencée et ses anciennes pièces jointes n’ont pas été relues intégralement pendant cette capitalisation. Les notes ne prétendent pas reconstituer des échanges absents.

## But du projet

Préparer une élève de troisième au BEPC de Côte d’Ivoire, option espagnol, sur un PC Windows et principalement sans connexion. L’utilisateur souhaite en faire son outil principal de révision et a demandé les cours, des annales, leurs corrections et les liens vers les leçons.

Le souhait d’accéder à tous les BEPC historiques demeure plus large que la livraison : **dix documents sont installés**, pas toutes les sessions, zones et années existantes. La progression doit être comparée à celle de son établissement ; la présence d’un cours ne constitue pas une certification pédagogique.

## Fil du travail accessible

| Étape | Demande et résultat connu | Nature de la preuve |
|---|---|---|
| 1er novembre : fusion | Réconcilier les évaluations locales et l’IA portable distante sans perdre la progression. Fusion enregistrée dans `17dda9a`, parents `267b33e` et `c52fded`. | Historique Git relu aujourd’hui ; contexte de demande dans la conversation accessible. |
| Modèle local | Relier Qwen aux exercices, au chat et aux conseils, afficher la provenance du résultat et empêcher la notation par LLM seul. | Code et rapports ; essais réels précédents rapportés, sans nouvelle inférence pendant cette capitalisation. |
| Pilote de tutorat | Après une demande d’inspiration DeepTutor : recherche dans les cours, sources, indices progressifs et historique sur trois unités. | Code du pilote et rapports de tests ; aucune installation complète de DeepTutor n’est démontrée. |
| 12 novembre : préparation familiale | Développer les matières ciblées, l’espagnol, les annales et corrections utilisables hors ligne. Commits `dcf4fbd` puis `ffa954a`. | Git, code, catalogues et `docs/livraison-0.3.md` relus. |
| 13 novembre : remise USB | Simplifier pour une élève non technique : guide HTML, installateur et trois raccourcis. Commit `48c1197`. | Git et scripts relus ; rapports de copie extraits relus aujourd’hui. |
| Capitalisation actuelle | Créer une base de connaissances locale et une copie Obsidian ; conserver les limites et une prochaine action. | Nouveaux documents, contrôles d’intégrité et de liens de cette tâche. |

Les dates des commits reflètent leur enregistrement, pas nécessairement le début de chaque échange. Les noms d’archives et champs `packagedAt` utilisent UTC ; le journal Git affiche ici Europe/Paris. Par exemple `00:05:05Z` correspond à 01:05:05 à Paris le 13 novembre. Les rapports plus anciens peuvent dire « serveur laissé actif » : c’est l’état à leur date, pas une vérification de son activité actuelle.

## Contenu effectivement livré

Le rapport 0.3 décrit **96 unités développées et 519 questions dans huit matières ciblées** : mathématiques, français, physique-chimie, SVT, histoire-géographie, anglais, EDHC et espagnol. Le référentiel technique contient 142 unités sur 13 matières ; 46 unités complémentaires restent plus synthétiques. Ces totaux ont été contrôlés dans les tests historiques, sans nouveau recalcul pédagogique dans cette tâche.

L’espagnol comporte sept cours, 72 questions encadrées et sept productions personnelles. Un sujet original distinct des annales comprend 20 questions fermées et une rédaction guidée. La rédaction demeure à relire selon des critères ; elle n’est pas validée par un modèle.

La bibliothèque privée comprend huit PDF de 2025, plus espagnol 2024 zone II et 2023 zone I. Sept PDF incluent un corrigé scanné. Les trois autres sujets disposent de propositions originales non officielles : espagnol 2023/2024 et EDHC 2025. Les points ambigus sont signalés et ne reçoivent pas un faux verdict certain. Les 42 dossiers historiques externes ne font pas partie des PDF installés.

## Registre des contrôles

| Contrôle | Résultat | Statut de preuve |
|---|---|---|
| Lecture AGENTS, scripts, documentation, Git | Branche `integration-ia-locale`, dernier commit `48c1197`; trois fichiers non suivis préexistants laissés intacts : `AGENTS.md`, `CLAUDE.md`, `tatus --short`. | Lu aujourd’hui. |
| Empreinte du ZIP USB final | `a49c59000ac4ea6acb5cf24609de85937a9abd83bec3730e88a21d9f91baf779`. | Recalcul SHA-256 exécuté aujourd’hui, conforme au rapport. |
| `version.json` du paquet | 0.3.0, `usb-1`, Node v24.16.0, x64, build `zoxkJjt4MXppN0T--WO2s`. | Fichier relu aujourd’hui. |
| `npm run check` et build 0.3 | Réussite rapportée avec documents privés requis. | Historique du 12 novembre ; non réexécuté ici. |
| 31 scénarios E2E | Réussite sur une copie ZIP, puis retest ciblé après correction d’affichage mobile. | Historique 0.3 ; ce total n’est pas une nouvelle campagne de l’édition USB. |
| Tests pédagogiques et installateur USB | Réussite des tests avec PDF requis ; copie, accents, collisions, corruption et vrais raccourcis. | Historique du 13 novembre, rapport relu. |
| ZIP USB extrait | 1 871 empreintes, 169 pages HTTP 200, dix PDF exacts, lancement/arrêt/redémarrage. | `verification-paquet.json` relu aujourd’hui, terminé à `2026-11-13T00:14:47.814Z`. |
| Installation réelle dans un autre dossier | Copie vers `PC élève`, protection contre l’autre copie et double lancement réussis ; dix PDF servis. | `verification-installation.json` relu, terminé à `2026-11-13T00:15:34.794Z`. |
| Essai sur le PC de l’élève, clé retirée, réseau coupé physiquement | Pas de preuve d’exécution. | À faire ; c’est la prochaine action. |
| Nouveaux tests fonctionnels pendant cette capitalisation | Aucun. | Non exécuté volontairement : tâche de documentation. |

Les tests de logique vérifient des conditions choisies dans le projet. Ils ne garantissent ni l’absence universelle de défaut, ni l’exactitude de toutes les corrections republiées, ni la fiabilité générale de Qwen.

## Demandes et limites à garder visibles

- Le modèle a été réellement essayé auparavant, mais a aussi donné un mauvais calcul ; la règle locale conserve l’autorité sur les résultats.
- Les poids Qwen ne sont pas transportés dans le ZIP ni dans la sauvegarde des progrès. Leur présence sur le navigateur du PC de préparation ne prouve rien sur celui de l’élève.
- Les scans proviennent d’un site de republication, avec leur provenance conservée ; leur authenticité n’a pas été confirmée directement auprès de la DECO. Les copies sont familiales privées et exclues de Git.
- Le titre de l’œuvre intégrale de français étudiée dans sa classe reste inconnu.
- Aucun push n’a été effectué dans le travail accessible. Cette capitalisation n’en effectue pas, ne crée pas de commit et ne valide pas un déploiement.

Les détails techniques des résultats historiques restent dans `docs/livraison-0.3.md` et `docs/livraison-usb-guidee.md` ; ils sont conservés pour éviter de réécrire leur portée après coup.
