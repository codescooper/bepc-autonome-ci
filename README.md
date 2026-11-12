# BEPC Autonome CI — version locale Windows 0.2

Outil de révision pour la 3e en Côte d’Ivoire, configuré dans l’accueil pour espagnol LV2. Les fiches, exercices et corrections par règles fonctionnent sans Internet lorsque le serveur local est lancé. Les annales externes et le premier chargement du modèle facultatif demandent une connexion.

## Installer sur le PC de l’élève

Utiliser le ZIP Windows produit par `npm run package:windows`, l’extraire, puis double-cliquer sur **Lancer BEPC.cmd**. Aucun npm, Git, compte ou installation système n’est requis sur le PC destinataire. Voir [installation Windows](docs/installation-windows.md).

Commencer par `/bien-demarrer`, choisir une matière dans `/programme`, travailler les sources et indices dans `/pilote`, consulter `/annales`. L’interface reste à `http://127.0.0.1:3000` pour conserver la même origine de stockage.

## Limites à connaître

- 142 unités reliées à une fiche dans13matières : il s’agit d’une couverture technique, pas d’une certification pédagogique. Beaucoup de fiches sont courtes et ont peu d’exercices.
- Les mini-évaluations de maths ont5questions et leurs corrections détaillées. Elles ne constituent pas une épreuve BEPC complète.
- La sélection initiale d’annales comporte8scans2025, dont7incluent un corrigé, et27liens vers des cours. Elle n’est pas exhaustive et ne contient pas de copies PDF hors ligne. Voir [provenance](docs/annales.md).
- Qwen0,5B est expérimental et a commis des erreurs lors des essais réels. Il est facultatif, n’est pas inclus dans le ZIP et ne valide aucune réponse. Les conseils sont demandés explicitement et n’empêchent pas d’avancer.
- Les reformulations non reconnues dans une réponse ouverte restent à confirmer. La progression guidée exige des réussites vérifiées et ne prend pas l’avis du modèle comme preuve.
- Utiliser les cahiers, manuels et corrections du professeur en complément ; cette version n’est pas un substitut intégral validé à l’enseignement.

## Sauvegardes

Les résultats restent dans le profil du navigateur (pas dans le dossier installé). **Sauvegarder** exporte progression, révisions, mini-évaluations et historique du pilote. **Restaurer** contrôle le fichier puis demande une confirmation. Garder une copie avant mise à jour/changement de PC. Les sauvegardes v1 restent compatibles ; les catégories absentes ne sont pas effacées.

## Développement et contrôles

```powershell
npm install
npm run check
npm run test:e2e -- --workers=1
npm run package:windows
```

Ne pas lancer build et E2E simultanément sur cette machine. `npm run check` inclut logique pédagogique, progression, verrouillage, unités, modèle simulé, recherche locale, historique, sauvegardes et index d’annales, puis TypeScript et build Next. Les tests simulés ne prouvent pas la qualité du modèle réel.

La distribution utilise Next standalone et un runtime Node Windows embarqué. Le serveur écoute uniquement127.0.0.1. L’ancien service worker cache-first est retiré pour éviter de mélanger les versions ; le fonctionnement sans Internet repose sur le serveur local.

Aucun déploiement ni push automatique. Les documents externes restent soumis aux droits de leurs éditeurs. Les licences des dépendances sont incluses avec la distribution. Le code et les contenus originaux n’ont pas encore de licence ouverte choisie ; le dépôt ne revendique pas de droit de redistribution des annales externes.
