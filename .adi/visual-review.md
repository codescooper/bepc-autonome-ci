# Vérification visuelle ciblée — 2026-11-01

URL : `/programme/physique-chimie/masse-et-poids-d-un-corps`. Chromium Playwright, vues 1440×1000, 768×1000, 390×1000, 320×1000. Chat ouvert, saisie remplie, boutons et texte inspectés sur captures. Pas de débordement horizontal du document ni du volet. Les captures temporaires sont dans `test-results/qwen-*.png` (ignorées par Git).

Le volet défile dans le contenu de la leçon. Les contrôles restent accessibles au clavier (ouverture par Entrée, focus visible). Aucun comparatif pixel de référence ni audit artistique global revendiqué. Lecteur d’écran, zoom système 200 %, appareil mobile physique et audit axe non exécutés.

## Pilote — 2026-11-01

Continuité visuelle : recherche, sources et historique reprennent les bordures, verts et orange de focus de l’application. Captures `test-results/pilot-{1440,768,390,320}.png` inspectées. Les sources longues se replient sans débordement ; les éléments summary s’ouvrent au clavier, les formulaires sont étiquetés et les commandes ajoutées ont une hauteur minimale de 44 px pour les boutons. Une copie réelle de la recherche avec passage ouvert est conservée dans les outputs du chat (`pilote-sources.jpg`).


## Vérifications finales du 12 novembre 2026
Check + production build passés, 25 E2E réussis contre copie ZIP extraite (54,2 s), 164 routes HTTP200 et 1809 empreintes vérifiées. Desktop/tablette/mobile inspectés ; cibles livrées Windows bureau. Annales défilables corrigées, notice de stockage hors flux/dismissible, accueil flex adapté. Capture réelle : outputs/annales-espagnol-version-windows.jpg dans le workspace de livraison. Aucun nouveau test réel de Qwen ; pas de validation pédagogique globale ni de garantie d’exhaustivité des annales. Détail : docs/livraison-0.2.md.
