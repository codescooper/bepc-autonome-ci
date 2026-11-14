# Ressources Skill Nova — collecte du 14 novembre 2026

## Ce qui est ajouté

Le catalogue public du site propose des ressources gratuites et payantes. Cette préparation conserve uniquement les PDF d’exercices marqués gratuits et les archives PDF en téléchargement libre ; aucun achat, inscription, accès à un espace privé ou téléchargement de corrigé payant n’a été effectué.

La collecte contient **235 PDF / 115 159 547 octets** :

| Classe | Recueils d’exercices gratuits |
|---|---:|
| Sixième | 23 |
| Cinquième | 21 |
| Quatrième | 25 |
| Troisième | 33 |
| Seconde | 28 |
| Première | 41 |
| Terminale | 56 |
| Total exercices | 227 |

Huit autres PDF sont des collections de sujets de **baccalauréat** de plusieurs pays, dont Côte d’Ivoire. Ils ne constituent pas de nouvelles annales du BEPC. Leur présence ne modifie pas le catalogue de dix annales BEPC déjà installé.

Les 33 fiches de troisième comprennent 18 mathématiques, huit physique et sept chimie. Les rapprochements thématiques vers les unités locales sont dans `data/3e/skillnova-links.json` : 20 directs, 11 partiels et deux compléments sans leçon dédiée. Ils ne constituent pas une certification de conformité au programme ivoirien ou un corrigé des exercices.

## Pour l’élève

Accueil → **Ressources Skill Nova**. Le filtre commence en troisième. Choisir la matière ou un mot comme « Thalès », puis **Ouvrir le PDF local**. Les renvois **Revoir le cours** permettent de reprendre la notion dans BEPC Autonome, lancé à l’adresse habituelle `http://127.0.0.1:3000/`.

La bibliothèque peut aussi être ouverte par son fichier `app/public/ressources-skillnova/index.html` dans le dossier installé, sans serveur. Les PDF et le manifeste JavaScript doivent rester à côté, avec leurs sous-dossiers. Les liens vers les cours demandent que BEPC soit lancé ; les liens Source demandent Internet.

**Les corrigés détaillés Skill Nova sont généralement payants et ne sont pas inclus.** Les boutons « Voir le corrigé » à l’intérieur des PDF peuvent ouvrir une page de vente en ligne. Les cours locaux aident à travailler la notion ; ils ne sont pas présentés comme les réponses exactes à ces recueils. Traiter sur cahier et comparer avec un professeur.

## Provenance et périmètre

- [Exercices publics](https://skill-nova.academy/exercices/) : PDF proposés par la page et son catalogue public, directement liés au stockage Firebase de Skill Nova.
- [Sujets publics](https://skill-nova.academy/sujets/) : huit archives de bac proposées en téléchargement libre lors de la collecte.
- [Mentions légales](https://skill-nova.academy/mentions-legales/) : contenus propriétaires ; supports destinés à un usage personnel, sans licence générale de redistribution publique identifiée.

Ces copies restent réservées à l’usage familial privé demandé pour cette installation. Les PDF, URL de téléchargement et manifestes générés sont ignorés par Git. Le programme ne revendique pas leur propriété ni une licence de republication. Aucun texte de cours HTML, QCM web non exportable, vidéo ou corrigé premium n’est transformé en contenu du dépôt. Les fichiers conservent leurs marques et liens d’origine.

Le site classe certaines cartes d’achat de corrigés à prix numérique zéro ; leur type est `lien` et leur destination est une boutique. La collecte n’utilise pas seulement le prix : elle exige `type=pdf`, `prix=0` et, pour les exercices, un titre « GRATUITS ». Elle ne suit pas les destinations d’achat.

## Préparer et vérifier une autre copie

```powershell
npm run prepare:skillnova
npm run verify:skillnova
```

La préparation nécessite `curl` sur le poste de préparation ; aucun outil supplémentaire n’est demandé à l’élève. Les instantanés du catalogue public sont conservés dans `ressources-privees/skill-nova/`. La commande `--refresh` actualise explicitement ces métadonnées ; elle ne remplace pas silencieusement un PDF existant différent. Une copie inconnue ou altérée est conservée et signalée.

Le téléchargement est limité à trois fichiers simultanés, 64 Mio par fichier et 1 Gio pour cette sélection. Il vérifie HTTPS, hôte/bucket permis, noms de fichiers, signature PDF, taille et empreinte. Le manifeste garde la provenance et le SHA-256 ; son index JavaScript est généré avec échappement pour éviter qu’un titre devienne du code HTML.

`--verify` ne fait aucune requête réseau. Il contrôle que la collecte est complète, que chaque PDF correspond à son empreinte et que l’index est identique au manifeste attendu. Les fichiers partiels ou étrangers ne sont pas inclus lors de la construction Windows.

Pour imposer la collection lors d’une nouvelle livraison :

```powershell
node scripts/build-windows.mjs --usb --with-skillnova --output 'C:\Livraisons-BEPC'
```

Les contrôles de production, E2E et de copie réellement extraite doivent aussi être exécutés avant remise. La vérification technique ne remplace pas une relecture pédagogique de chacun des exercices et de leurs figures.
