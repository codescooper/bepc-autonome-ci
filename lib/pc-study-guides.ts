// Original study material; sources and scope: docs/physics-sources.md
export const pcStudyGuides = {
  "masse-et-poids-d-un-corps": {
    "sections": [
      "GRANDEURS ET MESURES\nLa masse m caractérise l’inertie d’un corps. Elle se mesure avec une balance, en kilogrammes (kg). Le poids est la force d’attraction exercée par un astre sur ce corps ; il se mesure avec un dynamomètre, en newtons (N). Sa direction est verticale et son sens est dirigé vers le centre de l’astre. La valeur de g dépend du lieu : la masse reste la même quand le lieu change, le poids peut changer.",
      "UTILISER LA RELATION\nP = m × g ; m = P ÷ g ; g = P ÷ m. Avec m en kg et g en N/kg, le produit donne P en N. Ne remplace pas g par 10 automatiquement : utilise la valeur donnée par l’énoncé. Avant le calcul, convertis les grammes en kilogrammes : 750 g = 0,750 kg. Une courbe représentant P en fonction de m est une droite passant par l’origine lorsque g est constant ; son coefficient est g.",
      "MÉTHODE ET CONTRÔLE\nÉcris la relation avec les lettres, remplace par les valeurs converties, calcule et écris l’unité. Exemple : pour m = 0,750 kg et g = 10 N/kg, P = 7,5 N. Si le même objet est placé dans un lieu où g = 1,6 N/kg, son poids vaut 1,2 N et sa masse reste 0,750 kg. Un résultat exprimé en kg ne peut pas être le résultat demandé pour un poids."
    ],
    "workedSteps": [
      "Données : m = 4 kg et g = 10 N/kg. On cherche le poids P.",
      "La masse est déjà en kg ; aucune conversion n’est nécessaire.",
      "Relation : P = m × g.",
      "Application : P = 4 × 10 = 40 N.",
      "Interpréter et contrôler : 40 N est la valeur du poids. N/kg multiplié par kg donne N ; 400 N serait dix fois trop grand."
    ],
    "questions": []
  },
  "les-forces": {
    "sections": [
      "DÉCRIRE UNE ACTION MÉCANIQUE\nDéfinis d’abord le système étudié : par exemple le ballon, et non le joueur et le ballon ensemble. Une action de contact nécessite un contact entre les objets ; l’action gravitationnelle agit à distance. Une force peut modifier le mouvement ou déformer un corps. Elle n’est pas une réserve de mouvement contenue dans l’objet.",
      "REPRÉSENTER UNE FORCE\nUn vecteur force est défini par son point d’application, sa direction (droite d’action), son sens et son intensité. Une force horizontale peut être dirigée vers la droite ou vers la gauche : même direction, sens différents. L’intensité se mesure en newtons avec un dynamomètre. Pour un schéma à l’échelle 1 cm pour 2 N, une force de 6 N se représente par une flèche longue de 3 cm.",
      "PASSER DU TEXTE AU SCHÉMA\nRepère où l’action s’exerce, trace sa droite d’action, place la pointe dans le sens indiqué puis applique l’échelle. Le poids d’un objet se représente au centre de gravité G, verticalement vers le bas. La longueur dessinée ne vaut pas directement l’intensité : elle dépend de l’échelle choisie."
    ],
    "workedSteps": [
      "On étudie un ballon tiré horizontalement vers la droite par un fil.",
      "Point d’application : point où le fil est fixé au ballon.",
      "Direction : horizontale ; sens : vers la droite.",
      "Pour une intensité de 6 N et une échelle de 2 N/cm : longueur = 6 ÷ 2 = 3 cm."
    ],
    "questions": [
      {
        "prompt": "À 2 N par centimètre, quelle longueur représente 8 N ?",
        "options": [
          "4 cm",
          "16 cm",
          "8 N"
        ],
        "answer": "4 cm",
        "explanation": "Longueur = intensité ÷ intensité représentée par 1 cm = 8 ÷ 2 = 4 cm."
      },
      {
        "prompt": "Deux flèches horizontales, une vers la gauche et une vers la droite, ont…",
        "options": [
          "la même direction et des sens opposés",
          "des directions différentes",
          "la même intensité nécessairement"
        ],
        "answer": "la même direction et des sens opposés",
        "explanation": "La direction décrit la droite, le sens décrit l’orientation sur cette droite."
      },
      {
        "prompt": "Quel instrument mesure l’intensité d’une force ?",
        "options": [
          "Un dynamomètre",
          "Une balance graduée en kg",
          "Un voltmètre"
        ],
        "answer": "Un dynamomètre",
        "explanation": "Le dynamomètre est gradué en unités de force, généralement en newtons."
      }
    ]
  },
  "equilibre-d-un-solide-soumis-a-deux-forces": {
    "sections": [
      "LES TROIS CONDITIONS\nDans le modèle d’un solide soumis uniquement à deux forces et en équilibre, les forces ont la même droite d’action, des sens opposés et la même intensité. Des forces parallèles de même intensité mais de droites différentes peuvent faire tourner le solide : elles ne suffisent pas pour cet équilibre.",
      "OBJET SUSPENDU IMMOBILE\nUne boule suspendue par un fil est soumise à son poids, vers le bas, et à la tension du fil, vers le haut. Si elle est immobile et que seules ces deux actions sont prises en compte, la tension vaut le poids. Pour une masse de 0,2 kg avec g = 10 N/kg : P = 2 N et T = 2 N. Les forces se compensent ; aucune des deux ne disparaît.",
      "JUSTIFIER UNE RÉPONSE\nN’écris pas seulement « elles sont égales ». Nomme les deux forces, leurs points d’application puis vérifie les trois conditions. Le mot équilibre est lié au système étudié et au modèle retenu : l’énoncé doit préciser les actions prises en compte."
    ],
    "workedSteps": [
      "Système : boule suspendue immobile, masse 200 g.",
      "Conversion : m = 0,200 kg.",
      "Poids : P = 0,200 × 10 = 2 N, vertical vers le bas.",
      "Équilibre à deux forces : tension verticale vers le haut, de même droite et de valeur 2 N."
    ],
    "questions": [
      {
        "prompt": "Une boule de 300 g est immobile sous un fil ; g = 10 N/kg. Tension ?",
        "options": [
          "3 N",
          "3000 N",
          "0 N"
        ],
        "answer": "3 N",
        "explanation": "m = 0,300 kg ; P = 3 N. L’équilibre impose T = P."
      },
      {
        "prompt": "Deux forces de même intensité mais dont les droites d’action sont décalées garantissent-elles cet équilibre ?",
        "options": [
          "Non",
          "Oui"
        ],
        "answer": "Non",
        "explanation": "La même droite d’action est indispensable dans le modèle à deux forces."
      },
      {
        "prompt": "Quand deux forces se compensent sur un objet immobile…",
        "options": [
          "elles restent présentes",
          "elles n’existent plus",
          "leur unité devient le kg"
        ],
        "answer": "elles restent présentes",
        "explanation": "Une résultante nulle ne signifie pas absence de forces."
      }
    ]
  },
  "travail-et-puissance-mecaniques": {
    "sections": [
      "LE TRAVAIL D’UNE FORCE\nPour une force constante parallèle au déplacement, le travail moteur vaut W = F × d, avec F en N, d en m et W en joules (J). Si la force est opposée au déplacement, le travail est résistant et négatif avec la convention algébrique. Une force perpendiculaire au déplacement ne réalise pas de travail dans ce modèle. Identifie donc la direction et le sens avant d’appliquer la formule simplifiée.",
      "LA PUISSANCE\nLa puissance moyenne est P = W ÷ t, avec W en J, t en s et P en watts (W). L’unité watt et la lettre W du travail ne désignent pas la même chose. Deux machines réalisant le même travail peuvent avoir des puissances différentes : celle qui le fait en moins de temps est la plus puissante.",
      "EXEMPLE ET UNITÉS\nUne force de 30 N entraîne un déplacement de 4 m dans son sens : W = 120 J. En 6 s, la puissance moyenne vaut 20 W. Si la durée vaut 2 min, convertis-la d’abord en 120 s. Écrire « puissance = 120 J » confond la grandeur et son unité."
    ],
    "workedSteps": [
      "Force parallèle au déplacement : F = 30 N ; distance d = 4 m.",
      "Travail moteur : W = F × d = 30 × 4 = 120 J.",
      "Durée t = 6 s : puissance P = W ÷ t = 120 ÷ 6 = 20 W.",
      "Le travail est une énergie transférée, la puissance un rythme de transfert."
    ],
    "questions": [
      {
        "prompt": "Force de 5 N et déplacement de 3 m dans son sens : travail ?",
        "options": [
          "15 J",
          "15 W",
          "1,67 J"
        ],
        "answer": "15 J",
        "explanation": "W = Fd = 5 × 3 = 15 J."
      },
      {
        "prompt": "600 J sont transférés en 2 minutes : puissance moyenne ?",
        "options": [
          "5 W",
          "300 W",
          "1200 W"
        ],
        "answer": "5 W",
        "explanation": "2 min = 120 s, donc P = 600 ÷ 120 = 5 W."
      },
      {
        "prompt": "Pour le même travail, une durée divisée par deux donne une puissance…",
        "options": [
          "multipliée par deux",
          "divisée par deux",
          "inchangée"
        ],
        "answer": "multipliée par deux",
        "explanation": "P = W/t : diminuer t augmente la puissance à travail fixé."
      }
    ]
  },
  "energie-mecanique": {
    "sections": [
      "LES FORMES D’ÉNERGIE\nDans le modèle usuel près de la surface terrestre, l’énergie cinétique est Ec = ½mv², avec m en kg, v en m/s et Ec en J. L’énergie potentielle de pesanteur est Ep = mgh ; la hauteur h est mesurée par rapport à un niveau de référence choisi, auquel Ep est nulle. L’énergie mécanique est Em = Ec + Ep.",
      "CHUTE ET CONSERVATION\nLors d’une chute sans frottements, Ep diminue tandis que Ec augmente ; Em se conserve. La conservation n’est pas automatique dans toute situation : les frottements peuvent transférer une partie de l’énergie mécanique vers l’environnement sous forme thermique. L’énergie totale ne disparaît pas.",
      "EXEMPLE CHIFFRÉ\nUne balle de 0,5 kg est immobile à 2 m au-dessus du niveau choisi. Avec g = 10 N/kg, Ep = 10 J et Ec = 0 J. Sans pertes, lorsqu’elle atteint ce niveau, Ep = 0 J et Ec = 10 J. Si la vitesse est doublée à masse fixée, Ec est multipliée par quatre car la vitesse est au carré."
    ],
    "workedSteps": [
      "Choisir le sol comme niveau Ep = 0.",
      "Au départ : m = 0,5 kg ; h = 2 m ; v = 0.",
      "Ep = 0,5 × 10 × 2 = 10 J ; Ec = 0 J ; Em = 10 J.",
      "Sans frottements, Em reste 10 J pendant la chute."
    ],
    "questions": [
      {
        "prompt": "Une masse de 2 kg a une vitesse de 3 m/s. Ec vaut…",
        "options": [
          "9 J",
          "6 J",
          "18 J"
        ],
        "answer": "9 J",
        "explanation": "Ec = ½ × 2 × 3² = 9 J."
      },
      {
        "prompt": "Sans frottements, pendant une chute…",
        "options": [
          "Ep diminue et Ec augmente",
          "Ec et Ep diminuent toutes deux",
          "Em augmente nécessairement"
        ],
        "answer": "Ep diminue et Ec augmente",
        "explanation": "L’énergie potentielle se transforme en énergie cinétique ; la somme est constante."
      },
      {
        "prompt": "À masse constante, doubler v multiplie Ec par…",
        "options": [
          "4",
          "2",
          "8"
        ],
        "answer": "4",
        "explanation": "Ec dépend de v² : (2v)² = 4v²."
      }
    ]
  },
  "electrolyse-et-synthese-de-l-eau": {
    "sections": [
      "DÉCOMPOSER ET IDENTIFIER\nL’électrolyse utilise l’énergie électrique pour décomposer de l’eau dans un montage adapté. Du dihydrogène H₂ apparaît à la cathode et du dioxygène O₂ à l’anode. Le volume de dihydrogène est le double de celui de dioxygène quand les gaz sont comparés dans les mêmes conditions de température et de pression.",
      "CONSERVER LES ATOMES\nL’équation de décomposition est 2 H₂O → 2 H₂ + O₂. Pour la synthèse : 2 H₂ + O₂ → 2 H₂O. Les coefficients multiplient des molécules entières ; on ne change pas les indices des formules pour équilibrer. On compte quatre atomes H et deux atomes O de chaque côté.",
      "EXPLOITER LES VOLUMES\nSi 30 mL de H₂ sont recueillis, le volume correspondant de O₂ est 15 mL. Dans la réaction inverse, 20 mL de H₂ nécessitent 10 mL de O₂ si les conditions sont identiques. Les gaz peuvent former un mélange dangereux : ce cours est un exercice de raisonnement et ne demande aucune expérience à domicile."
    ],
    "workedSteps": [
      "Identifier les gaz : H₂ et O₂.",
      "Écrire 2 H₂O → 2 H₂ + O₂ puis compter les atomes.",
      "Rapport volumique : V(H₂) = 2 × V(O₂).",
      "Pour 40 mL de H₂ : V(O₂) = 40 ÷ 2 = 20 mL."
    ],
    "questions": [
      {
        "prompt": "À température et pression identiques, 24 mL de H₂ correspondent à…",
        "options": [
          "12 mL de O₂",
          "48 mL de O₂",
          "24 mL de O₂"
        ],
        "answer": "12 mL de O₂",
        "explanation": "Le volume H₂ est le double du volume O₂."
      },
      {
        "prompt": "Quelle équation conserve les atomes lors de la synthèse ?",
        "options": [
          "2 H₂ + O₂ → 2 H₂O",
          "H₂ + O₂ → H₂O",
          "H₂ + O → H₂O₂"
        ],
        "answer": "2 H₂ + O₂ → 2 H₂O",
        "explanation": "Chaque membre contient quatre H et deux O."
      },
      {
        "prompt": "Pour équilibrer une équation, on modifie…",
        "options": [
          "les coefficients devant les formules",
          "les indices des formules",
          "les noms des éléments"
        ],
        "answer": "les coefficients devant les formules",
        "explanation": "Modifier H₂O en H₂O₂ changerait l’espèce chimique."
      }
    ]
  },
  "les-alcanes": {
    "sections": [
      "RECONNAÎTRE UN ALCANE\nLes alcanes à chaîne ouverte sont des hydrocarbures saturés : ils ne contiennent que C et H avec des liaisons simples. Leur formule générale est CnH2n+2. Les premiers sont le méthane CH₄, l’éthane C₂H₆, le propane C₃H₈ et le butane C₄H₁₀. La formule générale ne s’applique pas à tous les hydrocarbures ni aux alcanes cycliques.",
      "COMBUSTION COMPLÈTE\nUne combustion complète utilise suffisamment de dioxygène et produit du dioxyde de carbone et de l’eau. Pour le méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. On conserve le nombre d’atomes C, puis H, puis O. Le dioxygène est le comburant ; l’alcane est le combustible.",
      "COMBUSTION INCOMPLÈTE\nSi l’apport de dioxygène est insuffisant, du carbone et du monoxyde de carbone peuvent se former. Le monoxyde de carbone est toxique ; on ne réalise pas de combustion domestique pour vérifier ces notions. À l’examen, précise si le bilan demandé est celui d’une combustion complète avant de choisir les produits."
    ],
    "workedSteps": [
      "Pour n = 3 : nombre d’atomes H = 2 × 3 + 2 = 8 ; formule C₃H₈.",
      "Combustion du propane : commencer C₃H₈ + O₂ → CO₂ + H₂O.",
      "Équilibrer C : 3 CO₂ ; puis H : 4 H₂O.",
      "Il faut 10 atomes O, donc 5 O₂ : C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O."
    ],
    "questions": [
      {
        "prompt": "Un alcane à chaîne ouverte contient quatre atomes C. Sa formule est…",
        "options": [
          "C₄H₁₀",
          "C₄H₈",
          "C₄H₄"
        ],
        "answer": "C₄H₁₀",
        "explanation": "2 × 4 + 2 = 10 atomes H."
      },
      {
        "prompt": "Lors d’une combustion complète d’alcane, les produits sont…",
        "options": [
          "CO₂ et H₂O",
          "C et H₂ uniquement",
          "H₂ et O₂"
        ],
        "answer": "CO₂ et H₂O",
        "explanation": "Un excès suffisant de dioxygène conduit au dioxyde de carbone et à l’eau."
      },
      {
        "prompt": "Dans CH₄ + 2 O₂ → CO₂ + 2 H₂O, le comburant est…",
        "options": [
          "O₂",
          "CH₄",
          "CO₂"
        ],
        "answer": "O₂",
        "explanation": "Le dioxygène permet la combustion ; le méthane est le combustible."
      }
    ]
  },
  "les-lentilles": {
    "sections": [
      "REPÈRES ET RAYONS\nPour une lentille mince convergente, repère l’axe optique, le centre O et les foyers F et F′. Un rayon parallèle à l’axe ressort en passant par F′ ; un rayon passant par O n’est pas dévié dans ce modèle ; un rayon passant par F ressort parallèle à l’axe. Deux rayons issus d’un même point de l’objet permettent de construire son image.",
      "DISTANCE FOCALE ET VERGENCE\nLa distance focale d’une convergente est positive. Sa vergence C est l’inverse de la distance focale exprimée en mètres : C = 1/f′. Son unité est la dioptrie (m⁻¹). Une distance de 25 cm doit devenir 0,25 m avant le calcul : C = 4 dioptries. Ce C n’est pas une puissance en watts.",
      "NATURE DE L’IMAGE\nPour une convergente, un objet placé au-delà du foyer peut donner une image réelle, renversée, projetable sur un écran. Un objet entre le foyer et la lentille donne une image virtuelle, droite, vue à travers la lentille. La nature et la taille de l’image dépendent de la position de l’objet : toutes les images d’une convergente ne sont pas identiques."
    ],
    "workedSteps": [
      "Donnée : lentille convergente, distance focale 20 cm.",
      "Conversion : f′ = 0,20 m.",
      "Relation : C = 1/f′ = 1 ÷ 0,20 = +5 dioptries.",
      "Pour construire une image, partir du même point objet et tracer deux rayons remarquables."
    ],
    "questions": [
      {
        "prompt": "Une convergente a f′ = 50 cm. Sa vergence est…",
        "options": [
          "+2 dioptries",
          "+0,02 dioptrie",
          "+50 dioptries"
        ],
        "answer": "+2 dioptries",
        "explanation": "50 cm = 0,50 m ; C = 1/0,50 = 2 m⁻¹."
      },
      {
        "prompt": "Un rayon passant par le centre optique O d’une lentille mince…",
        "options": [
          "n’est pas dévié dans le modèle",
          "passe toujours par F′",
          "s’arrête dans la lentille"
        ],
        "answer": "n’est pas dévié dans le modèle",
        "explanation": "C’est l’un des rayons remarquables employés dans la construction."
      },
      {
        "prompt": "Une image réelle peut…",
        "options": [
          "être recueillie sur un écran",
          "être uniquement vue par prolongement de rayons",
          "toujours être droite"
        ],
        "answer": "être recueillie sur un écran",
        "explanation": "Les rayons se rencontrent effectivement au niveau de l’image réelle."
      }
    ]
  },
  "les-defauts-de-l-oeil-et-leurs-corrections": {
    "sections": [
      "ŒIL ET RÉTINE\nDans un modèle simplifié, le cristallin et les milieux transparents jouent le rôle d’un système convergent. La rétine reçoit l’image. Pour voir nettement, l’image doit se former sur la rétine. L’accommodation modifie la convergence du cristallin pour la vision à différentes distances.",
      "CORRIGER LES DEUX DÉFAUTS ÉTUDIÉS\nUn œil myope voit mal de loin : sans correction, l’image d’un objet éloigné se forme en avant de la rétine. Une lentille divergente diminue la convergence globale et permet de repousser l’image sur la rétine. Un œil hypermétrope insuffisamment accommodé forme l’image derrière la rétine ; une lentille convergente aide à la ramener sur la rétine.",
      "LIRE UNE VERGENCE\nUne lentille convergente a une vergence positive ; une divergente a une vergence négative. Une correction −2 dioptries correspond donc au type utilisé pour la myopie dans le modèle étudié. Ne choisis pas une correction à partir d’un symptôme personnel : ces exemples servent uniquement au raisonnement de cours."
    ],
    "workedSteps": [
      "Identifier le défaut : myopie, image d’un objet éloigné en avant de la rétine.",
      "Pour diminuer la convergence globale : choisir une lentille divergente.",
      "Une vergence négative correspond à cette lentille divergente.",
      "Vérifier dans le schéma corrigé que l’image tombe sur la rétine."
    ],
    "questions": [
      {
        "prompt": "Un œil myope non corrigé forme l’image d’un objet éloigné…",
        "options": [
          "en avant de la rétine",
          "derrière la rétine",
          "nécessairement sur la rétine"
        ],
        "answer": "en avant de la rétine",
        "explanation": "Le système est trop convergent pour cette situation ; on corrige avec une divergente."
      },
      {
        "prompt": "Une vergence négative caractérise une lentille…",
        "options": [
          "divergente",
          "convergente",
          "sans effet optique"
        ],
        "answer": "divergente",
        "explanation": "C et f′ sont négatifs pour une divergente avec la convention utilisée."
      },
      {
        "prompt": "L’hypermétropie se corrige, dans le modèle du cours, avec une lentille…",
        "options": [
          "convergente",
          "divergente",
          "opaque"
        ],
        "answer": "convergente",
        "explanation": "La correction augmente la convergence pour former l’image sur la rétine."
      }
    ]
  },
  "oxydation-des-corps-purs-simples": {
    "sections": [
      "LE MODÈLE ÉTUDIÉ\nDans cette unité, une oxydation par le dioxygène forme un oxyde. Par exemple, le magnésium réagit avec O₂ pour former l’oxyde de magnésium MgO. Une combustion est une réaction rapide ; une oxydation peut aussi être lente, comme certaines corrosions. Ne conclus pas à l’absence d’oxydation uniquement parce qu’il n’y a pas de flamme.",
      "ÉCRIRE ET ÉQUILIBRER\nLe bilan qualitatif donne les noms des espèces. L’équation chimique emploie leurs formules puis des coefficients : 2 Mg + O₂ → 2 MgO. Deux atomes Mg et deux atomes O figurent de chaque côté. Le coefficient 2 devant MgO multiplie Mg et O ; il ne change pas la composition de l’oxyde.",
      "INTERPRÉTER UNE MESURE\nDans un système fermé, la masse totale se conserve. La masse d’un métal oxydé peut augmenter parce que de l’oxygène lui a été ajouté. Cela ne crée pas de matière : il faut inclure le dioxygène consommé dans le système étudié. La présence d’une flamme, une variation de couleur ou une variation de masse doivent être interprétées avec le bilan."
    ],
    "workedSteps": [
      "Bilan : magnésium + dioxygène → oxyde de magnésium.",
      "Formules : Mg + O₂ → MgO.",
      "Équilibrer l’oxygène : placer 2 devant MgO.",
      "Équilibrer le magnésium : 2 Mg + O₂ → 2 MgO."
    ],
    "questions": [
      {
        "prompt": "Quelle équation est équilibrée ?",
        "options": [
          "2 Mg + O₂ → 2 MgO",
          "Mg + O₂ → MgO",
          "Mg + O → MgO₂"
        ],
        "answer": "2 Mg + O₂ → 2 MgO",
        "explanation": "On compte deux Mg et deux O dans chaque membre."
      },
      {
        "prompt": "La masse d’un métal peut augmenter à l’oxydation parce que…",
        "options": [
          "il se combine avec de l’oxygène",
          "la masse apparaît sans réactif",
          "le métal ne se transforme pas"
        ],
        "answer": "il se combine avec de l’oxygène",
        "explanation": "Il faut prendre en compte la masse du dioxygène consommé."
      },
      {
        "prompt": "Une oxydation est-elle nécessairement accompagnée d’une flamme ?",
        "options": [
          "Non",
          "Oui"
        ],
        "answer": "Non",
        "explanation": "Une oxydation peut être lente, sans flamme visible."
      }
    ]
  },
  "reduction-des-oxydes": {
    "sections": [
      "RETRAIT D’OXYGÈNE DANS LE MODÈLE DU COURS\nLa réduction d’un oxyde retire l’oxygène qui était combiné à un autre élément. Un réducteur capte cet oxygène ; il est alors oxydé. Les deux transformations se produisent ensemble. Ce modèle fondé sur l’oxygène convient aux exemples de cette unité ; le mot réduction n’y désigne pas une simple diminution de masse ou de volume.",
      "EXEMPLE CUIVRE ET CARBONE\nLors du bilan donnant du dioxyde de carbone, 2 CuO + C → 2 Cu + CO₂. CuO est l’oxyde réduit ; C est le réducteur et il s’oxyde. Il y a deux Cu, un C et deux O de chaque côté. Le cuivre n’était pas absent au départ : il était combiné dans CuO.",
      "MÉTHODE\nRepère les espèces qui perdent ou gagnent l’oxygène, puis nomme oxyde réduit, réducteur et produits. Les produits dépendent de la réaction donnée : n’invente pas un produit seulement parce qu’un exemple précédent le contenait. Le chauffage et les gaz de ces transformations exigent un laboratoire encadré ; aucun montage domestique n’est demandé."
    ],
    "workedSteps": [
      "Équation étudiée : 2 CuO + C → 2 Cu + CO₂.",
      "CuO perd son oxygène : il est réduit en cuivre.",
      "Le carbone gagne de l’oxygène : il est oxydé, et joue le rôle de réducteur.",
      "Contrôler les atomes : Cu 2/2, O 2/2, C 1/1."
    ],
    "questions": [
      {
        "prompt": "Dans 2 CuO + C → 2 Cu + CO₂, le réducteur est…",
        "options": [
          "C",
          "CuO",
          "CO₂"
        ],
        "answer": "C",
        "explanation": "Le carbone capte l’oxygène de l’oxyde de cuivre."
      },
      {
        "prompt": "L’espèce réduite dans cette équation est…",
        "options": [
          "CuO",
          "C",
          "CO₂"
        ],
        "answer": "CuO",
        "explanation": "CuO perd l’oxygène et donne du cuivre."
      },
      {
        "prompt": "L’équation 2 CuO + C → 2 Cu + CO₂ conserve-t-elle les atomes ?",
        "options": [
          "Oui",
          "Non"
        ],
        "answer": "Oui",
        "explanation": "Deux Cu, deux O et un C dans chaque membre."
      }
    ]
  },
  "solutions-acides-basiques-et-neutres": {
    "sections": [
      "LIRE LE pH\nDans le cadre des solutions aqueuses étudiées autour de la température ambiante, pH < 7 indique une solution acide, pH = 7 une solution neutre et pH > 7 une solution basique. Le pH est sans unité. On l’estime avec du papier pH ou on le mesure au pH-mètre. La couleur d’une solution, à elle seule, n’en donne pas le pH.",
      "COMPARER ET DILUER\nPlus le pH est petit, plus le caractère acide est marqué dans ce cadre. Deux solutions de pH 2 et 5 sont toutes deux acides ; pH 2 est la plus acide. La dilution par l’eau d’une solution acide fait généralement augmenter son pH vers 7 ; celle d’une base le fait diminuer vers 7. Diluer ne signifie pas que le pH change instantanément de côté.",
      "RÉPONDRE À UNE QUESTION\nLis la valeur, compare-la à 7 puis conclus en une phrase : « 11 > 7, donc la solution est basique ». Le pH n’est pas une masse ni un volume. Ne goûte jamais un produit pour identifier son caractère chimique et ne mélange pas des produits domestiques ; les exercices se traitent sur les données fournies."
    ],
    "workedSteps": [
      "Valeur lue : pH = 3.",
      "Comparer : 3 < 7.",
      "Conclusion : la solution est acide.",
      "Après une dilution, un pH de 5 serait plus proche de la neutralité tout en restant acide."
    ],
    "questions": [
      {
        "prompt": "pH = 9 : la solution est…",
        "options": [
          "basique",
          "acide",
          "neutre"
        ],
        "answer": "basique",
        "explanation": "9 est supérieur à 7."
      },
      {
        "prompt": "Comparer pH 2 et pH 5 : la plus acide est celle de…",
        "options": [
          "pH 2",
          "pH 5",
          "pH identique"
        ],
        "answer": "pH 2",
        "explanation": "Dans le cadre étudié, le pH le plus petit correspond au caractère acide le plus marqué."
      },
      {
        "prompt": "La dilution d’une solution acide par l’eau conduit généralement son pH…",
        "options": [
          "vers 7",
          "vers 0",
          "nécessairement au-dessus de 14"
        ],
        "answer": "vers 7",
        "explanation": "Le pH augmente généralement en s’approchant de la neutralité."
      }
    ]
  },
  "puissance-et-energie-electriques": {
    "sections": [
      "IDENTIFIER LES GRANDEURS\nLa puissance électrique P représente un rythme de transfert d’énergie ; elle s’exprime en watts. L’énergie E consommée pendant une durée t, à puissance constante, vaut E = P × t. Si P est en W et t en secondes, E est en J. Si P est en kW et t en heures, E est en kWh.",
      "CONVERTIR ET CALCULER\n1 kW = 1000 W ; 1 h = 3600 s ; 1 kWh = 3 600 000 J. Un appareil de 1000 W fonctionnant pendant 30 min utilise 1 kW × 0,5 h = 0,5 kWh. Ne multiplie pas directement des watts par un nombre de minutes pour annoncer un résultat en kWh.",
      "COÛT ET UTILISATION\nLe coût de l’énergie, hors frais fixes et taxes, est énergie en kWh × tarif par kWh. Exemple fictif : 6 kWh à 100 F CFA/kWh donnent 600 F CFA ; ce tarif est seulement une donnée d’exercice. Pour un appareil résistif à courant continu dans les conditions de l’énoncé, P = U × I. N’étends pas sans précaution cette formule simplifiée à tous les appareils alternatifs."
    ],
    "workedSteps": [
      "Appareil P = 2 kW ; durée t = 3 h.",
      "Les unités kW et h conviennent pour une énergie en kWh.",
      "E = P × t = 2 × 3 = 6 kWh.",
      "À un tarif fictif de 100 F CFA/kWh, coût = 6 × 100 = 600 F CFA hors frais fixes."
    ],
    "questions": [
      {
        "prompt": "1000 W pendant 30 minutes correspondent à…",
        "options": [
          "0,5 kWh",
          "30 kWh",
          "500 kWh"
        ],
        "answer": "0,5 kWh",
        "explanation": "1000 W = 1 kW et 30 min = 0,5 h ; E = 0,5 kWh."
      },
      {
        "prompt": "1 kWh vaut…",
        "options": [
          "3 600 000 J",
          "3600 J",
          "1000 J"
        ],
        "answer": "3 600 000 J",
        "explanation": "1000 W × 3600 s = 3 600 000 J."
      },
      {
        "prompt": "À tarif fictif constant de 100 F CFA/kWh, 2 kWh coûtent, hors frais…",
        "options": [
          "200 F CFA",
          "50 F CFA",
          "20 F CFA"
        ],
        "answer": "200 F CFA",
        "explanation": "Coût = énergie × tarif = 2 × 100 = 200 F CFA."
      }
    ]
  },
  "le-conducteur-ohmique": {
    "sections": [
      "LOI D’OHM\nPour un conducteur ohmique dans les conditions de fonctionnement étudiées, U = R × I. U est la tension en volts, I l’intensité en ampères et R la résistance en ohms (Ω). On en déduit I = U/R et R = U/I pour I non nul. Cette relation décrit le dipôle étudié ; tous les dipôles ne sont pas ohmiques.",
      "MESURER ET EXPLOITER UN GRAPHIQUE\nLe voltmètre se branche en dérivation aux bornes du dipôle ; l’ampèremètre se branche en série. Pour un conducteur ohmique, la représentation de U en fonction de I est une droite passant par l’origine. Sa pente donne R si les axes sont exprimés en volts et ampères. Il faut tenir compte des échelles du graphique.",
      "CONVERSIONS ET CONTRÔLE\n200 mA = 0,200 A. Pour R = 30 Ω, U = 30 × 0,200 = 6 V. Pour U = 12 V et R = 60 Ω, I = 12/60 = 0,2 A. À résistance constante, doubler la tension double l’intensité. Une intensité trop grande peut chauffer le conducteur : on travaille sur l’énoncé, pas sur le secteur domestique."
    ],
    "workedSteps": [
      "Données : R = 10 Ω ; I = 2 A.",
      "Relation : U = R × I.",
      "U = 10 × 2 = 20 V.",
      "Si I était en mA, il faudrait la convertir avant ce calcul."
    ],
    "questions": [
      {
        "prompt": "R = 30 Ω et I = 200 mA. U = ?",
        "options": [
          "6 V",
          "6000 V",
          "0,006 V"
        ],
        "answer": "6 V",
        "explanation": "200 mA = 0,200 A ; U = 30 × 0,200 = 6 V."
      },
      {
        "prompt": "Le voltmètre se branche…",
        "options": [
          "en dérivation",
          "en série uniquement",
          "sans contact au dipôle"
        ],
        "answer": "en dérivation",
        "explanation": "Il mesure la tension entre les deux bornes du dipôle."
      },
      {
        "prompt": "Un graphique U en fonction de I pour un conducteur ohmique est…",
        "options": [
          "une droite passant par l’origine",
          "toujours une courbe horizontale",
          "une droite sans relation avec R"
        ],
        "answer": "une droite passant par l’origine",
        "explanation": "U et I sont proportionnels ; le coefficient U/I est R."
      }
    ]
  }
};
