// Original study material; sources: docs/french-sources.md
export type FrenchStudyGuide={sections:string[];workedSteps:string[];questions:{prompt:string;options:string[];answer:string;explanation:string}[];checkpoint:{prompt:string;answer:string;explanation:string}};
export const frenchStudyGuides:Record<string,FrenchStudyGuide> = {
  "le-dialogue-oral": {
    "sections": [
      "SITUATION ET INTENTION\nIdentifie les personnes, leur relation et le but de l’échange : demander une information, négocier une organisation ou exprimer un désaccord. On ne s’adresse pas exactement de la même façon à une amie et à la responsable d’une bibliothèque. Un dialogue comporte des tours de parole liés : la réponse tient compte de la question ou de l’idée précédente.",
      "ÉCOUTER ET RELANCER\nUne question fermée appelle souvent oui, non ou une information précise ; une question ouverte laisse développer une réponse. Reformuler vérifie la compréhension : «Si je comprends bien, tu proposes mercredi». Demander une précision est plus utile que faire semblant d’avoir compris. On peut exprimer un désaccord sans interrompre ni attaquer : «Je comprends ton idée, mais ce jour-là…».",
      "EXEMPLE ORIGINAL\n«Bonjour madame, la bibliothèque sera-t-elle ouverte mercredi ? — Oui, de 14 h à 17 h. — Merci. Peut-on y travailler en groupe ? — Oui, à condition de parler doucement». Chaque intervention apporte une information utile. Une salutation ouvre l’échange, la demande précise son objet et la conclusion vérifie la prochaine action. À l’oral, articule, adapte le volume de ta voix et laisse le temps de répondre."
    ],
    "workedSteps": [
      "Identifier la relation : une élève demande un horaire à une adulte.",
      "Employer le vouvoiement et poser la question sur l’horaire.",
      "Écouter puis demander une précision utile sur le travail en groupe.",
      "Reformuler l’information et remercier."
    ],
    "questions": [
      {
        "prompt": "Quelle réplique demande une précision sans attaque ?",
        "options": [
          "Peux-tu préciser ce que tu proposes ?",
          "Tu ne comprends jamais rien !",
          "Je parle, donc tais-toi."
        ],
        "answer": "Peux-tu préciser ce que tu proposes ?",
        "explanation": "La première formule examine la proposition sans juger la personne."
      },
      {
        "prompt": "Quelle question laisse développer une proposition ?",
        "options": [
          "Comment organiserais-tu la séance ?",
          "Es-tu Awa ?",
          "La séance commence-t-elle à 14 h ?"
        ],
        "answer": "Comment organiserais-tu la séance ?",
        "explanation": "La première question est ouverte ; les autres appellent une information brève."
      },
      {
        "prompt": "Pourquoi reformuler une proposition ?",
        "options": [
          "Pour vérifier sa compréhension",
          "Pour inventer une autre opinion",
          "Pour éviter toute réponse"
        ],
        "answer": "Pour vérifier sa compréhension",
        "explanation": "La reformulation doit reprendre fidèlement le sens et permet de corriger un malentendu."
      }
    ],
    "checkpoint": {
      "prompt": "Un dialogue cohérent tient compte des interventions précédentes.",
      "answer": "Vrai",
      "explanation": "La réponse se construit en relation avec ce qui vient d’être dit."
    }
  },
  "l-expose-oral": {
    "sections": [
      "PRÉPARER LE CONTENU\nDélimite le sujet et le public : présenter comment économiser l’eau au collège n’est pas raconter toute l’histoire de l’eau. Relève deux ou trois idées essentielles et vérifie leur origine. Une observation personnelle doit être présentée comme telle ; un chiffre ou une citation demande une source identifiable. Ne transforme pas une hypothèse en fait établi.",
      "ORGANISER LE PLAN\nL’introduction présente le sujet, explique son intérêt et annonce le parcours. Le développement traite les idées dans un ordre logique avec des exemples. La conclusion reprend l’essentiel et peut proposer une action ou une question. Exemple original : repérer les robinets laissés ouverts, présenter des gestes utiles puis expliquer le rôle de chacun. Les transitions aident l’auditeur à suivre.",
      "PARLER POUR ÊTRE COMPRIS\nPrépare une fiche de mots-clés plutôt qu’un texte à lire intégralement. Entraîne-toi à voix haute en respectant la durée donnée ; supprime les détails secondaires si nécessaire. Regarde le public, parle assez fort et marque des pauses. Une image doit être expliquée, pas seulement montrée. Si tu ne connais pas une réponse, reconnais la limite et propose de vérifier au lieu d’inventer."
    ],
    "workedSteps": [
      "Sujet : les gestes limitant le gaspillage d’eau au collège.",
      "Introduction : annoncer deux axes, observer puis agir.",
      "Développement : expliquer chaque geste avec un exemple concret.",
      "Conclusion : rappeler l’action retenue et préparer les questions du public."
    ],
    "questions": [
      {
        "prompt": "Quel rôle joue l’introduction ?",
        "options": [
          "Présenter le sujet et annoncer le parcours",
          "Ajouter un détail sans rapport",
          "Remplacer tous les arguments"
        ],
        "answer": "Présenter le sujet et annoncer le parcours",
        "explanation": "Elle donne des repères avant les explications."
      },
      {
        "prompt": "Quel support aide à parler sans tout lire ?",
        "options": [
          "Une fiche de mots-clés",
          "Un texte copié et incompris",
          "Des chiffres sans source"
        ],
        "answer": "Une fiche de mots-clés",
        "explanation": "Les mots-clés rappellent le plan tout en laissant reformuler."
      },
      {
        "prompt": "Que faire face à une question dont on ignore la réponse ?",
        "options": [
          "Reconnaître la limite et vérifier",
          "Inventer une réponse sûre",
          "Accuser le public"
        ],
        "answer": "Reconnaître la limite et vérifier",
        "explanation": "Reconnaître une limite protège la fiabilité de l’exposé."
      }
    ],
    "checkpoint": {
      "prompt": "Un chiffre utilisé dans un exposé n’a jamais besoin d’être vérifié.",
      "answer": "Faux",
      "explanation": "Il faut en connaître l’origine et le sens."
    }
  },
  "le-debat": {
    "sections": [
      "POSITION, ARGUMENT ET EXEMPLE\nLe débat porte sur une question pouvant recevoir plusieurs réponses argumentées. Une opinion est une prise de position ; un argument donne une raison de l’adopter. «Je préfère travailler en groupe» est une opinion. «Le groupe permet de comparer les méthodes» donne une raison. Un exemple décrit un cas concret illustrant cette raison ; il ne prouve pas toujours une règle générale.",
      "RÉPONDRE À UNE OBJECTION\nNote l’objection avant de répondre. Une concession reconnaît un point recevable : «Certes, le groupe peut être bruyant». On peut poursuivre : «mais des rôles et une durée précise aident à organiser les échanges». Réfuter consiste à montrer pourquoi une idée est discutable avec des raisons, pas à insulter son auteur. Une affirmation contraire sans justification ne suffit pas.",
      "PARTICIPER À UN ÉCHANGE ORGANISÉ\nPrépare ta thèse, deux arguments distincts et leurs exemples. Respecte les tours de parole. Reprends fidèlement le point de vue opposé avant de le discuter. Ne transforme pas un témoignage isolé en preuve universelle. À la fin, récapitule ta position et les précisions apportées par le débat : on peut rester en désaccord tout en comprenant mieux les raisons de chacun."
    ],
    "workedSteps": [
      "Question : faut-il organiser des séances de travail en groupe ?",
      "Position : oui, pour certaines activités bien organisées.",
      "Raison : comparer les méthodes aide à repérer des erreurs ; exemple : confronter deux calculs.",
      "Objection : risque de bruit ; réponse : définir des rôles et une durée."
    ],
    "questions": [
      {
        "prompt": "Quelle phrase donne une raison ?",
        "options": [
          "Le groupe permet de comparer les méthodes.",
          "Moi, j’aime le groupe.",
          "Le groupe, voilà !"
        ],
        "answer": "Le groupe permet de comparer les méthodes.",
        "explanation": "La première explique l’intérêt du groupe : elle joue le rôle d’argument."
      },
      {
        "prompt": "Que marque «Certes…, mais…» ici ?",
        "options": [
          "Une concession suivie d’une réponse",
          "Une attaque personnelle obligatoire",
          "Une absence de position"
        ],
        "answer": "Une concession suivie d’une réponse",
        "explanation": "On reconnaît un point avant de nuancer ou de maintenir sa position."
      },
      {
        "prompt": "Quelle réponse respecte le débat ?",
        "options": [
          "Je conteste cette idée parce que…",
          "Ton avis est faux car tu es stupide.",
          "Je refuse de t’écouter."
        ],
        "answer": "Je conteste cette idée parce que…",
        "explanation": "La première porte sur l’idée et annonce une justification."
      }
    ],
    "checkpoint": {
      "prompt": "Réfuter une idée exige d’attaquer la personne qui la défend.",
      "answer": "Faux",
      "explanation": "Une attaque personnelle ne réfute pas l’argument."
    }
  },
  "oeuvre-integrale": {
    "sections": [
      "LIRE L’ENSEMBLE\nRelie le début, les transformations et la fin de l’œuvre. Repère titre, auteur, genre et organisation, puis tiens un carnet : personnages, lieux, événements et questions. Les œuvres étudiées dépendent de l’établissement. Cette méthode et l’histoire originale d’exemple ne remplacent pas la lecture du livre prescrit par ton professeur.",
      "RÉSUMER ET INTERPRÉTER\nLe résumé retient les événements essentiels. L’analyse examine comment le texte construit un personnage ou un thème. L’auteur est la personne réelle qui écrit ; le narrateur est la voix qui raconte dans le récit. Ils ne se confondent pas automatiquement. Justifie une interprétation par des indices précis ; un jugement personnel sans lien avec le texte ne suffit pas.",
      "EXEMPLE ORIGINAL\nMariam garde pour elle un cahier trouvé dans la cour. Elle découvre qu’il contient les notes d’une camarade absente. Elle hésite, puis le remet à la responsable de classe. Ce dernier geste permet d’interpréter une évolution vers la responsabilité ; il faut citer le geste, et non inventer une scène où elle rend de l’argent. Pour un livre entier, confronte plusieurs passages avant de conclure sur un thème. Distingue ce que le texte dit explicitement de ce que tu en déduis."
    ],
    "workedSteps": [
      "Situation initiale : Mariam garde le cahier trouvé.",
      "Changement : elle comprend à qui les notes peuvent être utiles.",
      "Décision : elle remet le cahier à une responsable.",
      "Justifier l’idée de responsabilité par ce geste précis."
    ],
    "questions": [
      {
        "prompt": "Quel indice justifie l’évolution de Mariam ?",
        "options": [
          "Elle remet le cahier à la responsable.",
          "Elle reçoit une récompense non mentionnée.",
          "Elle voyage, sans indication du texte."
        ],
        "answer": "Elle remet le cahier à la responsable.",
        "explanation": "Un indice doit être réellement présent, pas imaginé."
      },
      {
        "prompt": "Qui est le narrateur ?",
        "options": [
          "La voix qui raconte le récit",
          "Toujours l’auteur réel",
          "Toujours le plus jeune personnage"
        ],
        "answer": "La voix qui raconte le récit",
        "explanation": "La voix narrative peut différer de la personne réelle qui écrit."
      },
      {
        "prompt": "Que noter dans un carnet de lecture utile ?",
        "options": [
          "Des événements et indices avec leurs repères",
          "Seulement le nombre de pages",
          "Un avis sans exemple"
        ],
        "answer": "Des événements et indices avec leurs repères",
        "explanation": "Les repères permettent de revenir au passage pour justifier l’analyse."
      }
    ],
    "checkpoint": {
      "prompt": "Auteur et narrateur sont toujours la même personne.",
      "answer": "Faux",
      "explanation": "Une voix fictive peut raconter une histoire écrite par un auteur réel."
    }
  },
  "texte-argumentatif-lecture": {
    "sections": [
      "REPÉRER LE SENS GLOBAL\nLe thème est ce dont on parle ; la thèse est ce que l’auteur affirme à ce sujet. Un thème, comme la lecture, peut recevoir des positions différentes. Cherche la position défendue dans l’ensemble du texte, sans prendre un exemple pour la thèse. Une thèse opposée peut être citée pour être discutée, non pour être approuvée.",
      "TEXTE ORIGINAL ET ANALYSE\n«Le collège devrait réserver un moment à la lecture libre. D’abord, chacun pourrait choisir un texte adapté à ses intérêts. Par exemple, un élève passionné de sport pourrait commencer par un reportage. Ensuite, l’échange entre lecteurs ferait découvrir d’autres points de vue». La thèse porte sur un moment de lecture libre. Le reportage sportif illustre le choix selon les intérêts ; ce n’est pas la thèse générale.",
      "INTERPRÉTER LES LIENS\nD’abord et ensuite ordonnent les raisons, parce que introduit une cause, pourtant marque une opposition. L’absence de connecteur n’empêche pas une relation logique : le sens peut suffire. Pour répondre à une question, reformule puis appuie-toi sur un élément précis. Ne prête pas à l’auteur une conclusion plus absolue que la sienne : «peut aider» ne signifie pas «réussit toujours»."
    ],
    "workedSteps": [
      "Thème : la lecture au collège.",
      "Thèse : réserver un moment à la lecture libre.",
      "Argument 1 : choisir selon ses intérêts ; exemple : reportage sportif.",
      "Argument 2 : découvrir d’autres points de vue grâce aux échanges."
    ],
    "questions": [
      {
        "prompt": "Quelle est la thèse du texte d’exemple ?",
        "options": [
          "Réserver un moment à la lecture libre",
          "Tous les élèves aiment le sport",
          "Interdire les reportages"
        ],
        "answer": "Réserver un moment à la lecture libre",
        "explanation": "La proposition générale est défendue par deux raisons et un exemple."
      },
      {
        "prompt": "Quel rôle joue le reportage sportif ?",
        "options": [
          "Un exemple du choix selon les intérêts",
          "La conclusion du texte",
          "Un argument contre la lecture"
        ],
        "answer": "Un exemple du choix selon les intérêts",
        "explanation": "Il illustre une idée générale par un cas particulier."
      },
      {
        "prompt": "Que faut-il éviter en reformulant «peut aider» ?",
        "options": [
          "Écrire «réussit toujours»",
          "Conserver la nuance",
          "Identifier une possibilité"
        ],
        "answer": "Écrire «réussit toujours»",
        "explanation": "Le résumé ou la reformulation doit préserver le degré de certitude du texte."
      }
    ],
    "checkpoint": {
      "prompt": "Le thème et la thèse désignent exactement la même chose.",
      "answer": "Faux",
      "explanation": "Le thème est le sujet ; la thèse est une position sur ce sujet."
    }
  },
  "article-de-journal-lecture": {
    "sections": [
      "IDENTIFIER LE DOCUMENT\nObserve le titre, l’auteur ou la rédaction, la date, le média et la rubrique. Le titre ne contient pas toujours tout l’événement. Le chapeau résume souvent l’essentiel ; le corps donne les détails. Distingue date de publication et date des faits. Une source identifiée aide à vérifier une information ; l’apparence d’un document ne garantit pas sa vérité.",
      "ARTICLE FICTIF ET PRÉLÈVEMENT\n«Vendredi matin, les membres du club lecture du collège des Acacias ont installé une boîte à livres dans la cour. Le club souhaite faciliter les échanges entre élèves. La responsable précise que les livres seront prêtés après les cours». Qui ? Le club. Quoi ? Une boîte à livres. Où ? Dans la cour. Quand ? Vendredi matin. Le collège et l’événement sont inventés pour cet exercice, sans prétendre rapporter une actualité réelle.",
      "FAITS ET COMMENTAIRES\nUn fait décrit une donnée vérifiable ; une opinion exprime une appréciation. «Une boîte a été installée» est un fait du récit fictif ; «c’est la meilleure initiative de l’année» est un jugement. Une citation doit rester attribuée à son auteur. Pour comparer des articles, repère ce qu’ils confirment, omettent et leurs sources ; plusieurs reprises d’une même information ne sont pas toujours plusieurs preuves indépendantes."
    ],
    "workedSteps": [
      "Repérer média, date et auteur lorsqu’ils sont indiqués.",
      "Relever club, boîte à livres, cour et vendredi matin.",
      "Distinguer événement et but annoncé par le club.",
      "Identifier les jugements au lieu de les présenter comme des faits."
    ],
    "questions": [
      {
        "prompt": "Où la boîte à livres fictive est-elle installée ?",
        "options": [
          "Dans la cour du collège",
          "À la mairie",
          "Chez chaque élève"
        ],
        "answer": "Dans la cour du collège",
        "explanation": "C’est l’information de lieu explicitement donnée."
      },
      {
        "prompt": "Quelle phrase exprime une opinion ?",
        "options": [
          "C’est la meilleure initiative de l’année.",
          "La boîte est installée vendredi matin.",
          "Le club installe une boîte."
        ],
        "answer": "C’est la meilleure initiative de l’année.",
        "explanation": "«La meilleure» exprime une appréciation qui demande des critères."
      },
      {
        "prompt": "Pourquoi relever source et date ?",
        "options": [
          "Pour situer et vérifier l’information",
          "Pour ne pas lire le corps du texte",
          "Pour déclarer tout forcément vrai"
        ],
        "answer": "Pour situer et vérifier l’information",
        "explanation": "Ces repères aident à vérifier sans constituer une garantie suffisante."
      }
    ],
    "checkpoint": {
      "prompt": "La date de publication est nécessairement celle de l’événement raconté.",
      "answer": "Faux",
      "explanation": "Un article peut paraître après les faits."
    }
  },
  "le-texte-argumentatif": {
    "sections": [
      "ANALYSER LA CONSIGNE\nIdentifie la question, la position à défendre ou à réfuter et le destinataire. La thèse est une opinion claire ; un argument explique pourquoi l’adopter et un exemple l’illustre. Soutenir une idée ne consiste pas à répéter «je suis d’accord». Pour réfuter une thèse, présente-la fidèlement puis montre ses limites, sans remplacer le sujet par une autre question.",
      "PARAGRAPHE ORIGINAL\n«Une séance de lecture libre peut donner envie de lire. En choisissant un texte lié à ses intérêts, l’élève trouve plus facilement une porte d’entrée dans la lecture. Ainsi, une passionnée de nature peut commencer par un récit de voyage. Ce choix peut l’encourager à découvrir ensuite d’autres livres». La raison porte sur le choix selon l’intérêt ; le récit de voyage illustre cette raison. Il ne prouve pas que tous les élèves progresseront de façon identique.",
      "ORGANISER ET RELIRE\nPrépare deux raisons distinctes reliées à la thèse. Choisis les connecteurs selon le sens : de plus ajoute, cependant nuance, donc présente une conséquence. La conclusion rappelle la position et les raisons sans ouvrir une nouvelle démonstration. Vérifie les affirmations : fait établi, exemple inventé et hypothèse ne se présentent pas de la même façon. Relis les liens logiques, accords et mots de la consigne."
    ],
    "workedSteps": [
      "Consigne d’exemple : défendre l’utilité de moments de lecture libre.",
      "Thèse : ils peuvent favoriser l’envie de lire.",
      "Argument : choisir selon ses intérêts facilite l’entrée dans un texte.",
      "Exemple : commencer par un récit sur la nature ; ne pas inventer de chiffre.",
      "Conclure : rappeler le bénéfice possible en gardant une formulation nuancée."
    ],
    "questions": [],
    "checkpoint": {
      "prompt": "Une réponse efficace doit respecter précisément la consigne.",
      "answer": "Vrai",
      "explanation": "La consigne détermine ce qui doit être produit et évalué."
    }
  },
  "l-article-de-journal": {
    "sections": [
      "CHOISIR UN ANGLE\nDétermine l’événement et l’information utile au lecteur. Un angle sélectionne un aspect précis sans déformer les faits : l’ouverture d’une bibliothèque peut être abordée par son organisation ou par l’accès des élèves. Vérifie noms, dates et lieux. Ne crée ni propos attribués à un témoin ni nombre de participants pour donner une apparence de précision.",
      "HIÉRARCHISER LES INFORMATIONS\nLe titre annonce le sujet sans promettre davantage que l’article. Le premier paragraphe donne l’essentiel : qui fait quoi, où et quand. Le développement apporte les détails utiles. Départ fictif : «Le club lecture du collège des Acacias ouvre mercredi une boîte à livres dans la cour». Le collège et l’événement sont inventés. Titre possible : «Une boîte à livres pour échanger au collège». Les règles d’échange viennent ensuite.",
      "RÉDIGER POUR LE LECTEUR\nUtilise des paragraphes organisés, des mots précis et un registre adapté au média scolaire. Identifie une citation si tu rapportes des paroles réellement recueillies ; sinon ne fabrique pas de témoin. Sépare faits et commentaires ; indique les informations restant à confirmer. Relis pour supprimer les répétitions et vérifier qu’un lecteur absent de l’événement comprend l’essentiel sans devoir deviner les circonstances."
    ],
    "workedSteps": [
      "Angle : comment fonctionne la boîte à livres du collège fictif.",
      "Rassembler les faits donnés : lieu, jour, organisateur.",
      "Écrire un titre informatif et une première phrase donnant l’essentiel.",
      "Développer les règles sans fabriquer de citation."
    ],
    "questions": [
      {
        "prompt": "Quel titre correspond au sujet fictif ?",
        "options": [
          "Une boîte à livres pour échanger au collège",
          "Un secret que personne ne comprendra",
          "Tous les élèves du pays ont reçu un livre"
        ],
        "answer": "Une boîte à livres pour échanger au collège",
        "explanation": "Le premier titre annonce le sujet sans généralisation inventée."
      },
      {
        "prompt": "Que place-t-on d’abord ?",
        "options": [
          "L’essentiel de l’événement",
          "Un détail sans rapport",
          "Une citation fabriquée"
        ],
        "answer": "L’essentiel de l’événement",
        "explanation": "Le lecteur doit comprendre rapidement qui fait quoi, où et quand."
      },
      {
        "prompt": "Peut-on inventer les paroles d’un témoin dans un article d’information ?",
        "options": [
          "Non, il faut une attribution fidèle",
          "Oui pour rendre le texte vivant",
          "Oui si personne ne vérifie"
        ],
        "answer": "Non, il faut une attribution fidèle",
        "explanation": "Une citation présentée comme réelle doit correspondre à des paroles recueillies."
      }
    ],
    "checkpoint": {
      "prompt": "Un titre informatif doit être cohérent avec le contenu de l’article.",
      "answer": "Vrai",
      "explanation": "Il oriente la lecture sans déformer les faits."
    }
  },
  "le-resume-du-texte-argumentatif": {
    "sections": [
      "GARDER LE RAISONNEMENT\nLis tout le texte avant de le réduire. Repère thèse, arguments principaux et relations logiques. Exemples secondaires, répétitions et détails peuvent disparaître ; une objection importante ou une conclusion essentielle doit rester. Le résumé conserve point de vue et nuances, sans commentaire personnel. Ce n’est ni une liste de mots-clés ni un assemblage de phrases découpées.",
      "TEXTE ORIGINAL ET RÉSUMÉ\nTexte : «Le collège devrait proposer un temps de lecture libre. Les élèves pourraient choisir des textes proches de leurs intérêts, ce qui faciliterait leur entrée dans la lecture. Ils échangeraient aussi leurs découvertes. Toutefois, un accompagnement resterait nécessaire pour que chacun trouve un texte accessible». Résumé possible : «Un temps de lecture libre favoriserait le choix personnel et le partage des découvertes, mais demanderait un accompagnement adapté». Il conserve proposition, deux bénéfices et réserve.",
      "REFORMULER ET CONTRÔLER\nÉcris avec tes mots sans changer le sens. Garde l’ordre logique des idées, même si certaines phrases sont regroupées. Respecte la longueur et la règle de comptage données : ne suppose pas une tolérance universelle. Compare résumé et texte : aucune idée étrangère, aucune réserve importante effacée, aucune certitude absolue ajoutée à une simple possibilité. Vérifie que les connecteurs traduisent les mêmes relations."
    ],
    "workedSteps": [
      "Proposition : un temps de lecture libre au collège.",
      "Bénéfices : choix personnel et échanges entre lecteurs.",
      "Réserve : un accompagnement reste nécessaire.",
      "Réduire puis comparer le sens de chaque élément avec le texte original."
    ],
    "questions": [
      {
        "prompt": "Quel élément du texte d’exemple doit rester dans le résumé ?",
        "options": [
          "La nécessité d’un accompagnement",
          "Un avis personnel contre la lecture",
          "Une statistique absente"
        ],
        "answer": "La nécessité d’un accompagnement",
        "explanation": "La réserve fait partie du raisonnement et ne doit pas disparaître."
      },
      {
        "prompt": "Quelle action respecte un résumé fidèle ?",
        "options": [
          "Reformuler sans ajouter son avis",
          "Réfuter chaque phrase de l’auteur",
          "Choisir une autre thèse"
        ],
        "answer": "Reformuler sans ajouter son avis",
        "explanation": "Le résumé restitue un raisonnement ; il ne le remplace pas par une opinion personnelle."
      },
      {
        "prompt": "Comment contrôler la longueur ?",
        "options": [
          "Suivre la consigne et sa règle de comptage",
          "Inventer une tolérance unique",
          "Compter seulement les verbes"
        ],
        "answer": "Suivre la consigne et sa règle de comptage",
        "explanation": "Les règles de longueur dépendent de la consigne effective."
      }
    ],
    "checkpoint": {
      "prompt": "Un résumé peut supprimer une réserve essentielle pour renforcer la thèse.",
      "answer": "Faux",
      "explanation": "Il conserve les nuances importantes du texte."
    }
  },
  "la-communication": {
    "sections": [
      "LES ÉLÉMENTS DE LA SITUATION\nL’émetteur produit un message et le récepteur le reçoit. Le message est le contenu transmis. Le canal est le moyen de transmission ; le code est le système de signes partagé, comme une langue ou des signaux. Le contexte regroupe la situation et les connaissances utiles. Une même phrase peut donc être comprise différemment selon les personnes, le lieu ou le moment.",
      "EXEMPLE ORIGINAL\nDans un appel, Awa dit à sa camarade : «La séance commence à quinze heures». Awa est l’émettrice ; sa camarade est la réceptrice ; le message porte sur l’horaire ; le téléphone sert de canal ; le français est le code employé. Si la communication se coupe, l’obstacle concerne le canal. Si les personnes ne comprennent pas la même langue, il concerne le code partagé.",
      "INTENTION ET VÉRIFICATION\nInformer, demander, convaincre et donner une consigne sont des intentions différentes. Adapte le message au destinataire et au support. Une reformulation vérifie la réception : «Tu as bien compris quinze heures ?». Le bruit, une formulation vague ou un mot inconnu gênent parfois la compréhension. Identifie l’obstacle précis au lieu de répéter plus fort sans raison. Une réponse permet de constater si le sens transmis a été compris."
    ],
    "workedSteps": [
      "Lire toute la situation : qui appelle qui et dans quel but ?",
      "Séparer le contenu sur l’horaire et le moyen téléphonique.",
      "Identifier le français comme code, distinct du téléphone.",
      "Vérifier l’horaire compris par une reformulation."
    ],
    "questions": [
      {
        "prompt": "Quel est le message dans l’exemple ?",
        "options": [
          "La séance commence à quinze heures.",
          "Le téléphone",
          "Le français"
        ],
        "answer": "La séance commence à quinze heures.",
        "explanation": "Le message est le contenu ; canal et code en sont distincts."
      },
      {
        "prompt": "Si les personnes ne partagent pas la même langue, quel élément pose problème ?",
        "options": [
          "Le code",
          "Le titre du livre",
          "Seulement le nombre de sonneries"
        ],
        "answer": "Le code",
        "explanation": "Les signes employés doivent être compris par les deux personnes."
      },
      {
        "prompt": "Quelle réponse vérifie l’horaire reçu ?",
        "options": [
          "Si je comprends bien, c’est à quinze heures.",
          "Je refuse toute précision.",
          "Le téléphone est vert."
        ],
        "answer": "Si je comprends bien, c’est à quinze heures.",
        "explanation": "La reformulation porte sur le sens du message, non sur un détail extérieur."
      }
    ],
    "checkpoint": {
      "prompt": "Message et canal désignent le même élément.",
      "answer": "Faux",
      "explanation": "Le contenu transmis et le moyen utilisé sont différents."
    }
  },
  "la-pronominalisation": {
    "sections": [
      "PARTIR DE LA FONCTION\nUn pronom remplace ou reprend un groupe selon son sens et sa fonction. Pour un complément direct de troisième personne, on utilise notamment le, la, les. Pour un complément indirect de personne introduit par à, lui ou leur peuvent convenir selon la construction du verbe. Le genre ne suffit pas : «Je vois Awa → Je la vois», mais «Je parle à Awa → Je lui parle».",
      "PLACER LE PRONOM\nAvec un verbe conjugué simple : «Je les connais». Dans un temps composé : «Je lui ai répondu». Avec un infinitif, le pronom se place généralement devant le verbe auquel il se rapporte : «Je veux la voir». Y reprend souvent un lieu ou un complément introduit par à ; en reprend notamment un complément introduit par de ou une quantité : «Je vais à la bibliothèque → J’y vais» ; «Je prends trois livres → J’en prends trois».",
      "GARDER UNE RÉFÉRENCE CLAIRE\nIl faut comprendre qui ou quoi est repris. «Awa parle à Mariam ; elle sourit» peut être ambigu si rien ne précise qui sourit. Répéter un nom peut lever le doute. Leur placé devant un verbe est invariable : «Je leur parle» ; le déterminant leurs devant un nom pluriel fonctionne autrement. Après transformation, vérifie construction, sens et éventuels accords, sans croire que tous les groupes introduits par une même préposition se remplacent toujours identiquement."
    ],
    "workedSteps": [
      "«Je vois les élèves» : les élèves est complément direct.",
      "Le groupe est pluriel ; choisir les.",
      "Placer avant le verbe : «Je les vois».",
      "Contraster : «Je parle aux élèves → Je leur parle», construction indirecte."
    ],
    "questions": [
      {
        "prompt": "Remplace «aux élèves» dans «Je parle aux élèves».",
        "options": [
          "Je leur parle.",
          "Je les parle.",
          "Je leurs parle."
        ],
        "answer": "Je leur parle.",
        "explanation": "Parler à quelqu’un appelle ici le pronom indirect leur, invariable."
      },
      {
        "prompt": "Quelle reprise correspond à «Je vais à la bibliothèque» ?",
        "options": [
          "J’y vais.",
          "Je la vais.",
          "Je leur vais."
        ],
        "answer": "J’y vais.",
        "explanation": "Y reprend le lieu indiqué par le groupe prépositionnel."
      },
      {
        "prompt": "Dans «Je prends trois livres → J’en prends trois», que conserve-t-on ?",
        "options": [
          "La quantité trois",
          "Une préposition inventée",
          "Le mot livres obligatoirement"
        ],
        "answer": "La quantité trois",
        "explanation": "Le pronom en reprend le nom ; la quantité reste exprimée."
      }
    ],
    "checkpoint": {
      "prompt": "Le pronom leur devant un verbe prend un s quand il désigne plusieurs personnes.",
      "answer": "Faux",
      "explanation": "Le pronom leur est invariable ; leurs devant un nom est un déterminant différent."
    }
  },
  "l-adverbe-et-le-groupe-adverbial": {
    "sections": [
      "RECONNAÎTRE LA VALEUR\nUn adverbe précise notamment un verbe («elle répond calmement»), un adjectif («très attentive») ou un autre adverbe («assez rapidement»). Il peut aussi porter sur une phrase. Sa valeur dépend du contexte : manière, temps, lieu, quantité, intensité ou appréciation. Dans «très rapidement», très intensifie rapidement : le groupe est organisé autour d’un adverbe, et ne qualifie pas un nom comme un adjectif.",
      "FORMATION ET EMPLOI\nBeaucoup d’adverbes de manière se forment en -ment : doux → douce → doucement ; prudent → prudemment ; constant → constamment. Ce procédé ne s’applique pas mécaniquement à tous les mots. Compare «une réponse claire», où l’adjectif s’accorde avec réponse, et «elle répond clairement», où l’adverbe précise le verbe. Un adverbe ne prend généralement pas la marque du pluriel.",
      "EXCEPTION DE TOUT\nTout adverbe signifie souvent tout à fait. Il reste invariable devant un adjectif masculin, ainsi que devant un féminin commençant par une voyelle ou un h muet. Devant un adjectif féminin commençant par une consonne ou un h aspiré, il varie : «elles sont toutes contentes», mais «elles sont tout étonnées». Cette exception ne s’applique pas à tous les adverbes. Attention aussi : un mot finissant par -ment, tel bâtiment, n’est pas nécessairement un adverbe."
    ],
    "workedSteps": [
      "Dans «Elle répond très calmement», repérer répond.",
      "Calmement indique la manière de répondre.",
      "Très intensifie calmement et forme avec lui un groupe adverbial.",
      "Avec elles, l’adverbe reste calmement, sans s ajouté."
    ],
    "questions": [
      {
        "prompt": "Quel adverbe indique la manière dans «Elle répond très calmement» ?",
        "options": [
          "calmement",
          "répond",
          "elle"
        ],
        "answer": "calmement",
        "explanation": "Calmement précise comment se fait l’action."
      },
      {
        "prompt": "Choisis la forme correcte : «Elles parlent…».",
        "options": [
          "doucement",
          "doucementes",
          "doucements"
        ],
        "answer": "doucement",
        "explanation": "L’adverbe doucement ne s’accorde pas avec le sujet pluriel."
      },
      {
        "prompt": "Quel accord est correct ?",
        "options": [
          "Elles sont toutes contentes.",
          "Elles sont tout contentes.",
          "Elles sont toute contentes."
        ],
        "answer": "Elles sont toutes contentes.",
        "explanation": "Tout adverbe varie devant un adjectif féminin commençant par une consonne."
      }
    ],
    "checkpoint": {
      "prompt": "Tous les mots finissant par -ment sont des adverbes.",
      "answer": "Faux",
      "explanation": "Bâtiment est un nom ; il faut identifier la nature et l’emploi du mot."
    }
  },
  "l-infinitif-et-le-participe": {
    "sections": [
      "DISTINGUER LES FORMES\nL’infinitif est la forme qui nomme le verbe : parler, finir, prendre. Il peut suivre une préposition ou un verbe : «pour parler», «je veux finir». Le participe passé entre dans un temps composé («elle a parlé») ou peut avoir un emploi adjectival («une porte fermée»). Le participe présent en emploi verbal reste invariable : «des élèves parlant doucement». Un adjectif verbal, lui, peut s’accorder : «des activités intéressantes».",
      "CHOISIR -ER OU -É\nPour les verbes du premier groupe, remplace mentalement par un verbe dont les formes s’entendent : vendre/vendu ou prendre/pris. «Elle veut chanter» devient «elle veut vendre» : infinitif. «Elle a chanté» devient «elle a vendu» : participe passé. Ce test identifie la forme, mais ne dispense pas de chercher ensuite un accord. Tous les infinitifs ne finissent pas en -er et tous les participes passés ne finissent pas en -é.",
      "VÉRIFIER L’ACCORD\nSans auxiliaire, un participe passé employé comme adjectif s’accorde avec le nom : «des portes fermées». Avec être dans les cas simples non pronominaux : «elles sont parties». Avec avoir, on cherche le complément direct et sa position : «elle a écrit des lettres», mais «les lettres qu’elle a écrites». Verbes pronominaux et participes suivis d’un infinitif peuvent demander une analyse particulière ; une seule formule ne résout pas toutes les constructions."
    ],
    "workedSteps": [
      "«Il va manger» → «Il va vendre» : choisir l’infinitif.",
      "«Il a mangé» → «Il a vendu» : choisir le participe passé.",
      "«Les pommes mangées» : emploi adjectival, accord avec pommes.",
      "Relire le groupe pour contrôler forme et accord."
    ],
    "questions": [
      {
        "prompt": "Complète «Elle veut…».",
        "options": [
          "chanter",
          "chanté",
          "chantées"
        ],
        "answer": "chanter",
        "explanation": "Après veut, l’action envisagée est à l’infinitif."
      },
      {
        "prompt": "Quelle phrase est correcte ?",
        "options": [
          "Les portes sont fermées.",
          "Les portes sont fermer.",
          "Les portes sont fermée."
        ],
        "answer": "Les portes sont fermées.",
        "explanation": "Le participe passé s’accorde ici avec le sujet féminin pluriel."
      },
      {
        "prompt": "Dans «Elle a vendu des livres», vendu est…",
        "options": [
          "un participe passé",
          "un infinitif",
          "un verbe au futur"
        ],
        "answer": "un participe passé",
        "explanation": "Il entre dans le passé composé avec avoir."
      }
    ],
    "checkpoint": {
      "prompt": "Tous les infinitifs se terminent par -er.",
      "answer": "Faux",
      "explanation": "Finir, prendre et vendre sont aussi des infinitifs."
    }
  },
  "la-coordination": {
    "sections": [
      "RELIER DES ÉLÉMENTS\nLa coordination met en relation mots, groupes ou propositions, souvent de même fonction : «Awa et Mariam lisent» ; «elle lit et elle prend des notes». Les outils mais, ou, et, or, ni et car expriment des relations différentes. Donc établit une liaison de conséquence ; selon les grammaires, il est classé comme adverbe de liaison plutôt que comme conjonction. Ce classement ne remplace pas l’analyse du sens.",
      "COMPRENDRE LA RELATION\nEt ajoute, ou propose une alternative, mais marque une opposition et car introduit une explication ou une cause. «Elle révise car elle veut comprendre» donne la raison de la révision. «Elle révise, donc elle progresse» présente une conséquence dans ce raisonnement. Le connecteur ne prouve pas à lui seul que la relation est vraie : les idées doivent être compatibles et la conclusion justifiée.",
      "VÉRIFIER LA COHÉRENCE\n«Il pleut car le cahier est bleu» ne donne pas une explication valable. Vérifie aussi la structure des éléments reliés et conserve les prépositions nécessaires. Ni se combine souvent avec la négation : «Elle ne lit ni roman ni reportage». Remplacer car par mais change le sens ; les connecteurs ne sont pas des décorations interchangeables. À la relecture, nomme la relation et demande si les deux idées l’établissent réellement."
    ],
    "workedSteps": [
      "Repérer les deux propositions de «Elle reste car elle prépare un exposé».",
      "Identifier car.",
      "Comprendre la préparation comme raison de rester.",
      "Comparer avec mais, qui exigerait une relation d’opposition."
    ],
    "questions": [
      {
        "prompt": "Quel lien exprime et dans «Awa et Mariam lisent» ?",
        "options": [
          "Une addition",
          "Une cause",
          "Une condition"
        ],
        "answer": "Une addition",
        "explanation": "Et réunit les deux personnes qui composent le sujet."
      },
      {
        "prompt": "Dans «Elle révise car elle veut comprendre», car introduit…",
        "options": [
          "une raison",
          "une conséquence",
          "une alternative"
        ],
        "answer": "une raison",
        "explanation": "La volonté de comprendre explique ici la révision."
      },
      {
        "prompt": "Quelle phrase présente une opposition cohérente ?",
        "options": [
          "Il est fatigué mais il termine son travail.",
          "Il est fatigué car le cahier est carré.",
          "Il est fatigué ou il est fatigué."
        ],
        "answer": "Il est fatigué mais il termine son travail.",
        "explanation": "Mais oppose ici la fatigue et la poursuite de l’activité."
      }
    ],
    "checkpoint": {
      "prompt": "Remplacer car par mais conserve toujours le sens.",
      "answer": "Faux",
      "explanation": "La cause et l’opposition sont des relations différentes."
    }
  },
  "l-expression-des-circonstances": {
    "sections": [
      "PRÉCISER UNE ACTION\nDes groupes peuvent situer temps, lieu ou manière : «mercredi», «dans la cour», «avec soin». Les circonstances relient aussi des propositions : cause, conséquence, but, condition ou opposition. Comprendre les idées est nécessaire ; reconnaître un connecteur appris ne suffit pas toujours. Certains groupes peuvent être déplacés ou supprimés, mais ces manipulations ne fonctionnent pas identiquement dans toutes les constructions.",
      "DISTINGUER LES RELATIONS\nLa cause donne une raison : «Elle rentre parce qu’il pleut». La conséquence présente un résultat : «Il pleut, si bien qu’elle rentre». Le but est visé : «Elle se met à l’abri pour rester au sec». La condition pose une hypothèse : «Si la pluie cesse, elle sortira». La concession maintient un fait malgré une difficulté : «Bien qu’il pleuve, elle sort». Le choix du connecteur change le raisonnement.",
      "CHOISIR LA CONSTRUCTION\nPour ou afin de avec un infinitif conviennent notamment quand le sujet de l’action et celui du but sont identiques : «Elle révise pour réussir». Pour que ou afin que introduisent ici le subjonctif : «Elle explique pour que son ami comprenne». Dans la condition ordinaire, on écrit «si tu révises, tu progresseras», et non «si tu réviseras». Vérifie temps, mode et sens de l’ensemble, au lieu d’appliquer une transformation mécanique."
    ],
    "workedSteps": [
      "Dans «Elle révise afin de réussir», repérer l’action de réviser.",
      "Réussir est le résultat souhaité, non forcément obtenu.",
      "Nommer le lien : but.",
      "Comparer avec «Elle réussit parce qu’elle révise», qui exprime une cause."
    ],
    "questions": [
      {
        "prompt": "Dans «Elle reste parce qu’il pleut», quelle relation est exprimée ?",
        "options": [
          "La cause",
          "Le but",
          "Le lieu"
        ],
        "answer": "La cause",
        "explanation": "La pluie est présentée comme la raison de rester."
      },
      {
        "prompt": "Complète «Elle explique pour que son ami…».",
        "options": [
          "comprenne",
          "comprend",
          "comprendra"
        ],
        "answer": "comprenne",
        "explanation": "Pour que demande ici une proposition au subjonctif."
      },
      {
        "prompt": "Quelle condition est correctement construite ?",
        "options": [
          "Si tu révises, tu progresseras.",
          "Si tu réviseras, tu progresseras.",
          "Si tu réviser, tu progresseras."
        ],
        "answer": "Si tu révises, tu progresseras.",
        "explanation": "Dans cette construction, le présent suit si, puis la conséquence est au futur."
      }
    ],
    "checkpoint": {
      "prompt": "Un but est nécessairement un résultat déjà obtenu.",
      "answer": "Faux",
      "explanation": "Un but est visé : sa réalisation n’est pas garantie."
    }
  },
  "orthographe-lexicale": {
    "sections": [
      "OBSERVER LA FORME DES MOTS\nL’orthographe lexicale concerne lettres, accents, consonnes doubles et graphies pas entièrement prévisibles à l’oral. Une famille donne parfois un indice : long → longue aide à retrouver le g final. Mais cette stratégie n’autorise pas toutes les déductions ; certains rapprochements sont trompeurs. Si tu doutes, cherche une entrée précise dans un dictionnaire fiable au lieu d’inventer une règle générale.",
      "MÉMORISER ACTIVEMENT\nConstitue un carnet à partir de tes erreurs réelles. Observe la difficulté, écris le mot dans une phrase, cache le modèle puis réécris-le. Revois-le à distance. Exemple : toujours porte un s final dans «Elle arrive toujours à l’heure». Préfixe, radical et suffixe peuvent aider à observer une forme ; il faut conserver le sens et vérifier la graphie. Une simple relecture répétée ne garantit pas la mémorisation.",
      "UTILISER LE CONTEXTE\nDes mots différents peuvent se prononcer de la même façon : mer, mère et maire. L’écoute seule ne décide pas : «Le maire de la commune prend la parole» désigne une fonction municipale. Les homophones grammaticaux comme a/à ou son/sont demandent en plus d’identifier nature et fonction. Le petit dictionnaire hors ligne de l’application est limité : une entrée absente ne prouve pas qu’un mot n’existe pas."
    ],
    "workedSteps": [
      "Lire «Le … de la commune prend la parole».",
      "Identifier le sens : fonction municipale.",
      "Choisir maire, non mer ou mère.",
      "Écrire une nouvelle phrase puis retrouver le mot sans modèle."
    ],
    "questions": [
      {
        "prompt": "Quel mot complète «Le … de la commune» ?",
        "options": [
          "maire",
          "mer",
          "mère"
        ],
        "answer": "maire",
        "explanation": "Le contexte renvoie à une fonction municipale."
      },
      {
        "prompt": "Quelle forme complète correctement «Elle vient…» ?",
        "options": [
          "toujours",
          "toujour",
          "toujourss"
        ],
        "answer": "toujours",
        "explanation": "Toujours porte un s final et ne varie pas selon le sujet."
      },
      {
        "prompt": "Qu’indique l’absence d’un mot dans le petit dictionnaire local ?",
        "options": [
          "Que cet outil ne le contient pas nécessairement",
          "Que ce mot n’existe jamais",
          "Qu’on peut inventer sa graphie"
        ],
        "answer": "Que cet outil ne le contient pas nécessairement",
        "explanation": "Un dictionnaire réduit n’est pas une liste exhaustive des mots français."
      }
    ],
    "checkpoint": {
      "prompt": "La prononciation permet toujours de choisir entre mer, mère et maire.",
      "answer": "Faux",
      "explanation": "Le sens et le contexte distinguent ces homophones."
    }
  },
  "orthographe-grammaticale": {
    "sections": [
      "CHERCHER LE DONNEUR D’ACCORD\nLe verbe s’accorde avec son sujet, même si d’autres mots les séparent : «Le groupe des élèves travaille» a pour noyau groupe, singulier. «Les élèves de la classe travaillent» a pour noyau élèves, pluriel. Dans un groupe nominal, déterminant, nom et adjectif se combinent selon genre et nombre : «des histoires intéressantes». Le mot le plus proche n’est pas automatiquement le donneur d’accord.",
      "PARTICIPES : CAS USUELS\nEmployé comme adjectif, le participe s’accorde avec le nom : «des portes ouvertes». Avec être dans un temps composé non pronominal : «elles sont parties». Avec avoir, il s’accorde avec un complément direct placé avant : «les lettres qu’elle a écrites» ; il reste invariable si le complément suit : «elle a écrit des lettres». Verbes pronominaux et infinitifs demandent parfois une autre analyse. Fait suivi d’un infinitif reste invariable : «les robes qu’elle a fait réparer».",
      "RELIRE PAR SÉRIES\nVérifie d’abord sujets et verbes, puis groupes nominaux, participes et homophones. Dans «Elle a un livre», a est le verbe avoir et peut devenir avait ; dans «Elle va à la bibliothèque», à est une préposition. De même, «ils sont prêts» peut devenir «ils étaient prêts», alors que son dans «son livre» est un déterminant. Ces tests doivent conserver sens et construction : ne remplace pas au hasard un mot parce qu’il se prononce de la même manière."
    ],
    "workedSteps": [
      "Phrase fautive : «Les élèves de la classe travaille».",
      "Repérer le verbe et demander qui fait l’action : les élèves.",
      "Le noyau du sujet est pluriel ; écrire travaillent.",
      "Ne pas accorder avec classe, complément du nom élèves."
    ],
    "questions": [
      {
        "prompt": "Quelle phrase accorde le verbe avec le noyau sujet ?",
        "options": [
          "Le groupe des élèves travaille.",
          "Le groupe des élèves travaillent.",
          "Le groupe des élèves travailler."
        ],
        "answer": "Le groupe des élèves travaille.",
        "explanation": "Le noyau groupe est singulier ; des élèves complète ce nom."
      },
      {
        "prompt": "Complète «Les lettres qu’elle a…».",
        "options": [
          "écrites",
          "écrit",
          "écrire"
        ],
        "answer": "écrites",
        "explanation": "Le complément direct les lettres, repris par que, précède le participe : féminin pluriel."
      },
      {
        "prompt": "Quelle phrase respecte fait suivi d’un infinitif ?",
        "options": [
          "Les robes qu’elle a fait réparer.",
          "Les robes qu’elle a faites réparer.",
          "Les robes qu’elle a faite réparer."
        ],
        "answer": "Les robes qu’elle a fait réparer.",
        "explanation": "Fait suivi d’un infinitif reste invariable."
      }
    ],
    "checkpoint": {
      "prompt": "Avec avoir, le participe passé s’accorde toujours avec le sujet.",
      "answer": "Faux",
      "explanation": "Il faut examiner le complément direct et sa position, ainsi que les constructions particulières."
    }
  }
};
