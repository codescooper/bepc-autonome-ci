# Sources et limites des compléments SVT

Textes et exemples originaux écrits pour la révision de 3e, le 12 novembre 2026. Les onze unités de `lib/svt-study-guides.ts` développent les mécanismes, la lecture de documents, des exemples et trois QCM supplémentaires par unité. Les identifiants des deux questions antérieures sont conservés ; la question vrai/faux générique est remplacée par une proposition propre à la leçon.

Ces textes ne sont ni une transcription de manuels ni un conseil médical personnel. Les exemples de transfusion n’autorisent aucun acte : ils distinguent modèle de compatibilité, contrôles immunologiques, sécurité infectieuse et responsabilité des services de santé. Les situations de santé sont générales ou fictives ; aucune donnée personnelle d’élève n’est demandée.

## Références primaires consultées

- [NIDDK/NIH — Your Digestive System & How It Works](https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works) : tube digestif, sécrétions, absorption et transport. Les molécules absorbées n’empruntent pas toutes exclusivement le sang ; la lymphe intervient pour certaines.
- [NHLBI/NIH — How Blood Flows through the Heart](https://www.nhlbi.nih.gov/health/heart/blood-flow) : sens des artères et veines, circulation pulmonaire et générale, valvules. Les noms des vaisseaux ne sont pas définis par une oxygénation toujours identique.
- [OMS — Blood safety and availability](https://www.who.int/news-room/fact-sheets/detail/blood-safety-and-availability), 12 juin 2026 : organisation et contrôles de sécurité des produits sanguins, pas décision individuelle de transfusion.
- [MedlinePlus/NLM — Fetal development](https://medlineplus.gov/ency/article/002398.htm) : rencontre des gamètes dans une trompe puis implantation dans la paroi utérine ; pas de calendrier de jours garantis sans risque.
- [OMS — HIV and AIDS](https://www.who.int/news-room/fact-sheets/detail/hiv-aids), fiche consultée datée du 27 juillet 2026 : VIH distinct du sida, voies réelles et absence de transmission par contacts sociaux ordinaires, traitement et portée précise du principe de charge virale indétectable pour la transmission sexuelle. Aucune posologie, stratégie individuelle de dépistage ou diagnostic n’est donnée dans le cours.
- [OMS — Adolescent pregnancy](https://www.who.int/news-room/fact-sheets/detail/adolescent-pregnancy), 10 avril 2024 : conséquences possibles et facteurs sociaux ; ne pas transformer un risque en fatalité ou culpabilisation.
- [OMS — Family planning/contraception methods](https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception), 3 juillet 2025 : prévention de grossesse distincte de celle des IST ; les préservatifs peuvent protéger contre les deux lorsqu’ils sont correctement utilisés. Le choix d’une méthode reste du ressort d’un conseil professionnel adapté.
- [FAO — Soil degradation/restoration](https://www.fao.org/soils-portal/soil-degradation-restoration/en/) : dégradation plus large que seule érosion, distinction prévention/limitation/restauration et rôle des conditions locales.

Les références servent à vérifier les notions. Elles sont externes ; l’explication, les exemples et leurs corrections sont inclus dans le logiciel et ne nécessitent aucune connexion. Les textes n’incluent pas les statistiques épidémiologiques changeantes des fiches OMS.

## Vérification

`node tests/svt-study.mjs` contrôle les onze développements, les identifiants conservés, les réponses de QCM/vrai-faux, les distinctions entre artères/veines, digestion/absorption, grossesse/IST et les limites des modèles de transfusion. Il ne remplace pas une validation pédagogique humaine ni l’examen de toutes les habiletés du programme de l’établissement.
