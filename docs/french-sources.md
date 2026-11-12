# Français : contenus originaux et contrôle des règles

Les17guides de `lib/french-study-guides.ts` développent lecture, oral, argumentation, article, résumé et langue. Chaque guide contient trois développements, une démarche concrète et des exemples originaux ; les16unités hors pilote ajoutent trois questions fermées avec explications, soit48questions. Les identifiants des deux premières questions sont conservés. Leurs énoncés vrai/faux sont rendus spécifiques au cours ; le pilote «Le texte argumentatif» conserve ses deux questions.

Les microtextes, dialogues, articles fictifs et histoire de Mariam sont écrits pour ce projet. Le collège des Acacias et ses événements sont fictifs. Aucun extrait d’œuvre sous droits n’est intégré. La méthode d’œuvre intégrale ne remplace pas la lecture du livre prescrit par l’établissement.

Règles délicates vérifiées le12novembre2026 dans des ressources linguistiques primaires :

- [OQLF : tout employé comme adverbe](https://vitrinelinguistique.oqlf.gouv.qc.ca/22907/la-grammaire/ladverbe/tout-employe-comme-adverbe) : exception d’accord devant un adjectif féminin commençant par consonne ou h aspiré ; distinction avec féminin commençant par voyelle/h muet.
- [Portail linguistique du Canada : participe passé avec avoir](https://nos-langues.canada.ca/fr/cles-de-la-redaction/participe-passe-avec-avoir) : rôle du complément direct et de sa position, cas particuliers.
- [OQLF : participe passé suivi d’un infinitif](https://vitrinelinguistique.oqlf.gouv.qc.ca/21859/la-grammaire/le-verbe/accord-du-participe-passe/avec-lauxiliaire-avoir/accord-du-participe-passe-suivi-dun-infinitif) : nécessité d’une analyse de la construction, absence de règle unique appliquée aveuglément.
- [CCDMD : le résumé](https://ameliofrancais.ccdmd.qc.ca/storage/amelioration-du-francais/ressources/1696430880-Genres_10Leresume_V2.pdf) : progression et liens logiques du texte source à préserver. Le résumé proposé dans l’application porte uniquement sur un texte original.

Les explications restent locales, utilisables sans accès à ces liens. Les sources ne constituent pas une validation complète par des enseignants ivoiriens, ni une attestation d’exhaustivité des habiletés évaluées au BEPC. Les conventions particulières de la consigne et du professeur priment pour un travail demandé.

Contrôle : `node tests/french-study.mjs` vérifie17guides,48questions fermées, exceptions grammaticales, exemples de résumé et contrats du pilote.
