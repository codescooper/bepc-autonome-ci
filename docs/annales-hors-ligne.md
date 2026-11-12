# Annales réellement disponibles sans Internet

Préparation du 12 novembre 2026 pour une installation familiale privée. Les PDF ne sont pas suivis par Git. Ils restent soumis aux droits de leurs auteurs ; le site Fomesoutra affiche « Tous droits réservés » et aucune licence de redistribution publique n’a été identifiée. Le logiciel ne revendique ni cette licence, ni une authentification directe par la DECO. Ne pas publier ce dossier personnel sur un dépôt ou un site public.

## Préparer avant le départ

Sur le poste qui prépare l’installation, avec une connexion :

```powershell
node scripts/prepare-offline-annales.mjs
node scripts/prepare-offline-annales.mjs --verify
```

Le premier script récupère seulement les fichiers manquants du catalogue vérifié. Un fichier déjà présent doit garder l’empreinte du scan inspecté ; une copie endommagée n’est jamais remplacée silencieusement. L’application n’effectue pas ce téléchargement automatiquement pendant le travail de l’élève.

Le mode `--verify` ne fait aucune requête réseau. Il contrôle la signature PDF, la taille, l’empreinte SHA-256, la présence de chaque document et la cohérence du manifeste local. La construction du paquet doit s’arrêter si un fichier requis manque ou ne correspond plus au scan vérifié.

Les fichiers préparés sont sous `public/annales/` : dix PDF, **17 934 223 octets** au total, et `manifest.json`. Le manifeste associe l’identifiant de l’annale au chemin local, à l’empreinte, aux pages du sujet et au début du corrigé scanné lorsqu’il existe. Les liens locaux sont de la forme `/annales/ci-bepc-2025-espagnol-zone1.pdf#page=3` ; ils ne doivent pas rediriger vers un hébergeur externe en mode hors ligne.

## Contenu effectivement inspecté

- Session 2025 : huit matières déjà consultées ; sept fichiers comprennent un corrigé-barème scanné. Le sujet EDHC reste sans corrigé scanné ; il dispose désormais d’une proposition originale distincte dans `data/3e/edhc-annale-correction.json`. Les trois exercices y sont commentés avec des liens vers les cours et des modèles de justification, sans faux barème ni notation automatique.
- Espagnol 2024, zone II : deux pages de sujet, header/session/zone et exercices lus visuellement ; aucun corrigé scanné dans ce fichier.
- Espagnol 2023, zone I : deux pages de sujet, header/session/zone et exercices lus visuellement ; aucun corrigé scanné dans ce fichier. Des croix manuscrites sont présentes sur le scan ; elles ne sont pas traitées comme un barème officiel.

Les deux sujets anciens disposent d’une **proposition pédagogique originale**, distincte des scans, dans `data/3e/spanish-annales-corrections.json`. Elle contient des réponses par numéro, des explications, les pages de référence, les liens vers les leçons et un modèle de production écrite à adapter. Les points ambigus de 2024 restent explicitement à discuter : QCM 3, la chronologie d’une description générale et la formulation absolue d’un vrai/faux. Aucune note automatique n’est attribuée à ces propositions ni aux rédactions libres.

La référence RAE-ASALE sur `ir` confirme les valeurs exhortatives de `vamos` et `vayamos` : <https://www.rae.es/dpd/ir>. Le cours local contient l’explication nécessaire ; cette référence externe n’est pas requise pour travailler sans connexion.

## Vérification

`node tests/offline-annales.mjs` vérifie les garde-fous sur des données fictives identifiées comme telles, puis relit les dix PDF réellement présents sans utiliser le réseau. Il contrôle aussi les pages, les liens de cours et les statuts manuels des propositions espagnoles. Il ne certifie ni l’exhaustivité de toutes les sessions du BEPC, ni chaque ligne des corrigés republiés.

Les dossiers historiques 2013–2026 du site restent un index de navigation externe. Ils ne sont pas présentés comme présents sur le PC lorsqu’ils n’ont pas été préparés. La copie actuelle n’est donc pas une archive complète de l’histoire du BEPC.
