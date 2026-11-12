# Provenance de la sélection d’annales

Vérification du 12 novembre 2026. Pays : Côte d’Ivoire. Examen : BEPC.

## Ce qui est vérifié

`data/3e/annales-verifiees.json` référence huit fichiers de la session 2025 : mathématiques, physique-chimie, espagnol LV2, anglais LV1, SVT, histoire-géographie et EDHC en zone I ; composition française en zone III. Sept fichiers contiennent le sujet et un corrigé-barème scanné. Le fichier EDHC consulté contient uniquement le sujet.

Les huit PDF ont été ouverts et téléchargés temporairement pour lecture. Les pages du sujet et le début de chaque corrigé ont été rendus avec Poppler et examinés visuellement. L’année, la zone, la matière, la présence du corrigé et son point de départ sont donc issus des scans, pas seulement des titres du site. L’empreinte SHA-256 identifie le fichier consulté. Les renvois de cours correspondent à des thèmes effectivement visibles dans les sujets ; ils ne prouvent pas que la fiche locale couvre toutes les habiletés nécessaires.

Les scans portent un en-tête MEN/Direction des Examens et Concours. Ils sont hébergés par Fomesoutra, parfois avec un filigrane epreuvesetcorriges.com. Leur authenticité n’a pas été confirmée auprès de la DECO. La présence d’un corrigé n’équivaut pas à une nouvelle validation par un enseignant de chaque ligne du corrigé. Les transcriptions OCR automatiques, notamment les schémas, tableaux et flèches, peuvent déformer le sens : lire le scan original.

## Limites de couverture et d’accès

Cette sélection ne constitue pas toutes les annales du BEPC. Les autres années et zones, l’orthographe et d’autres épreuves ne sont pas incluses. Aucun examen futur n’est indexé. Les PDF restent sur le site source : leurs liens nécessitent une connexion et leur disponibilité peut changer. Ils ne sont pas livrés dans le paquet d’installation et ne sont pas mis en cache par l’application. Un élève peut conserver personnellement les fichiers auxquels il a légitimement accès avec la fonction d’enregistrement de son lecteur PDF, puis les lire avec un lecteur PDF local.

L’application ne republie ni texte intégral, ni corrigé, ni image de ces documents externes. Elle conserve uniquement métadonnées, liens, renvois thématiques et empreintes de vérification.

## Sources officielles distinctes des annales

- [DPFC — programmes et guides du secondaire](https://dpfc-ci.net/documents/programmes-educatifs-et-guides-dexecution/programmes-educatifs-et-guides-dexecution-du-secondaire/) : catalogue des programmes de 3e, pas une banque complète de sujets de sessions passées.
- [DPFC — formats d’évaluations](https://dpfc-ci.net/documents/format-devaluations/) : liens de formats officiels. Le PDF de mathématiques consulté indique le format en six exercices et deux heures, CPN du 27 novembre 2019 ; ce n’est pas un sujet d’une session particulière.
- [DPFC — progressions du secondaire](https://dpfc-ci.net/documents/progressions/progressions-du-secondaire/) : la page consultée présente des fichiers 2020-2021. Elle ne suffit pas à attester la progression 2026-2027.
- [Mon École à la Maison](https://ecole-ci.org/) : accès élève ou visiteur soumis à connexion ; aucune archive historique publique exhaustive n’a été vérifiée dans cet audit.
- [Fomesoutra — dossier 2025 zone I](https://www.fomesoutra.com/bepc/banque-de-sujets-du-bepc-cote-divoire/zone-1/2025/) et [zone III](https://www.fomesoutra.com/bepc/banque-de-sujets-du-bepc-cote-divoire/zone-3/2025-2) : hébergeurs des scans sélectionnés ; les URL précises sont conservées dans l’index.

## Vérification automatique

`node tests/annales.mjs` contrôle la structure, les liens de cours existants, les numéros de pages, les empreintes et le statut explicite du corrigé absent. Ce test ne revalide pas le contenu pédagogique et ne teste pas la disponibilité distante à chaque exécution.

## Navigation historique externe

Les liens des dossiers 2013 à 2026 des trois zones ont été relevés sur les trois pages de zones de Fomesoutra, soit 42 liens de navigation. Les URL sont celles du site, y compris ses suffixes : elles ne sont pas calculées en supposant une convention. Le dossier affiché « 2013 » en zone I pointe ainsi vers une URL finissant par `/2006`. Son contenu n’est pas certifié comme appartenant à 2013. Ces 42 liens donnent accès à une archive à parcourir avec une connexion ; ils ne sont pas 42 sujets supplémentaires vérifiés. Le projet ne garantit ni toutes les épreuves d’un dossier, ni tous les corrigés, ni toutes les années depuis la création du BEPC.
