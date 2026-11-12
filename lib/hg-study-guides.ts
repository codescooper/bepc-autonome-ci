// Original material; historical references: docs/hg-sources.md
export type HGStudyGuide={sections:string[];workedSteps:string[];questions:{prompt:string;options:string[];answer:string;explanation:string}[];checkpoint:{prompt:string;answer:string;explanation:string}};
export const hgStudyGuides:Record<string,HGStudyGuide> = {
  "le-mouvement-imperialiste-et-la-colonisation-en-cote-d-ivoire": {
    "sections": [
      "CONTEXTE ET MOTIVATIONS\nAu XIXe siècle, des puissances européennes étendent leur domination sur des territoires africains. L’impérialisme combine recherche de ressources et de débouchés, rivalités politiques, contrôle de routes et discours justifiant la domination. Ces discours ne prouvent aucune supériorité humaine. Les sociétés africaines possèdent leurs organisations politiques et économiques ; elles ne constituent pas un espace sans histoire.",
      "CONQUÊTE ET COLONISATION\nLa conquête est l’établissement du contrôle, par pressions, accords inégaux et opérations militaires. La colonisation installe durablement une administration et réorganise les activités au profit de la puissance dominante. Le statut de colonie de Côte d’Ivoire est établi le 10 mars 1893 ; cela ne signifie pas que toute résistance cesse ce jour-là. Les populations peuvent résister par les armes, refuser certaines obligations, négocier ou adapter leurs stratégies.",
      "TRANSFORMATIONS ET DOCUMENTS\nAdministration, prélèvements, travail imposé et productions destinées aux échanges extérieurs modifient les sociétés. Des infrastructures sont construites notamment pour administrer et exporter ; les présenter sans les rapports de domination serait incomplet. Pour analyser une carte ou un texte colonial, identifie date, auteur, territoire et point de vue. Distingue un projet proclamé, son application effective et les effets subis par les populations."
    ],
    "workedSteps": [
      "Placer 1893 sur une frise du XIXe siècle.",
      "Séparer la prise de contrôle et l’organisation durable de la domination.",
      "Identifier au moins une motivation et une forme de résistance.",
      "Analyser une infrastructure en reliant fonction économique et contexte colonial."
    ],
    "questions": [
      {
        "prompt": "Que désigne surtout la conquête ?",
        "options": [
          "L’établissement d’un contrôle territorial",
          "La fin automatique de toutes les résistances",
          "Une coopération toujours libre et égalitaire"
        ],
        "answer": "L’établissement d’un contrôle territorial",
        "explanation": "La conquête concerne la prise de contrôle ; la colonisation organise durablement la domination."
      },
      {
        "prompt": "Quel repère correspond au statut de colonie de Côte d’Ivoire ?",
        "options": [
          "1893",
          "1960",
          "2002"
        ],
        "answer": "1893",
        "explanation": "Le décret du 10 mars 1893 érige la Côte d’Ivoire en colonie."
      },
      {
        "prompt": "Comment lire un document rédigé par une administration coloniale ?",
        "options": [
          "En identifiant son auteur, son objectif et son point de vue",
          "Comme un témoignage forcément neutre",
          "Sans regarder sa date"
        ],
        "answer": "En identifiant son auteur, son objectif et son point de vue",
        "explanation": "Une source doit être située et confrontée à d’autres éléments."
      }
    ],
    "checkpoint": {
      "prompt": "La création administrative d’une colonie signifie la disparition immédiate de toute résistance.",
      "answer": "Faux",
      "explanation": "Un statut proclamé ne décrit pas à lui seul la maîtrise effective de tout le territoire."
    }
  },
  "l-accession-de-la-cote-d-ivoire-a-l-independance": {
    "sections": [
      "UN PROCESSUS DANS UN CONTEXTE\nAprès la Seconde Guerre mondiale, la domination coloniale est davantage contestée. Les revendications portent sur les droits, les conditions de travail, la représentation politique et la souveraineté. En Côte d’Ivoire, organisations syndicales, partis et responsables politiques participent à cette évolution. Les changements de politique française et le contexte international de décolonisation comptent aussi : une indépendance ne s’explique pas par une date isolée.",
      "DES ÉTAPES À DISTINGUER\nDes réformes élargissent progressivement les possibilités de représentation et l’autonomie. La République de Côte d’Ivoire est proclamée en 1958 dans la Communauté française ; cette étape ne se confond pas avec la pleine indépendance. Le 7 août 1960 marque l’accession à la souveraineté nationale. Félix Houphouët-Boigny devient le premier président de la Côte d’Ivoire indépendante. Relie chaque repère à son sens plutôt que de réciter une suite de nombres.",
      "PORTÉE ET LIMITES\nLa souveraineté permet aux institutions nationales d’exercer le pouvoir et de conduire les relations extérieures. Elle ne fait pas disparaître instantanément dépendances économiques et défis sociaux. Pour expliquer le processus, ordonne contexte, revendications, réformes et proclamation. Distingue indépendance politique, autonomie administrative et développement économique : ce sont des notions liées, pas des synonymes."
    ],
    "workedSteps": [
      "Contexte : contestations et décolonisation après 1945.",
      "Étape : République en 1958 dans la Communauté française.",
      "Repère central : indépendance le 7 août 1960.",
      "Expliquer la souveraineté et distinguer les défis économiques qui restent."
    ],
    "questions": [
      {
        "prompt": "Quel repère marque l’indépendance de la Côte d’Ivoire ?",
        "options": [
          "7 août 1960",
          "24 octobre 1945",
          "10 mars 1893"
        ],
        "answer": "7 août 1960",
        "explanation": "Le 7 août 1960 est la date de l’accession à la souveraineté nationale."
      },
      {
        "prompt": "Pourquoi ne pas confondre 1958 et 1960 ?",
        "options": [
          "La République dans la Communauté et l’indépendance sont deux étapes",
          "Les deux dates décrivent la même proclamation",
          "1960 précède 1958"
        ],
        "answer": "La République dans la Communauté et l’indépendance sont deux étapes",
        "explanation": "La proclamation de 1958 ne se confond pas avec la souveraineté de 1960."
      },
      {
        "prompt": "L’indépendance politique supprime-t-elle immédiatement tout défi économique ?",
        "options": [
          "Non, les défis économiques peuvent persister",
          "Oui, elle garantit automatiquement la prospérité",
          "Oui, elle annule tous les échanges"
        ],
        "answer": "Non, les défis économiques peuvent persister",
        "explanation": "La souveraineté et le développement économique sont des dimensions distinctes."
      }
    ],
    "checkpoint": {
      "prompt": "L’indépendance politique et le développement économique sont des notions exactement identiques.",
      "answer": "Faux",
      "explanation": "Un État souverain doit encore faire face à des choix et défis de développement."
    }
  },
  "causes-et-caracteres-des-crises-sociopolitiques-de-l-afrique-independante": {
    "sections": [
      "UNE ANALYSE MULTIFACTORIELLE\nUne crise sociopolitique peut combiner contestation du pouvoir, fragilité des institutions, rivalités, inégalités, difficultés économiques et interventions extérieures. Les situations diffèrent selon les pays et les périodes. Il faut distinguer causes profondes, facteurs aggravants et événement déclencheur. Aucune population n’est naturellement destinée à la violence : ce sont des décisions, des organisations et des contextes précis qu’il faut analyser.",
      "FORMES ET CONSÉQUENCES\nUne crise peut se traduire par une paralysie institutionnelle, des violences, un coup d’État ou un conflit armé, sans que toutes ces formes soient toujours réunies. Les conséquences peuvent toucher sécurité, déplacements, scolarité, services publics, production et confiance sociale. Une conséquence peut ensuite aggraver une cause : la fermeture d’activités réduit les revenus et alimente de nouvelles tensions. Situer la période évite de généraliser un épisode à toute l’histoire du pays.",
      "EXPLIQUER ET PRÉVENIR\nPour une étude de cas, classe les informations d’un document dans un tableau : facteurs, acteurs, déclenchement, manifestations, conséquences. Appuie chaque relation par un fait daté ou un indice. Prévention et sortie de crise peuvent mobiliser dialogue, institutions crédibles, justice, protection des droits et réduction des inégalités. Une solution proposée doit répondre à un problème identifié ; une formule générale ne remplace pas l’analyse."
    ],
    "workedSteps": [
      "Délimiter un pays et une période, sans traiter toutes les crises comme identiques.",
      "Classer les causes structurelles et l’événement déclencheur.",
      "Identifier les acteurs, leurs décisions et les manifestations de la crise.",
      "Relier une réponse possible à un obstacle précis, par exemple le dialogue à un conflit de représentation."
    ],
    "questions": [
      {
        "prompt": "Qu’est-ce qu’un événement déclencheur ?",
        "options": [
          "Un fait qui précipite une crise dans un contexte déjà tendu",
          "Toutes les causes profondes réunies",
          "Une conséquence toujours postérieure"
        ],
        "answer": "Un fait qui précipite une crise dans un contexte déjà tendu",
        "explanation": "Il peut accélérer la crise sans en constituer l’explication complète."
      },
      {
        "prompt": "Quelle démarche évite une généralisation abusive ?",
        "options": [
          "Délimiter pays, période et acteurs",
          "Attribuer la crise à une nature des populations",
          "Décrire tout le continent par un cas"
        ],
        "answer": "Délimiter pays, période et acteurs",
        "explanation": "Les crises doivent être étudiées dans leurs contextes historiques précis."
      },
      {
        "prompt": "Pourquoi l’arrêt des activités peut-il aggraver une crise ?",
        "options": [
          "Il peut réduire les revenus et accentuer les tensions",
          "Il supprime nécessairement tous les désaccords",
          "Il n’a jamais de conséquence sociale"
        ],
        "answer": "Il peut réduire les revenus et accentuer les tensions",
        "explanation": "Les effets économiques et sociaux peuvent se renforcer mutuellement."
      }
    ],
    "checkpoint": {
      "prompt": "Toutes les crises africaines ont exactement la même cause.",
      "answer": "Faux",
      "explanation": "Elles demandent une analyse des facteurs propres à chaque contexte."
    }
  },
  "la-crise-rwandaise-de-la-guerre-au-genocide-des-tutsi-1990-1994": {
    "sections": [
      "CONTEXTE AVANT 1994\nAu Rwanda, la crise de 1990 à 1994 associe guerre, tensions politiques, exclusion et radicalisation. Des discours de haine présentent les Tutsi comme une cible collective. L’instrumentalisation de catégories identitaires doit être expliquée historiquement ; elle ne justifie pas une violence et ne traduit pas une opposition naturelle entre des populations.",
      "LE GÉNOCIDE DES TUTSI\nD’avril à juillet 1994, un génocide vise les Tutsi : il s’agit d’une entreprise de destruction d’un groupe, et non seulement d’un affrontement entre armées. Des Hutu opposés aux extrémistes sont également assassinés. Distinguer guerre et génocide permet d’identifier l’intention, les acteurs et les victimes sans établir une responsabilité collective de toute une population. La propagande et l’organisation des violences jouent un rôle essentiel.",
      "CONSÉQUENCES ET MÉMOIRE\nLes conséquences humaines et sociales sont immenses : vies détruites, déplacements et traumatisme durable. La communauté internationale échoue à protéger les personnes menacées. Justice, établissement des responsabilités, mémoire et prévention de la haine sont des enjeux de l’après-génocide. L’étude doit s’appuyer sur des sources historiques et judiciaires fiables, sans nier les faits ni réduire les victimes à des chiffres. Le repère de 1994 doit rester associé au génocide des Tutsi."
    ],
    "workedSteps": [
      "Placer la guerre débutant en 1990 avant le repère d’avril-juillet 1994.",
      "Nommer précisément le génocide des Tutsi.",
      "Distinguer affrontement militaire et entreprise visant un groupe.",
      "Identifier les responsabilités des acteurs, sans culpabilité collective de toute une population."
    ],
    "questions": [
      {
        "prompt": "Quel crime marque le Rwanda d’avril à juillet 1994 ?",
        "options": [
          "Le génocide des Tutsi",
          "Une simple alternance électorale",
          "La création de l’ONU"
        ],
        "answer": "Le génocide des Tutsi",
        "explanation": "Il faut nommer le génocide des Tutsi, distinct d’une guerre ordinaire."
      },
      {
        "prompt": "Pourquoi distinguer guerre et génocide ?",
        "options": [
          "Pour identifier une entreprise de destruction d’un groupe",
          "Pour nier toute guerre avant 1994",
          "Pour attribuer une culpabilité à chaque habitant"
        ],
        "answer": "Pour identifier une entreprise de destruction d’un groupe",
        "explanation": "La distinction porte notamment sur l’intention et le ciblage des victimes."
      },
      {
        "prompt": "Quelle démarche historique est justifiée ?",
        "options": [
          "Étudier les responsabilités des acteurs avec des sources fiables",
          "Accuser collectivement toute une population",
          "Remplacer les faits par des rumeurs"
        ],
        "answer": "Étudier les responsabilités des acteurs avec des sources fiables",
        "explanation": "La responsabilité s’établit à partir de faits et de sources, sans généralisation collective."
      }
    ],
    "checkpoint": {
      "prompt": "Un génocide se réduit à un combat entre deux armées.",
      "answer": "Faux",
      "explanation": "Il vise la destruction d’un groupe et ne se confond pas avec l’affrontement militaire."
    }
  },
  "les-causes-les-caracteres-et-les-consequences-de-la-deuxieme-guerre-mondiale": {
    "sections": [
      "CAUSES ET DÉCLENCHEMENT\nLa Seconde Guerre mondiale s’inscrit dans les tensions issues de l’après-1918, la crise économique, la montée de régimes dictatoriaux et les politiques expansionnistes de l’Allemagne nazie, de l’Italie fasciste et du Japon. L’invasion de la Pologne par l’Allemagne en septembre 1939 déclenche la guerre en Europe. Il faut distinguer ce déclenchement des causes plus anciennes et des conflits déjà engagés en Asie.",
      "UNE GUERRE MONDIALE ET TOTALE\nLe conflit de 1939-1945 oppose les puissances de l’Axe aux Alliés et touche plusieurs continents. Il mobilise armées, économies, sciences et propagande ; les civils subissent occupations, bombardements et privations. Le régime nazi met en œuvre le génocide des Juifs d’Europe et persécute d’autres groupes ; les Roms et les Sinti sont également victimes d’un génocide. Ne réduis pas les crimes de masse à des pertes militaires.",
      "CONSÉQUENCES ET REPÈRES\nLa guerre en Europe se termine en mai 1945 ; la capitulation japonaise intervient en septembre 1945. Les pertes humaines, destructions, déplacements et traumatismes bouleversent les sociétés. Les rapports de puissance se recomposent et l’ONU est créée en 1945. Les empires coloniaux sont fragilisés, ce qui contribue au contexte des décolonisations. Une frise doit distinguer les fronts et les étapes, sans supposer que tout le conflit s’achève le même jour partout."
    ],
    "workedSteps": [
      "Placer 1939 et 1945 sur une frise.",
      "Classer les politiques expansionnistes parmi les causes et l’invasion de la Pologne parmi les événements déclencheurs.",
      "Expliquer mondiale par les espaces concernés et totale par les ressources mobilisées.",
      "Distinguer fin en Europe, fin en Asie et conséquences humaines/institutionnelles."
    ],
    "questions": [
      {
        "prompt": "Quelles dates encadrent la Seconde Guerre mondiale dans le repère usuel ?",
        "options": [
          "1939-1945",
          "1914-1918",
          "1990-1994"
        ],
        "answer": "1939-1945",
        "explanation": "1939-1945 est le repère général usuel ; les étapes diffèrent selon les fronts."
      },
      {
        "prompt": "Que signifie guerre totale ?",
        "options": [
          "Une mobilisation dépassant les seules armées",
          "Une guerre sans aucun civil concerné",
          "Une guerre menée uniquement en Europe"
        ],
        "answer": "Une mobilisation dépassant les seules armées",
        "explanation": "Économies, sciences, propagande et populations sont aussi mobilisées ou touchées."
      },
      {
        "prompt": "Quelle conséquence institutionnelle se situe en 1945 ?",
        "options": [
          "La création de l’ONU",
          "Le lancement de l’Union africaine",
          "L’indépendance ivoirienne"
        ],
        "answer": "La création de l’ONU",
        "explanation": "L’ONU naît en 1945 ; l’indépendance ivoirienne est en 1960 et le lancement de l’UA en 2002."
      }
    ],
    "checkpoint": {
      "prompt": "La guerre s’achève partout en même temps en mai 1945.",
      "answer": "Faux",
      "explanation": "La capitulation japonaise intervient en septembre 1945, après la fin de la guerre en Europe."
    }
  },
  "l-organisation-des-nations-unies-onu": {
    "sections": [
      "ORIGINE ET OBJECTIFS\nL’ONU naît officiellement le 24 octobre 1945 lorsque sa Charte entre en vigueur. L’expérience des guerres mondiales nourrit la volonté de développer paix, sécurité, coopération et droits humains. Les États membres ne disparaissent pas dans une autorité mondiale unique : l’organisation repose sur une charte et des organes dont les rôles sont distincts. Une organisation internationale n’est pas un État.",
      "PRINCIPAUX ORGANES\nL’Assemblée générale réunit les États membres pour débattre et adopter des résolutions. Le Conseil de sécurité a la responsabilité principale du maintien de la paix et de la sécurité internationales. Il comprend quinze membres, dont cinq permanents et dix élus ; le veto des permanents concerne les questions autres que de procédure. Le Secrétariat conduit le travail administratif. La Cour internationale de Justice règle des différends entre États dans le cadre de sa compétence.",
      "ACTIONS ET LIMITES\nL’action peut passer par la négociation, des décisions du Conseil, des missions de paix et la coopération humanitaire ou de développement. Ne confonds pas Conseil de sécurité, Assemblée générale et organismes spécialisés. L’efficacité dépend des règles, des moyens et de la coopération des États ; les désaccords peuvent bloquer certaines décisions. Pour lire une résolution, identifie l’organe, la date, le problème traité et les mesures réellement demandées."
    ],
    "workedSteps": [
      "Relier 1945 à l’après-Seconde Guerre mondiale.",
      "Identifier le problème d’un document : conflit, coopération ou droits.",
      "Repérer l’organe qui s’exprime et sa compétence.",
      "Distinguer l’objectif annoncé, la mesure adoptée et sa mise en œuvre."
    ],
    "questions": [
      {
        "prompt": "Quand la Charte de l’ONU entre-t-elle en vigueur ?",
        "options": [
          "24 octobre 1945",
          "7 août 1960",
          "Juillet 2002"
        ],
        "answer": "24 octobre 1945",
        "explanation": "Le 24 octobre 1945 marque la naissance officielle de l’ONU."
      },
      {
        "prompt": "Quel organe porte la responsabilité principale du maintien de la paix internationale ?",
        "options": [
          "Le Conseil de sécurité",
          "Un conseil municipal",
          "Le parlement d’un seul État"
        ],
        "answer": "Le Conseil de sécurité",
        "explanation": "Cette responsabilité principale appartient au Conseil de sécurité selon la Charte."
      },
      {
        "prompt": "Quelle affirmation est exacte ?",
        "options": [
          "Les organes de l’ONU ont des compétences différentes",
          "Toutes les décisions viennent d’un même organe",
          "L’ONU remplace tous les États"
        ],
        "answer": "Les organes de l’ONU ont des compétences différentes",
        "explanation": "Assemblée, Conseil, Secrétariat et Cour ne jouent pas le même rôle."
      }
    ],
    "checkpoint": {
      "prompt": "L’ONU est un État qui remplace les pays membres.",
      "answer": "Faux",
      "explanation": "C’est une organisation internationale fondée sur une Charte et des compétences définies."
    }
  },
  "l-union-africaine-ua": {
    "sections": [
      "DE L’OUA À L’UA\nL’Organisation de l’unité africaine est créée en 1963 à Addis-Abeba dans le contexte des indépendances. L’Union africaine est lancée en juillet 2002 à Durban et lui succède. L’OUA met notamment l’accent sur la décolonisation, l’unité et la coopération ; l’UA approfondit les ambitions d’intégration, de paix et de développement. Succéder ne signifie pas que tous les objectifs sont déjà atteints.",
      "COOPÉRATION ET INTÉGRATION\nLa coopération coordonne des actions entre États ; l’intégration vise des liens plus étroits et des règles ou projets communs. L’UA s’appuie sur des organes réunissant les États et sur une Commission chargée de fonctions de travail et de coordination. Les initiatives continentales ne se confondent pas avec les organisations régionales, même si elles peuvent coopérer. L’Union africaine et l’ONU sont deux organisations différentes.",
      "APPRÉCIER UNE ACTION\nPour étudier un document sur un projet africain, identifie l’objectif, les acteurs, l’échelle et les moyens. Un engagement commun ne garantit pas une réalisation immédiate : financement, désaccords, infrastructures et capacités administratives comptent. Une réponse équilibrée distingue les ambitions, les actions et leurs limites. Évite les chiffres ou classements actuels non datés ; les repères historiques de 1963 et 2002 servent ici à situer les institutions."
    ],
    "workedSteps": [
      "Placer 1963 : OUA, à Addis-Abeba.",
      "Placer juillet 2002 : lancement de l’UA, à Durban.",
      "Distinguer une organisation continentale et une organisation régionale.",
      "Analyser un projet en séparant objectif, moyens et réalisation."
    ],
    "questions": [
      {
        "prompt": "Quelle organisation précède l’UA ?",
        "options": [
          "L’Organisation de l’unité africaine",
          "L’Organisation mondiale du commerce",
          "Une mairie"
        ],
        "answer": "L’Organisation de l’unité africaine",
        "explanation": "L’UA succède à l’OUA, créée en 1963."
      },
      {
        "prompt": "Quel repère marque le lancement de l’Union africaine ?",
        "options": [
          "2002 à Durban",
          "1945 à San Francisco",
          "1960 à Abidjan"
        ],
        "answer": "2002 à Durban",
        "explanation": "L’Union africaine est lancée en juillet 2002 à Durban."
      },
      {
        "prompt": "Un projet annoncé par plusieurs États est-il nécessairement déjà réalisé ?",
        "options": [
          "Non, il faut examiner sa mise en œuvre",
          "Oui, l’annonce suffit",
          "Oui, les obstacles disparaissent toujours"
        ],
        "answer": "Non, il faut examiner sa mise en œuvre",
        "explanation": "Objectifs, moyens et résultats doivent être distingués."
      }
    ],
    "checkpoint": {
      "prompt": "L’Union africaine et l’ONU sont une seule et même organisation.",
      "answer": "Faux",
      "explanation": "Elles ont des périmètres, textes fondateurs et organes distincts."
    }
  },
  "les-atouts-du-developpement-economique-de-la-cote-d-ivoire": {
    "sections": [
      "CLASSER LES ATOUTS\nLes conditions naturelles, ressources, population, savoir-faire, équipements et position géographique peuvent soutenir des activités. La façade maritime ivoirienne permet des échanges par les ports ; les terres agricoles et certaines ressources du sous-sol offrent des possibilités de production. Un atout est une possibilité à valoriser, non une garantie automatique de richesse. Les conditions varient selon les régions et les activités.",
      "RELIER LES FACTEURS\nProduire, transformer et vendre demandent des compétences, de l’énergie, des transports, du financement et des règles fiables. Une route peut relier une zone agricole à un marché, mais son état et son entretien comptent. L’éducation et la santé contribuent aux capacités humaines. Pour analyser une carte, localise ressources, axes, villes et littoral ; explique leurs relations plutôt que de réciter une liste sans lien.",
      "ÉTUDE DE CAS FICTIVE\nUne coopérative dispose d’un produit agricole mais perd une partie de sa récolte faute de stockage. Une route et un entrepôt peuvent réduire des pertes, à condition d’être accessibles et entretenus. Ce cas montre qu’un atout naturel ne suffit pas seul. Le développement doit aussi tenir compte de l’emploi, de la répartition des bénéfices et de l’environnement ; une hausse de production ne décrit pas à elle seule le bien-être de toute la population."
    ],
    "workedSteps": [
      "Classer la ressource agricole comme atout naturel.",
      "Repérer route, stockage et formation comme facteurs complémentaires.",
      "Expliquer comment ils relient production et marché.",
      "Préciser la condition : équipements accessibles et entretenus."
    ],
    "questions": [
      {
        "prompt": "Quel exemple relève d’une infrastructure ?",
        "options": [
          "Une route reliant la production au marché",
          "Une variété de sol",
          "Une pluie saisonnière"
        ],
        "answer": "Une route reliant la production au marché",
        "explanation": "Une route est un équipement construit, distinct d’une condition naturelle."
      },
      {
        "prompt": "Pourquoi une ressource ne garantit-elle pas à elle seule le développement ?",
        "options": [
          "Elle doit être valorisée par des moyens et des compétences",
          "Elle produit toujours des revenus sans travail",
          "Elle supprime toutes les inégalités"
        ],
        "answer": "Elle doit être valorisée par des moyens et des compétences",
        "explanation": "Les ressources ont besoin d’organisation, de compétences et d’équipements."
      },
      {
        "prompt": "Dans le cas fictif, à quoi sert surtout un entrepôt adapté ?",
        "options": [
          "À limiter certaines pertes de récolte",
          "À supprimer toute contrainte économique",
          "À modifier automatiquement le climat"
        ],
        "answer": "À limiter certaines pertes de récolte",
        "explanation": "Le stockage peut réduire des pertes ; son efficacité dépend de son usage et de son entretien."
      }
    ],
    "checkpoint": {
      "prompt": "Un atout naturel garantit automatiquement la prospérité de toute la population.",
      "answer": "Faux",
      "explanation": "La valorisation, l’accès aux moyens et la répartition des bénéfices comptent également."
    }
  },
  "les-secteurs-d-activites-economiques-de-la-cote-d-ivoire": {
    "sections": [
      "DISTINGUER LES ACTIVITÉS\nLe primaire extrait ou produit des ressources : agriculture, pêche, élevage, exploitation minière. Le secondaire transforme les matières et comprend notamment l’industrie et la construction. Le tertiaire regroupe les services : transport, commerce, enseignement, santé et communications. Le classement porte sur l’activité réalisée, pas sur la richesse ou l’importance sociale de la personne qui l’exerce.",
      "SUIVRE UNE FILIÈRE\nDans une filière de cacao, cultiver et récolter relève du primaire ; transformer les fèves dans une usine relève du secondaire ; transporter ou vendre relève du tertiaire. Ces activités sont liées : une transformation peut être freinée par un transport difficile ou un manque d’énergie. Une entreprise peut réunir plusieurs activités ; il faut alors préciser celle que la question demande de classer.",
      "LIRE UN TABLEAU ÉCONOMIQUE\nRepère titre, territoire, période, unité et source. Des parts de l’emploi ne sont pas identiques aux parts de la valeur produite : on ne les compare pas comme s’il s’agissait de la même mesure. Exemple fictif : si un tableau donne 40 travailleurs dans le primaire sur 100, la part est 40 %. Cela ne prouve pas que le secteur produit 40 % de la richesse. Décris les données avant de proposer une explication."
    ],
    "workedSteps": [
      "Activité : transformer des fèves dans une usine.",
      "Repérer le verbe transformer, et non seulement le produit agricole.",
      "Classer au secondaire.",
      "Relier l’usine aux producteurs en amont et aux transporteurs/commerçants en aval."
    ],
    "questions": [
      {
        "prompt": "Une usine qui transforme le cacao relève de quel secteur ?",
        "options": [
          "Secondaire",
          "Primaire uniquement parce que le cacao est agricole",
          "Tertiaire uniquement parce qu’elle vend"
        ],
        "answer": "Secondaire",
        "explanation": "Le classement porte ici sur la transformation industrielle."
      },
      {
        "prompt": "Le transport des fèves par camion est une activité…",
        "options": [
          "tertiaire",
          "primaire",
          "sans secteur possible"
        ],
        "answer": "tertiaire",
        "explanation": "Le transport fournit un service, même s’il porte sur un produit agricole."
      },
      {
        "prompt": "Dans le tableau fictif, 40 travailleurs sur 100 représentent…",
        "options": [
          "40 % de l’emploi observé",
          "40 % de toute richesse nécessairement",
          "400 % de l’emploi"
        ],
        "answer": "40 % de l’emploi observé",
        "explanation": "40÷100×100=40 %. L’indicateur concerne les travailleurs, pas la valeur produite."
      }
    ],
    "checkpoint": {
      "prompt": "La part d’un secteur dans l’emploi est toujours égale à sa part dans la production.",
      "answer": "Faux",
      "explanation": "Emploi et valeur produite sont deux indicateurs différents."
    }
  },
  "les-problemes-du-developpement-economique-de-la-cote-d-ivoire": {
    "sections": [
      "IDENTIFIER LES OBSTACLES\nLes difficultés peuvent concerner la dépendance à quelques produits, la transformation locale, l’accès à l’emploi, les inégalités territoriales, les équipements et l’environnement. Les situations ne sont pas identiques partout. Une ressource exportée à faible transformation peut exposer les producteurs aux variations de prix. Il faut expliquer le mécanisme au lieu d’attribuer tous les problèmes à une cause unique.",
      "RELIER CAUSES ET EFFETS\nDes routes dégradées peuvent allonger les trajets, augmenter les pertes et rendre un marché moins accessible. Un manque de formation peut gêner le fonctionnement d’un équipement. Les réponses possibles associent infrastructures, compétences, diversification, accès aux services et gestion durable. Toute solution a des coûts et des conditions ; construire un bâtiment sans entretien ou personnel ne garantit pas le service attendu.",
      "EXEMPLE FICTIF ET BILAN\nUne coopérative souhaite transformer une partie de sa récolte localement. Elle doit comparer débouchés, coût des machines, énergie, formation et entretien. La transformation peut créer de la valeur et des emplois, mais elle n’est pas automatiquement rentable ni accessible à tous. Pour rédiger un bilan, associe un obstacle, un effet et une réponse argumentée ; distingue croissance de la production, réduction des inégalités et préservation des ressources."
    ],
    "workedSteps": [
      "Obstacle fictif : pertes importantes avant l’arrivée au marché.",
      "Cause à examiner : transport ou stockage inadapté.",
      "Effet : moins de produits vendables et revenu réduit.",
      "Réponse : améliorer stockage/transport avec entretien et formation, puis contrôler les résultats."
    ],
    "questions": [
      {
        "prompt": "Pourquoi diversifier les activités économiques ?",
        "options": [
          "Pour limiter certaines dépendances à un seul produit",
          "Pour supprimer tout risque possible",
          "Pour rendre inutiles les compétences"
        ],
        "answer": "Pour limiter certaines dépendances à un seul produit",
        "explanation": "La diversification peut réduire l’exposition à une seule activité, sans annuler tous les risques."
      },
      {
        "prompt": "Une usine nouvelle garantit-elle automatiquement le développement ?",
        "options": [
          "Non, énergie, compétences, entretien et marchés comptent",
          "Oui, le bâtiment suffit",
          "Oui, elle annule toute inégalité"
        ],
        "answer": "Non, énergie, compétences, entretien et marchés comptent",
        "explanation": "L’équipement doit fonctionner et répondre à une demande dans des conditions adaptées."
      },
      {
        "prompt": "Quelle réponse relie un obstacle et un moyen pertinent ?",
        "options": [
          "Stockage adapté pour limiter des pertes de récolte",
          "Peindre une route pour supprimer toutes les distances",
          "Supprimer la formation pour mieux utiliser les machines"
        ],
        "answer": "Stockage adapté pour limiter des pertes de récolte",
        "explanation": "La réponse doit agir sur le mécanisme identifié, avec des conditions de mise en œuvre."
      }
    ],
    "checkpoint": {
      "prompt": "Une solution économique n’a jamais de coût ni de condition de réussite.",
      "answer": "Faux",
      "explanation": "Son financement, ses moyens, son entretien et ses effets doivent être examinés."
    }
  },
  "etude-economique-de-l-afrique": {
    "sections": [
      "PARTIR DE LA DIVERSITÉ\nLe continent africain regroupe des espaces et des économies variés. Ressources agricoles, minières, énergétiques, activités industrielles et services ne se distribuent pas uniformément. Littoraux, villes et espaces intérieurs peuvent avoir des accès différents aux équipements et marchés. Évite de décrire un seul pays comme s’il représentait tous les autres. Délimite l’échelle : continent, région, pays ou espace local.",
      "ÉTUDIER LES INDICATEURS\nUn tableau ou une carte doit être lu avec titre, date, unité, territoire et source. Population, emploi, production et échanges mesurent des aspects différents. Pour comparer, utilise des données compatibles et suffisamment contextualisées. Une hausse de production peut coexister avec des inégalités ; une moyenne nationale ne dit pas comment chaque groupe vit. Sans chiffres vérifiés et datés, n’invente pas de classement actuel.",
      "CHAÎNES ET COMPLÉMENTARITÉS\nL’extraction ou la culture, la transformation, la logistique et la vente forment des chaînes d’activités. Les échanges régionaux peuvent valoriser des complémentarités, mais transports, règles et moyens de paiement influencent leur fonctionnement. Un diagnostic distingue ressources disponibles et capacités de les transformer en biens ou services utiles. Les enjeux concernent aussi formation, accès aux services, emploi et gestion de l’environnement."
    ],
    "workedSteps": [
      "Lire une carte en identifiant son espace et sa date.",
      "Décrire deux contrastes réellement visibles, sans inventer de chiffres.",
      "Chercher les facteurs possibles : ressources, transports, activités et règles.",
      "Présenter les limites du document avant de généraliser au continent."
    ],
    "questions": [
      {
        "prompt": "Pourquoi parler de diversité économique africaine ?",
        "options": [
          "Les pays et régions ont des ressources et activités différentes",
          "Toutes les économies ont une structure identique",
          "Un seul cas décrit tout le continent"
        ],
        "answer": "Les pays et régions ont des ressources et activités différentes",
        "explanation": "L’analyse doit tenir compte des différences d’espace, d’activités et de conditions."
      },
      {
        "prompt": "Une moyenne nationale décrit-elle exactement la situation de chaque personne ?",
        "options": [
          "Non, elle peut masquer des différences",
          "Oui, toutes les personnes ont la même situation",
          "Oui, elle remplace toute enquête"
        ],
        "answer": "Non, elle peut masquer des différences",
        "explanation": "Un indicateur agrégé ne donne pas la distribution des situations individuelles."
      },
      {
        "prompt": "Que faut-il vérifier avant de comparer deux données ?",
        "options": [
          "Leur date, leur unité et ce qu’elles mesurent",
          "Seulement leur couleur sur la carte",
          "Uniquement le nombre de chiffres"
        ],
        "answer": "Leur date, leur unité et ce qu’elles mesurent",
        "explanation": "Des indicateurs incompatibles conduisent à des comparaisons trompeuses."
      }
    ],
    "checkpoint": {
      "prompt": "Un exemple d’un seul pays suffit toujours à caractériser toute l’Afrique.",
      "answer": "Faux",
      "explanation": "L’échelle et la diversité des situations doivent être respectées."
    }
  },
  "la-place-de-l-afrique-dans-la-mondialisation": {
    "sections": [
      "COMPRENDRE LES FLUX\nLa mondialisation intensifie des relations entre espaces par les échanges de biens, services, capitaux, informations et les mobilités humaines. Les espaces africains y participent de manières diverses : exportations, importations, transports, activités numériques ou échanges culturels. Être relié au monde ne signifie pas occuper la même place dans les chaînes de production ni bénéficier également des échanges.",
      "OPPORTUNITÉS ET DÉPENDANCES\nUn marché plus large peut offrir des débouchés ; une dépendance à un produit ou à un fournisseur peut rendre vulnérable à une perturbation. La transformation locale, les compétences, l’énergie et la logistique peuvent augmenter la valeur créée, mais ne suppriment pas automatiquement les contraintes. Les décisions d’entreprises, d’États et d’organisations influencent la répartition des activités. Il faut étudier qui produit, transforme, transporte et vend.",
      "ÉTUDE DE CAS FICTIVE\nUne coopérative exporte un produit brut puis envisage un produit transformé. Pour comparer, elle doit tenir compte du prix de vente et des coûts supplémentaires, pas seulement d’un prix final plus élevé. À l’échelle d’un territoire, on examine aussi emplois, compétences, effets sociaux et environnementaux. Une réponse équilibrée montre à la fois les possibilités des connexions et les dépendances ; elle ne décrit l’Afrique ni comme absente du monde ni comme uniformément intégrée."
    ],
    "workedSteps": [
      "Repérer les flux d’un document : produits, informations ou personnes.",
      "Identifier les acteurs et étapes de la filière.",
      "Distinguer valeur finale vendue et coûts de transformation.",
      "Présenter une opportunité et une dépendance, chacune reliée à un mécanisme précis."
    ],
    "questions": [
      {
        "prompt": "Quel exemple constitue un flux d’information ?",
        "options": [
          "L’envoi de données entre entreprises",
          "Seulement le déplacement d’une cargaison",
          "La présence immobile d’une montagne"
        ],
        "answer": "L’envoi de données entre entreprises",
        "explanation": "L’information est l’une des composantes des relations mondialisées."
      },
      {
        "prompt": "Pourquoi ne pas comparer seulement les prix brut et transformé ?",
        "options": [
          "La transformation a aussi des coûts",
          "Le prix final est toujours un bénéfice net",
          "Les machines et l’énergie sont toujours gratuites"
        ],
        "answer": "La transformation a aussi des coûts",
        "explanation": "La valeur vendue et le résultat après coûts ne sont pas identiques."
      },
      {
        "prompt": "Quelle formulation est équilibrée ?",
        "options": [
          "Les connexions offrent des possibilités et peuvent créer des dépendances",
          "L’Afrique n’a aucun échange mondial",
          "Tous les espaces participent de façon identique"
        ],
        "answer": "Les connexions offrent des possibilités et peuvent créer des dépendances",
        "explanation": "Les situations varient selon activités, acteurs, infrastructures et relations."
      }
    ],
    "checkpoint": {
      "prompt": "Tous les territoires africains occupent exactement la même place dans les échanges mondiaux.",
      "answer": "Faux",
      "explanation": "Les formes et niveaux d’intégration varient selon les espaces et activités."
    }
  }
};
