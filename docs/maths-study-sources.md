# Développement des cours de mathématiques

Rédaction originale du 12 novembre 2026. Le module `lib/maths-study-guides.ts` développe treize unités : Thalès, triangle rectangle, calcul numérique, angles inscrits, vecteurs, équations/inéquations dans ℝ, pyramides/cônes, statistique, coordonnées de vecteurs, équations de droites, applications affines, systèmes dans ℝ×ℝ et racines carrées. Le pilote de calcul littéral conserve ses cinq questions et son contenu ; les douze autres modules et le cours de racines sont complétés sans modifier leurs identifiants publics.

Chaque guide précise les conditions d’application, fournit un exemple numérique résolu, des étapes concrètes, un piège supplémentaire et trois questions fermées de contrôle. Les anciennes affirmations génériques répétées des douze modules sont remplacées par une affirmation propre au chapitre, en conservant leur identifiant de question. Une unité conserve donc son lien et ses anciennes références d’historique, sans conserver une question de méthode sans rapport avec la notion.

## Sources de périmètre consultées

- [DPFC, programme éducatif de mathématiques de troisième](https://dpfc-ci.net/dpfc/programmes/maths/04.%20Prog%20%C3%89duct%20MATHS%203e%20CND%200923.pdf), source institutionnelle ivoirienne retrouvée et consultée le 12 novembre 2026. Elle permet de contrôler la présence des chapitres du référentiel ; elle ne prouve pas, à elle seule, une progression annuelle de l’établissement ou un barème de session.
- [DPFC, programme de mathématiques troisième, document de programme](https://dpfc-ci.net/wp-content/uploads/dpfc_fichiers/Programmes/prg_secondaire/Mathematiques/Maths_3e.pdf), URL institutionnelle retrouvée lors du même contrôle ; l’extraction de cette deuxième URL a échoué, elle n’est donc pas présentée comme entièrement lue. Le premier PDF de 32 pages a bien été ouvert et consulté.

Les explications, exemples et questions embarqués ont été écrits pour l’application ; les documents de référence ne sont pas reproduits. Les propriétés mathématiques sont illustrées par des données construites, pas présentées comme des questions historiques du BEPC. Les sources sont des références de contrôle ; aucun téléchargement n’est nécessaire à la lecture du cours hors ligne.

## Conditions vérifiées dans le contenu

- Thalès : alignements, ordre, correspondance et parallélisme avant la propriété ou sa réciproque.
- Pythagore : triangle rectangle pour la propriété directe ; comparaison du carré du plus grand côté pour la réciproque.
- Angles inscrits : même arc, distinction avec le petit angle au centre pris sans justification.
- Coordonnées : repère orthonormé exigé pour distance et orthogonalité ; pas de division par zéro pour une pente verticale.
- Racines : domaine réel positif ou nul, √(x²)=|x|, produits/quotients sous conditions, pas de distribution sur une somme.
- Volumes : hauteur perpendiculaire, dimensions cohérentes et unité cubique explicite.
- Statistiques : pondération par les effectifs, ordre pour la médiane et interprétation prudente des résumés.
- Équations : diviseurs non nuls, cas sans solution/tous réels, inversion du sens lors d’une multiplication ou division par un négatif.

`node tests/maths-study.mjs` contrôle le raccordement des treize guides, les 39 choix corrigés et leurs distracteurs, la conservation du pilote et l’unité du volume. Il ne constitue pas une validation de programme complet par des enseignants et ne teste pas à lui seul toutes les connaissances d’un candidat. Les démonstrations géométriques, la précision d’un tracé et les rédactions doivent encore être confrontées aux attentes du professeur.
