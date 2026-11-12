# Développement des cours d’anglais

Rédaction originale du 12 novembre 2026. Les huit unités existantes sont conservées : Life at school, Women at work, Travelling, Fashion, City or village?, Human rights, Hygiene and health, Information and Communication Technologies.

Le module `lib/english-study-guides.ts` ajoute des explications en français, des textes ou dialogues anglais originaux, des cas grammaticaux travaillés et trois questions à choix par unité. Les huit productions écrites conservent leur identifiant et leur statut manuel, avec critères détaillés. Les anciennes affirmations génériques répétées sont remplacées par une vérification de langue liée au thème, sans changer leur identifiant. Le cours ne dépend d’aucune connexion.

## Références de langue contrôlées

Références primaires du British Council consultées le 12 novembre 2026 ; leurs exercices et textes ne sont pas reproduits. Les situations, noms et horaires du cours sont construits pour l’apprentissage, sans être présentés comme des personnes, tarifs ou trajets réels.

- [Present simple](https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple) : habitudes, troisième personne, do/does et base verbale.
- [Past simple, English grammar reference](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/past-simple) et [Past simple questions](https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/past-simple-questions) : événements passés et did suivi de la base verbale.
- [Present continuous](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-continuous) : be + forme en -ing, questions et négations.
- [Comparative and superlative adjectives](https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/comparative-superlative-adjectives) : comparatifs et than, orthographe et irréguliers.
- [Modals: permission and obligation](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-permission-obligation) : différence permission/obligation/interdiction/absence d’obligation.
- [Have to, must and should](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/have-must-should-obligation-advice) : formes modales pour obligations et conseils.

Deux anciennes adresses A1-A2 pour past simple et comparative/superlative ont échoué lors de l’ouverture directe ; les références ci-dessus ont été retrouvées dans les pages officielles actuelles. Aucune disponibilité future du service externe n’est nécessaire au contenu embarqué.

## Périmètre et limites

Les références grammaticales ne certifient pas un programme BEPC précis, un niveau individuel ni un barème officiel. Les lectures du cours apprennent à distinguer preuve et supposition : horaires de départ/arrivée, observation locale/généralisation, fichier local/lien distant. Women at work ne réserve aucun métier à un genre ; City or village? ne transforme pas une situation fictive en stéréotype. Hygiene and health travaille le vocabulaire, les affiches et les modaux sans fournir de diagnostic ou de traitement. Human rights distingue le sens des règles et des droits sans prétendre reproduire un inventaire juridique exhaustif.

`node tests/english-study.mjs` contrôle les huit raccordements, les 24 choix corrigés et leurs distracteurs, la conservation des réponses ouvertes manuelles et l’absence de validation par le seul modèle. L’oral, la rédaction complète et la pertinence d’une argumentation nécessitent encore une comparaison humaine avec les critères et les attentes du professeur.
