# Vérification ciblée — 2026-11-01

Tests pédagogiques, garde-fous de score et de progression, appel sur question actuelle sans grille, repli du modèle, cycle du modèle simulé, retour invalide et sérialisation chat/exercices couverts par `npm test`. TypeScript et build dans `npm run check`. Dix scénarios Chromium E2E, dont source visible avec IA native simulée, échec du moteur, absence de déverrouillage LLM, clavier et vues de 1440 à 320 px.

Complément réel du 2026-11-01 : téléchargement des poids achevé et session WebGPU prête dans le navigateur intégré. Deux questions de chat ont reçu des réponses correctes sur kg/N puis 40 N pour 4 kg avec g=10. Une première demande de conseil JSON a produit un retour invalide et scientifiquement incorrect, rejeté avec repli sur les règles. Après simplification du prompt en conseil français sans score ni JSON et rechargement réel depuis le cache, le conseil sur « 40 kg » a été affiché : « M = 4 kg, g = 10 N/kg. P = 40 N. » La mauvaise réponse est restée à confirmer. Un nouveau chat a confirmé kg/N sur cette version. Aucun modèle simulé, changement de poids, appel à l’IA native ou injection de réponse pendant cet essai.

Captures réelles enregistrées dans les outputs du chat Codex : `qwen-chat-reel.jpg` et `qwen-conseil-reel.jpg`. L’onglet de test est conservé avec le modèle prêt. Le cache a servi à la réactivation observée, ce qui ne garantit pas le fonctionnement hors ligne sur un autre appareil. Les générations prennent plusieurs dizaines de secondes ; l’exactitude générale et les performances restent à évaluer.

Aucune dépendance ajoutée et aucun kit QA installé. Aucun audit complet de sécurité ou d’accessibilité. Le précédent audit npm signalait 1 vulnérabilité critique et 2 élevées dans Next.js et la chaîne Transformers.js/Sharp ; cette évolution ne corrige pas ces dépendances et ne constitue pas une validation de déploiement. Tests et captures concernent le développement local.


Dernier conseil réel avec prompt indépendant de la matière : distinction kg/N correcte, puis suite vague et répétitive. Le texte ne respecte pas toujours la consigne de deux phrases. C’est une limite observée du modèle, pas une validation générale de sa qualité pédagogique. La dernière capture du conseil a été remplacée par celle de cet essai. Un build lancé simultanément aux E2E a subi un arrêt natif Windows 3221226505 après TypeScript ; la relance seule a réussi.

## Pilote trois unités — 2026-11-01

`npm run check` réussi avec le nouveau jeu de 60 cas (24 recherches + 36 réponses), vérification des 18 passages, couverture des neuf questions par indices et protection du stockage. Les 17 scénarios E2E passent en Chromium avec un worker : persistance, double clic, trois unités, hors connexion après chargement, export et effacement préservant la progression, erreurs de stockage, clavier et vues desktop/tablette/mobile. Un premier échec de sélecteur de test (deux régions status) a été corrigé en ciblant la recherche ; pas de remplacement de référence visuelle aveugle.

Captures 1440×1000, 768×1000, 390×1000 et 320×1000 inspectées pour le pilote. Pas de débordement horizontal du document ni du panneau de recherche. Lecteur d’écran, zoom système 200 %, appareils physiques et évaluation pédagogique par enseignants non exécutés. Les 60 cas sont des fixtures du projet, pas un benchmark enseignant.

La recherche et les indices n’appellent aucun service externe. Le test hors connexion concerne la page déjà chargée, pas une certification PWA de toutes les routes. Le profil navigateur partagé conserve un historique partagé ; la progression reste sur sa clé existante. La qualité générale de Qwen et les vulnérabilités de dépendances déjà signalées restent des limites, sans validation d’un déploiement public.


Complément final du pilote : 18 scénarios E2E réussis. Le chat est utilisable sans modèle. Un essai réel Qwen avec des passages corrects de physique a néanmoins produit une unité erronée ; la présence de sources n’est pas présentée comme preuve de véracité. Une règle ciblée répond désormais aux questions simples d’unités avec le libellé distinct « Réponse du cours · règles », sans appel IA ni modification de progression. Cette réponse correcte, les sources et l’enregistrement d’un essai « 40 kg » avec un indice ont été vérifiés dans le navigateur réel. Le garde-fou reste ciblé ; la fiabilité générale des générations libres de Qwen n’est pas certifiée.


Le classement a été affiné après un essai de question naturelle qui sélectionnait des passages génériques : exclusion des verbes de demande, pondération des termes rares et réduction du poids des mots génériques face au sujet. Régressions ajoutées pour la formulation complète et le changement de sujet. Nouvel essai réel : les trois passages transmis sont de calcul littéral et Qwen produit `k(a+b) = ka + kb`. Les captures réelles sont dans les outputs du chat (`pilote-sources.jpg`, `pilote-historique.jpg`, `pilote-qwen-sources.jpg`). La qualité générale des réponses du modèle reste non certifiée ; les règles seules déterminent les résultats d’exercice.

Vérification finale après correction du classement : `npm run check` réussi (tests, TypeScript et build), puis `npm run test:e2e -- --workers=1` réussi avec 18/18 scénarios. Les tests incluent la question naturelle complète et le chat local par règles. Manifest et lockfile cohérents ; aucune nouvelle dépendance. Les seuls fichiers de sorties temporaires restent ignorés par Git. Les modifications de code sont locales, sans push.


## 2026-11-12 — installation familiale CI, espagnol
Demande utilisateur : finaliser pour sa sœur ; ajouter annales/corrigés/cours. Évolution ciblée conservant la direction existante. Audit : fiches courtes, mini-test non équivalent BEPC complet, Qwen erroné en calcul. Livraison installable à vérifier, sans certification pédagogique ni exhaustivité historique. Régressions : règles immédiates, conseil facultatif, unités, sauvegarde générale validée incluant historique. Résultats finaux consignés après exécution.


## Vérifications finales du 12 novembre 2026
Check + production build passés, 25 E2E réussis contre copie ZIP extraite (54,2 s), 164 routes HTTP200 et 1809 empreintes vérifiées. Desktop/tablette/mobile inspectés ; cibles livrées Windows bureau. Annales défilables corrigées, notice de stockage hors flux/dismissible, accueil flex adapté. Capture réelle : outputs/annales-espagnol-version-windows.jpg dans le workspace de livraison. Aucun nouveau test réel de Qwen ; pas de validation pédagogique globale ni de garantie d’exhaustivité des annales. Détail : docs/livraison-0.2.md.


## 12novembre2026 — suite hors ligne
Autorisation : poursuivre cours/annales/corrigés pour un usage principal, prioritéespagnol et sans Internet. Évolution ciblée de la direction existante : documents locaux avec présence vérifiée, propositions éditoriales distinctes, cours développés, sujet espagnol original et sauvegarde. Les sources publiques restent référencées ; PDF privés exclus deGit. Validation finale à consigner après tests de copie extraite.


## Horsligne0.3 — contrôles finaux12novembre2026
96unitésciblées/519questions,10PDF réels vérifiés,7barèmesscannés+3propositionsmanuelles. Checkofflineobligatoire et buildpassés.31E2Epassés contre ZIPextrait ; panneauquotidien5étapes corrigé après revuevisuelle, rebuild et retestciblé3formats passés. ZIPfinal :1866empreintes,169routes200,10PDFactualSHA, processuslancement/arrêt/redémarrage passés. Capturesaccueilmobile, entraînementespagnol1440/768/390 et annales768inspectées, contrôlemanuelgustar+annaleespagnole. Lecteurd’écran et PCélève non testés. Stockage surDviajonctionoutputs après ENOSPC ; aucun nettoyage destructif. Voir docs/livraison-0.3.md.

## 13 novembre 2026 — remise USB et autonomie

Évolution ciblée, même direction : guide HTML indépendant du serveur, en étapes numérotées, installation pour le compte Windows et trois raccourcis explicites. Les détails techniques restent dans la documentation de préparation ; l’élève suit installation, révision, sauvegarde et aide. Review indépendante : succès partiel de raccourcis, noms avec suffixes et architecture clarifiés avant construction finale. Bureau Chrome, 768×1000 et 390×900 inspectés ; navigation par ancre et ouverture d’une rubrique avec Entrée vérifiées, focus visible, pas de débordement horizontal aux deux petites largeurs. Capture réelle `guide-installation.jpg` incluse dans la livraison USB.

Tests pédagogiques avec PDF obligatoires réussis ; installateur testé avec copies/collisions/corruption/accents, puis vraie copie de 1 871 fichiers. Vérification du ZIP : 169 pages et dix PDF exacts. Défaut d’accents PowerShell détecté en lancement réel, corrigé et retesté sur nouvelle archive. Aucune refonte, nouvelle dépendance ou intervention sur le Bureau réel. Pas de certification globale d’accessibilité ; lecteur d’écran, PC de l’élève, clé physique et Wi-Fi physiquement coupé non testés. Détails et empreinte dans `docs/livraison-usb-guidee.md`.

## 14 novembre 2026 — bibliothèque Skill Nova

Évolution ciblée de la direction existante : 227 recueils gratuits + 8 archives de bac dans un catalogue privé, filtre troisième par défaut, sources distinctes, renvois thématiques et avertissement explicite sur les corrigés payants. Aucun questionnaire propriétaire copié dans la notation. Index utilisable depuis fichier local ou serveur, sans stockage ni service externe. Check/TypeScript/build et 35 E2E réussis contre copie ZIP extraite ; 2 110 empreintes, 170 routes et 245 PDF locaux vérifiés. Installation réelle de la copie incluse contrôlée, avec nom accentué et Bureau isolé.

Chrome : recherche Thalès, lien vers la leçon, focus clavier visible, desktop courant et formats 768×1000 / 390×900 inspectés sans débordement horizontal. Échantillon PDF Thalès pages 3/7 rendu et lisible ; 235 PDF structurés lus, sans relecture pédagogique exhaustive. Pas de lecteur d’écran ou appareil élève testé, ni de nouvelle inférence Qwen. Capture et rapports : outputs/Skill-Nova-2026-11-14 ; détails `docs/livraison-0.3.1-skillnova.md`.
