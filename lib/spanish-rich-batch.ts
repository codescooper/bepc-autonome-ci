import type {RichLesson,TestItem} from './rich-lessons';

// Original revision lessons and examples. The external references verify language
// points; their texts are not copied and the lessons need no remote resource.
const choice=(id:string,prompt:string,options:string[],answer:string,explanation:string,difficulty:1|2|3=1):TestItem=>({id:'es-'+id,locale:'es',type:'mcq',prompt,options,answer,explanation,difficulty});
const fill=(id:string,prompt:string,answer:string,explanation:string,difficulty:1|2|3=2):TestItem=>({id:'es-'+id,locale:'es',type:'fill',prompt,answer,explanation,difficulty});
const open=(id:string,prompt:string,explanation:string):TestItem=>({id:'es-'+id,locale:'es',type:'short',prompt,answer:'réponse ouverte',explanation,difficulty:3});

export const spanishRichBatch:RichLesson[]=[
 {
  id:'la-decouverte-du-monde-hispanique',subject:'espagnol',title:'La découverte du monde hispanique',
  why:'Situer les locuteurs et les cultures aide à comprendre les textes, à présenter un pays sans stéréotype et à utiliser les nationalités en espagnol.',
  prerequisites:['Repérer un pays et un continent','Reconnaître le sujet d’une phrase','Connaître yo, tú, él et ella'],
  simple:'Le monde hispanophone rassemble des personnes et des communautés qui parlent espagnol. Il ne se limite pas à l’Espagne : il concerne aussi l’Amérique et l’Afrique, notamment la Guinée équatoriale. Pour présenter quelqu’un, on peut dire « Es de México » ou « Es mexicana ».',
  detailed:`1. Nommer la langue et situer les pays
Español et castellano sont deux noms employés pour la langue espagnole. España se trouve en Europe ; México, Colombia et Argentina se trouvent en Amérique. Guinea Ecuatorial se trouve en Afrique et l’espagnol y est une langue officielle. La présence de l’espagnol n’efface pas les autres langues d’un pays. Évite de présenter toutes les populations comme identiques : les cultures, les accents et les histoires sont variés.

2. Distinguer des ensembles
Hispanohablante désigne quelqu’un qui parle espagnol. Hispanoamérica désigne les pays américains de langue espagnole ; España n’en fait donc pas partie. Latinoamérica est un ensemble plus large : le Brésil y est généralement inclus, mais sa langue principale est le portugais. Un texte peut parler d’une communauté hispanophone sans que tout le pays ait l’espagnol pour langue principale. Appuie ta réponse sur ce que le texte dit réellement.

3. Présenter une origine et une nationalité
Ser de + lieu indique l’origine : Soy de Costa de Marfil ; Ana es de España. Avec une nationalité, on écrit normalement une minuscule : española, mexicano, colombiana, ecuatoguineano, marfileña. Les formes en -o font souvent leur féminin en -a : mexicano/mexicana. Apprends les formes par paires : ecuatoguineano/ecuatoguineana et marfileño/marfileña changent aussi selon le genre. D’autres adjectifs, comme costarricense, gardent la même forme au masculin et au féminin ; vérifie donc le mot utilisé. Español devient española. Le pluriel se construit selon le mot : españoles, españolas. Ne recopie pas automatiquement la majuscule du français.

4. Lire un court document original
« Me llamo Lina. Soy marfileña y vivo en Abidjan. Aprendo español para conversar con jóvenes de otros países. Mi amiga Elena es mexicana y vive en México. Nos interesa conocer nuestras costumbres sin pensar que todas las familias viven de la misma manera. » Lina est ivoirienne, Elena est mexicaine. Le texte ne donne ni leur âge ni leur école : ces informations sont absentes, même si tu peux les imaginer.

5. Rédiger sur ton cahier
Présente un pays en trois phrases : son nom, le continent et une information vérifiée. Puis présente une personne fictive avec son origine et sa nationalité. Modèle : Colombia está en América. Pablo es de Colombia. Es colombiano. Utilise estar pour situer le pays et ser pour l’origine ou la nationalité. Relis les accents, la minuscule de la nationalité et l’accord avec la personne. Ce sont des modèles d’apprentissage, pas des informations sur une personne réelle.`,
  analogy:'Une langue relie des personnes comme un pont ; le pont ne rend pas identiques les lieux qu’il relie.',
  workedSteps:['Lis : « Elena es mexicana y vive en México. »','Repère le nom : Elena.','Cherche l’origine ou la nationalité : mexicana.','Réponds à « ¿De dónde es Elena? » : Es de México.','Vérifie que tu n’as pas ajouté une information absente du texte.'],
  commonErrors:[{error:'Confondre Amérique latine et Amérique hispanophone.',fix:'Le Brésil est latino-américain, mais on y parle principalement portugais ; distingue langue et ensemble géographique.'},{error:'Mettre systématiquement une majuscule aux adjectifs de nationalité.',fix:'Écris une minuscule : marfileña, española, mexicana.'},{error:'Inventer une information pour compléter une réponse de lecture.',fix:'Si le texte ne donne pas l’information, signale son absence au lieu de deviner.'}],
  memoryTip:'Origine : ser de + pays. Nationalité : ser + adjectif accordé. Localisation : estar en + lieu.',
  summary:['Español/castellano : deux noms de la langue','Des communautés hispanophones sur plusieurs continents','Origine et nationalité avec ser','Nationalités en minuscules','Une réponse de lecture doit être justifiée par le document'],
  remediation:[{errorTag:'origines',message:'Origine, nationalité et localisation sont confondues.',action:'Écris trois colonnes : Es de México / Es mexicana / Está en México. Compare leurs fonctions.'}],
  tests:[
   choice('monde-continent','En espagnol, quel continent correspond à España ?',['Europa','África','América'],'Europa','España se situe en Europe : Europa.'),
   choice('monde-afrique','Dans quel pays africain l’espagnol est-il une langue officielle ?',['Guinea Ecuatorial','Costa de Marfil','Senegal'],'Guinea Ecuatorial','La Guinée équatoriale est un pays africain où l’espagnol est langue officielle.'),
   choice('monde-bresil','La langue principale du Brésil est…',['el portugués','el español','el francés'],'el portugués','Ne confonds pas Latinoamérica et Hispanoamérica : le Brésil est principalement lusophone.'),
   fill('monde-origine','Complète avec le verbe : Ana ___ de España.','es','L’origine se formule avec ser de : Ana es de España.'),
   fill('monde-nationalite','Complète au féminin singulier : Pablo es mexicano ; Elena es ___.','mexicana','La terminaison -o devient ici -a ; la nationalité prend une minuscule.'),
   choice('monde-lecture','Dans le texte original du cours, quelle phrase parle correctement de Lina ?',['Es marfileña.','Es mexicana.','Tiene dieciséis años.'],'Es marfileña.','Le texte dit Soy marfileña. Il ne donne pas l’âge de Lina.'),
   choice('monde-absence','Le texte original indique-t-il l’âge d’Elena ?',['No se indica.','Tiene quince años.','Tiene catorce años.'],'No se indica.','On ne peut pas inventer un âge absent du texte.'),
   fill('monde-localisation','Complète : Colombia ___ en América.','está','Pour situer un pays, on utilise estar : está. L’accent fait partie de la forme.'),
   open('monde-production','Sur ton cahier, présente une personne fictive et son pays en trois phrases espagnoles.','Compare : une origine avec ser de, une nationalité accordée et en minuscule, une localisation avec estar en. Exemple possible : Rosa es de España. Es española. España está en Europa. Plusieurs réponses sont possibles ; fais vérifier les faits et la langue.')
  ]
 },
 {
  id:'la-presentation-des-civilites',subject:'espagnol',title:'La présentation des civilités',
  why:'Saluer, demander un nom et se présenter permettent de commencer une conversation ou une production écrite avec un registre cohérent.',
  prerequisites:['Pronoms yo, tú, él, ella','Différence entre parler à quelqu’un et parler de quelqu’un','Vocabulaire de base : nom, âge, ville'],
  simple:'Pour te présenter : « Hola, me llamo Awa. Soy marfileña. Tengo quince años y vivo en Bouaké. » Pour parler poliment à un adulte, on peut employer usted, qui se conjugue à la troisième personne : « ¿Cómo se llama usted? »',
  detailed:`1. Choisir une salutation
Hola convient à de nombreux échanges courants. Buenos días, buenas tardes et buenas noches permettent d’adapter la salutation au moment et à la situation. On peut prendre congé avec Adiós, Hasta luego ou Hasta mañana. Une formule de politesse doit avoir une fonction : Gracias remercie, Por favor accompagne une demande, Perdón permet de s’excuser ou d’attirer poliment l’attention. On répond souvent De nada à Gracias.

2. Dire son nom et demander celui d’une autre personne
Le verbe llamarse se construit avec un pronom : me llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman. Dans « ¿Cómo te llamas? », te correspond à tú. La réponse « Me llamo Awa » change de personne : on ne recopie pas te. Pour présenter quelqu’un : Se llama Carlos. Pour poser la question à une personne vouvoyée : ¿Cómo se llama usted? Le nom propre garde sa majuscule.

3. Dire son âge, son origine et son lieu de vie
L’âge se construit avec tener, pas avec ser : Tengo quince años. Tú tienes catorce años ; ella tiene dieciséis años. L’origine se dit Soy de Costa de Marfil et la nationalité Soy marfileña ou Soy marfileño selon la personne. Pour le lieu de vie : Vivo en Daloa ; vivimos en Abidjan. L’expression soy estudiante suffit pour dire que l’on est élève. Ne traduis pas chaque mot d’une phrase française : choisis d’abord la structure espagnole.

4. Garder le même registre
Avec un camarade : ¿Cómo estás? ¿Cómo te llamas? Avec un adulte que tu vouvoies : ¿Cómo está usted? ¿Cómo se llama usted? Usted désigne une personne à qui l’on parle mais demande la troisième personne du verbe : usted es, usted tiene, usted vive. Pour plusieurs personnes, ustedes se conjugue comme ellos/ellas : ustedes son, tienen, viven. L’usage du vouvoiement dépend de la situation et du pays ; dans un exercice, suis la consigne de registre.

5. Construire un échange court original
« — Buenos días, señora. ¿Cómo está usted? — Muy bien, gracias. ¿Cómo te llamas? — Me llamo Awa. Tengo quince años y soy estudiante. — Mucho gusto, Awa. — Igualmente. » Les deux interlocuteurs n’emploient pas nécessairement le même registre : l’élève vouvoie l’adulte, qui tutoie l’élève. Une présentation écrite garde une organisation simple : salutation, nom, deux renseignements pertinents, formule finale.

6. Vérifier ton brouillon
Souligne le sujet de chaque verbe. Relie me à yo, te à tú et se à él/ella/usted. Entoure tener si tu donnes un âge. Vérifie les accents de días, cómo et años, puis lis la phrase à voix haute. Tu peux t’enregistrer avec un outil local si tu en disposes, mais l’enregistrement n’est pas nécessaire pour utiliser ce cours hors ligne.`,
  analogy:'Une présentation est une petite carte de visite orale : peu d’informations, mais elles doivent permettre d’identifier la bonne personne.',
  workedSteps:['Consigne : présente-toi à un professeur en espagnol.','Choisis une salutation : Buenos días.','Annonce ton nom : Me llamo Awa.','Ajoute l’âge avec tener : Tengo quince años.','Ajoute une information pertinente : Soy estudiante y vivo en Daloa.','Termine poliment et vérifie la cohérence du registre.'],
  commonErrors:[{error:'Dire « Soy quince años ».',fix:'En espagnol, on a un âge : Tengo quince años.'},{error:'Répondre « Te llamas Awa » pour parler de soi.',fix:'Passe de la personne de la question à celle de la réponse : me llamo.'},{error:'Mélanger tú et usted dans la même adresse.',fix:'Choisis tú + te + deuxième personne, ou usted + se + troisième personne.'}],
  memoryTip:'Nom : me llamo. Âge : tengo… años. Origine : soy de. Ville : vivo en.',
  summary:['Saluer selon la situation','Llamarse exige un pronom adapté','Tener pour l’âge','Usted avec la troisième personne','Une présentation reste courte et organisée'],
  remediation:[{errorTag:'personnes',message:'Les pronoms et les verbes ne correspondent pas à la même personne.',action:'Réécris un dialogue question/réponse en reliant tú→te llamas et yo→me llamo.'}],
  tests:[
   choice('civilites-merci','Quelle réponse convient à « Gracias » ?',['De nada.','Me llamo.','Hasta mañana.'],'De nada.','De nada répond à un remerciement.'),
   fill('civilites-nom','Complète : Yo ___ llamo Awa.','me','Le pronom de llamarse à la première personne est me.'),
   fill('civilites-age','Complète avec le verbe : Yo ___ quince años.','tengo','L’âge se construit avec tener : yo tengo.'),
   choice('civilites-usted','Quelle question vouvoie une seule personne ?',['¿Cómo se llama usted?','¿Cómo te llamas usted?','¿Cómo me llamo usted?'],'¿Cómo se llama usted?','Usted prend se llama, troisième personne.'),
   fill('civilites-vivre','Complète au présent : Nosotros ___ en Abidjan. (vivir)','vivimos','La forme de vivir à nosotros est vivimos.'),
   choice('civilites-registre','Complète en vouvoyant : ¿Cómo ___ usted?',['está','estás','estoy'],'está','Usted se conjugue à la troisième personne du singulier : está.'),
   fill('civilites-annees','Recopie correctement le mot espagnol pour « ans » : Tengo quince ___.','años','La lettre ñ est distincte de n : años.'),
   choice('civilites-reponse','À « ¿Cómo te llamas? », quelle réponse parle de toi ?',['Me llamo Awa.','Te llamas Awa.','Se llaman Awa.'],'Me llamo Awa.','La réponse adopte la première personne : me llamo.'),
   open('civilites-dialogue','Écris un dialogue original de quatre répliques avec une salutation, une demande de nom, une présentation et une formule de congé.','Vérifie les pronoms de llamarse, tener pour l’âge, le registre et les signes ¿?. Exemple de structure : Hola → ¿Cómo te llamas? → Me llamo… → Hasta luego. Il n’y a pas une seule rédaction valable ; cette production reste à confirmer.')
  ]
 },
 {
  id:'l-echange-d-information',subject:'espagnol',title:'L’échange d’information',
  why:'Comprendre ce qui est demandé, repérer une information dans un texte et répondre sans inventer sont essentiels pour la compréhension écrite et les échanges.',
  prerequisites:['Présent de ser, estar, tener et vivir','Pronoms personnels','Salutations et présentation'],
  simple:'On choisit le mot interrogatif selon l’information cherchée : quién pour une personne, dónde pour un lieu, cuándo pour un moment, cómo pour une manière et por qué pour une raison. Une réponse de lecture s’appuie sur le texte, pas sur une supposition.',
  detailed:`1. Associer chaque question à une information
¿Quién? cherche une personne ; ¿Dónde? un lieu ; ¿Cuándo? un moment ; ¿Cómo? une manière ou un état ; ¿Cuántos?/¿Cuántas? une quantité ; ¿Por qué? une cause. ¿Qué? permet notamment de demander une chose, une activité ou une explication. Exemples originaux : ¿Quién estudia? — Awa. ¿Dónde vive? — En Daloa. ¿Cuándo empieza la clase? — A las ocho. ¿Cuántos libros tiene? — Tres. ¿Por qué lee? — Porque quiere aprender.

2. Observer l’écriture de la question
Une question directe s’encadre par ¿ et ?. Les interrogatifs portent un accent lorsqu’ils sont interrogatifs : qué, quién, dónde, cuándo, cómo, cuánto. Por qué s’écrit en deux mots pour demander la raison ; porque, en un mot et sans accent, introduit généralement la réponse causale. Pour l’origine, la préposition reste utile : ¿De dónde eres? Pour l’heure : ¿A qué hora empieza la clase? Il ne faut pas ajouter un auxiliaire comme dans l’anglais « do ».

3. Lire d’abord globalement, puis chercher la preuve
Texte original : « Awa vive en Daloa con su familia. Los lunes va a la biblioteca después de clase. Allí lee cuentos y prepara sus ejercicios de español con dos compañeras. La biblioteca abre a las ocho de la mañana. Awa vuelve a casa a las cinco de la tarde porque ayuda a su hermano. » Une première lecture identifie la personne, les lieux et l’activité générale. Une seconde lecture souligne les noms, les heures et les connecteurs. On répond ensuite avec une phrase courte adaptée à la question.

4. Ne pas confondre des renseignements voisins
Le texte dit que la bibliothèque ouvre à huit heures ; il ne dit pas qu’Awa y arrive à huit heures. Il dit qu’elle y va les lundis ; il ne dit pas qu’elle y va tous les jours. « Con dos compañeras » indique deux camarades, pas le nombre total de personnes dans le bâtiment. Pour un vrai/faux, cherche l’énoncé précis du texte qui confirme ou contredit la proposition. Une information simplement absente ne doit pas devenir un fait inventé.

5. Choisir hay ou estar quand on donne un renseignement
Hay signale l’existence : Hay una biblioteca en el barrio. Avec une chose déjà identifiée, on peut la situer : La biblioteca está cerca del colegio. On dit hay au présent quel que soit le nombre : Hay un libro ; hay tres libros. Pour informer sur une personne précise, accorde le verbe : Awa vive… ; sus compañeras viven… . Les pronoms de reprise doivent désigner clairement la bonne personne.

6. Comprendre des mots indéfinis et la négation
Alguien désigne quelqu’un ; nadie, personne dans une phrase négative. Algo désigne quelque chose ; nada, rien. Compare Alguien está aquí / No hay nadie aquí et Tengo algo / No tengo nada. Quand nadie ou nada précède le verbe, on ne rajoute normalement pas no : Nadie responde. Après le verbe, une négation est nécessaire dans ces modèles : No responde nadie. Nunca s’oppose à siempre pour la fréquence. Algún/alguna et ningún/ninguna s’accordent avec le nom : alguna pregunta ; ninguna pregunta ; ningún libro. Ne retire pas une négation en recopiant une preuve du texte : tu inverserais son sens.

7. Rédiger une réponse utile
À « ¿Por qué vuelve Awa a casa a las cinco? », écris « Porque ayuda a su hermano ». N’ajoute pas « porque está enferma », absent du texte. Dans ton cahier, fais un tableau Question / Mot-clé / Preuve / Réponse. Relis chaque réponse pour vérifier qu’elle correspond au type d’information demandé et qu’elle ne copie pas une phrase inutilement longue.`,
  analogy:'Un interrogatif est une étiquette sur un tiroir : il indique si tu dois chercher une personne, un lieu, un moment ou une raison.',
  workedSteps:['Question : ¿Dónde vive Awa?','Repère dónde : on cherche un lieu.','Dans le texte, trouve « Awa vive en Daloa ».','Réponds : Vive en Daloa.','Contrôle le sujet : on parle d’Awa, donc vive, pas vivo.','Compare la réponse à la preuve du texte.'],
  commonErrors:[{error:'Confondre l’heure d’ouverture et l’heure d’arrivée d’une personne.',fix:'Associe chaque heure à son verbe : abre n’est pas llega.'},{error:'Écrire porque pour une question de cause.',fix:'Question : ¿Por qué…? Réponse : Porque… .'},{error:'Déduire une réponse qui n’est pas donnée.',fix:'Note « no se indica » quand l’exercice le permet et que l’information manque.'}],
  memoryTip:'Question → type d’information → preuve dans le texte → réponse courte.',
  summary:['Interrogatifs accentués','Por qué demande la cause ; porque y répond','Hay annonce une existence','Estar situe un élément identifié','Une réponse doit être prouvée par le texte'],
  remediation:[{errorTag:'lecture',message:'La réponse ne correspond pas au renseignement demandé.',action:'Entoure l’interrogatif puis souligne uniquement la phrase qui fournit cette information.'}],
  tests:[
   choice('info-lieu','Quel mot demande un lieu ?',['Dónde','Quién','Cuándo'],'Dónde','Dónde demande où se trouve ou se produit quelque chose.'),
   fill('info-texte-lieu','Dans le texte original, Awa vive en ___. Réponds avec la ville.','Daloa','La première phrase indique Awa vive en Daloa.'),
   fill('info-compagnes','Dans le texte, combien de compañeras préparent les exercices avec Awa ? Écris le nombre en lettres espagnoles.','dos','Le texte indique con dos compañeras.'),
   choice('info-cause','Quelle réponse correspond à « ¿Por qué vuelve Awa a casa? » ?',['Porque ayuda a su hermano.','En Daloa.','Los lunes.'],'Porque ayuda a su hermano.','Porque introduit la raison explicitement fournie par le texte.'),
   choice('info-inference','Le texte permet-il d’affirmer qu’Awa arrive à la bibliothèque à huit heures ?',['No se indica.','Sí, llega a las ocho.','No, llega a las nueve.'],'No se indica.','L’heure d’ouverture est donnée, pas son heure d’arrivée.'),
   fill('info-hay','Complète : En el barrio ___ una biblioteca.','hay','Hay présente l’existence d’une bibliothèque.'),
   fill('info-estar','Complète : La biblioteca ___ cerca del colegio.','está','La bibliothèque est identifiée ; on la situe avec está.'),
   choice('info-pourquoi','Quelle graphie convient pour demander une raison ?',['¿Por qué estudias?','¿Porque estudias?','¿Porqué estudias?'],'¿Por qué estudias?','L’interrogation de cause emploie por qué, deux mots avec accent.'),
   fill('info-quand','Complète l’interrogatif pour demander « quand » : ¿___ empieza la clase?','Cuándo','L’interrogatif cuándo porte un accent.'),
   choice('info-personne-negative','Quelle phrase signifie « Personne ne répond » ?',['Nadie responde.','Alguien responde.','Siempre responde.'],'Nadie responde.','Nadie devant le verbe porte ici la négation ; quelqu’un se dit alguien.'),
   fill('info-aucune','Complète au féminin : No tengo ___ pregunta. (aucune)','ninguna','Pregunta est féminin singulier : ninguna pregunta.'),
   choice('info-rien','Quel mot correspond à « quelque chose », par opposition à nada ?',['algo','nadie','nunca'],'algo','Algo signifie quelque chose ; nada signifie rien dans ces modèles négatifs.'),
   open('info-production','À partir du texte d’Awa, écris deux questions en espagnol et leurs réponses, dont une question de cause.','Une question doit demander une information présente dans le texte. Vérifie l’interrogatif accentué, les signes ¿?, l’accord du verbe et la preuve. La réponse causale peut commencer par Porque. Plusieurs formulations sont valables ; comparaison humaine requise.')
  ]
 },
 {
  id:'l-expression-d-opinion',subject:'espagnol',title:'L’expression d’opinion',
  why:'Exprimer une position, la justifier et répondre avec respect permet de produire un paragraphe argumenté au lieu d’aligner des phrases sans lien.',
  prerequisites:['Présent de l’indicatif','Connecteurs de cause simples','Distinguer une information d’un jugement'],
  simple:'Pour donner ton avis, utilise « En mi opinión… », « Creo que… » ou « Pienso que… ». Ajoute une raison avec porque et un exemple avec por ejemplo. Un avis n’est pas démontré par la seule phrase « me gusta ».',
  detailed:`1. Annoncer une position identifiable
En mi opinión, estudiar en grupo es útil. Creo que la lectura ayuda a aprender. Pienso que debemos cuidar la escuela. Ces expressions indiquent que l’on présente un point de vue. Un fait vérifiable, comme « La biblioteca abre a las ocho », n’a pas la même fonction qu’un jugement tel que « La biblioteca es el mejor lugar para estudiar ». Pour comprendre un texte, cherche qui parle, quelle position est défendue et quelles raisons sont données.

2. Justifier plutôt que répéter
La question de contrôle est « ¿Por qué? ». Répéter útil, importante ou bueno ne suffit pas à fournir une raison. Compare : « El deporte es bueno porque es bueno » ne développe pas l’idée. « El deporte es útil porque permite moverse y cooperar » apporte une explication. La raison doit avoir un lien avec la thèse. Un exemple concret peut ensuite l’illustrer : « Por ejemplo, un equipo aprende a respetar reglas comunes ».

3. Organiser un paragraphe
Primero ou en primer lugar annonce un premier point ; además ajoute un argument ; sin embargo introduit une opposition ou une limite ; por eso et por lo tanto peuvent exprimer une conséquence ; en conclusión conclut. Ne les utilise pas au hasard. Une phrase commençant par sin embargo doit réellement faire apparaître une opposition. Les phrases gagnent à rester courtes : une position, une raison, un exemple, puis éventuellement une limite.

4. Accepter ou contester poliment
Estoy de acuerdo con esta idea signifie que l’on partage cette idée. No estoy de acuerdo con esa opinión exprime un désaccord. On peut nuancer : « Entiendo tu opinión, pero… » ou « Es cierto que…, sin embargo… ». Attaque l’idée plutôt que la personne. La structure est estar de acuerdo con : ne remplace pas mécaniquement estar par ser. Attention aussi à la négation de creer : « Creo que es útil » et « No creo que sea útil » n’emploient pas la même forme ; pour cette dernière, retiens le modèle sea, forme du subjonctif de ser.

5. Modèle original à analyser
« En mi opinión, leer un poco cada día es útil porque ayuda a conocer palabras nuevas. Por ejemplo, puedo anotar cinco palabras de un cuento y utilizarlas en frases. Sin embargo, copiar una página sin comprenderla no basta. Por eso, después de leer, intento explicar la idea principal con mis propias palabras. » La première phrase donne la position et une raison ; l’exemple rend la méthode concrète ; sin embargo introduit une limite ; por eso conduit à une action cohérente.

6. Préparer ta propre rédaction
Trace quatre cases dans ton cahier : opinión / razón / ejemplo / conclusión. Remplis-les d’abord par des mots-clés, puis transforme-les en phrases espagnoles. Relis en supprimant chaque répétition inutile. Vérifie que le connecteur exprime bien la relation logique voulue et que les verbes ont un sujet clair. Une rédaction personnelle ne se corrige pas en recherchant un seul mot-clé : le sens, la cohérence et la langue doivent être comparés à des critères.`,
  analogy:'Une opinion justifiée ressemble à une chaise : la position est l’assise, les raisons sont les pieds qui la soutiennent.',
  workedSteps:['Sujet : ¿Es útil leer todos los días?','Choisis une position : En mi opinión, leer todos los días es útil.','Donne une raison : porque ayuda a aprender palabras nuevas.','Ajoute un exemple : Por ejemplo, anoto palabras de un cuento.','Relis : l’exemple illustre-t-il bien la raison ?','Ajoute une conclusion brève sans inventer un argument non expliqué.'],
  commonErrors:[{error:'Répéter la thèse après porque.',fix:'Ajoute une raison distincte, pas seulement un adjectif équivalent.'},{error:'Employer sin embargo pour ajouter une idée identique.',fix:'Réserve sin embargo à une opposition ; utilise además pour ajouter.'},{error:'Écrire « soy de acuerdo ».',fix:'La locution attendue est estoy de acuerdo con.'}],
  memoryTip:'Opinión → porque + razón → por ejemplo + caso concreto.',
  summary:['Position clairement annoncée','Raisons liées à la position','Exemple concret','Connecteurs choisis pour leur sens','Désaccord respectueux avec estar de acuerdo'],
  remediation:[{errorTag:'argumentation',message:'Le texte annonce un avis sans le justifier.',action:'Après chaque opinion, écris pourquoi elle serait vraie, puis un exemple qui rend cette raison observable.'}],
  tests:[
   choice('opinion-formule','Quelle expression annonce un avis ?',['En mi opinión','A las ocho','En el colegio'],'En mi opinión','En mi opinión marque explicitement un point de vue.'),
   fill('opinion-accord','Complète : Yo ___ de acuerdo con esta idea.','estoy','On utilise estar de acuerdo con : yo estoy.'),
   choice('opinion-cause','Quel connecteur introduit ici une raison : Leo ___ aprendo palabras nuevas.',['porque','sin embargo','por ejemplo'],'porque','Porque relie l’action à sa raison.'),
   choice('opinion-opposition','Quel connecteur peut introduire une opposition ?',['Sin embargo','Además','Primero'],'Sin embargo','Sin embargo introduit une limite ou une opposition à ce qui précède.'),
   choice('opinion-raison','Quelle phrase fournit une vraie raison ?',['Leer es útil porque permite aprender palabras.','Leer es útil porque es útil.','Leer es útil porque sí.'],'Leer es útil porque permite aprender palabras.','La première apporte une explication distincte de l’affirmation initiale.'),
   fill('opinion-ajout','Complète avec le mot du cours qui signifie « de plus » : ___, leer puede ser divertido.','Además','Además ajoute une information ; il ne marque pas une opposition.'),
   fill('opinion-indicatif','Complète le modèle affirmatif : Creo que la lectura ___ útil. (ser)','es','Le modèle affirmatif présente ici une opinion à l’indicatif : es.'),
   fill('opinion-subjonctif','Complète le modèle appris : No creo que copiar sin comprender ___ útil. (ser)','sea','La négation de creer conduit ici au subjonctif : sea, et non es.',3),
   open('opinion-production','Écris un paragraphe de quatre phrases sur l’intérêt de travailler régulièrement : opinion, raison, exemple et conclusion.','Critères : position compréhensible ; raison distincte et pertinente ; exemple qui l’illustre ; connecteurs logiques ; verbes et accords cohérents. Exemple de début : En mi opinión, estudiar un poco cada día es útil porque… . La présence du seul mot útil ou porque ne suffit pas à valider la production.')
  ]
 },
 {
  id:'l-expression-des-gouts-et-des-preferences',subject:'espagnol',title:'L’expression des goûts et des préférences',
  why:'La construction de gustar permet de dire ce qui plaît à quelqu’un ; preferir sert à comparer des choix. Les deux verbes ne se construisent pas de la même manière.',
  prerequisites:['Singulier et pluriel des noms','Pronoms personnels','Infinitif d’un verbe'],
  simple:'Dans « Me gusta la música », la musique plaît à la personne : gusta s’accorde avec la música. On dit « Me gustan los libros » au pluriel et « Me gusta leer » devant un infinitif. Pour choisir : « Prefiero el fútbol al tenis ».',
  detailed:`1. Repérer ce qui plaît et à qui cela plaît
Dans la construction courante de gustar, la chose qui plaît commande l’accord du verbe. Le pronom indique la personne concernée : me pour moi, te pour toi, le pour lui/elle/usted, nos pour nous, os pour vosotros et les pour eux/elles/ustedes. Compare Me gusta el español et Nos gusta el español : la personne change, mais el español reste singulier ; gusta ne devient pas gustamos.

2. Choisir gusta ou gustan
Un nom singulier donne généralement gusta : Me gusta este libro. Un groupe nominal pluriel donne gustan : Me gustan estos libros. Un infinitif employé comme sujet prend ici gusta : Me gusta leer ; le gusta bailar. L’article est utile pour parler d’un goût général : la música, el deporte, los cuentos. Pose deux questions avant d’écrire : quelle est la chose qui plaît ? est-elle au singulier ou au pluriel ? Ce raisonnement évite une traduction mot à mot de « j’aime ».

3. Préciser la personne et former la négation
A mí me gusta la música renforce ou oppose mon goût à celui d’une autre personne. Le pronom me reste nécessaire dans ce modèle ; A mí gusta n’est pas le modèle attendu. A ella le gusta leer lève l’ambiguïté de le. Pour nier : No me gusta el ruido ; a mis amigos no les gustan estos juegos. On place no avant le pronom. Pour réagir à une préférence positive : A mí también. Pour partager un rejet : A mí tampoco. También et tampoco n’ont donc pas le même usage.

4. Comparer avec preferir
Preferir a pour sujet la personne qui préfère. Au présent : prefiero, prefieres, prefiere, preferimos, preferís, prefieren. Le changement e→ie n’apparaît pas dans preferimos et preferís. On peut dire Prefiero leer en casa ou Prefiero el té al café. Dans ce dernier exemple, a + el devient al. Me gusta… décrit un goût ; prefiero… choisit une option par rapport à une autre. Une personne peut aimer deux activités tout en en préférant une.

5. Lire un échange original
« — ¿Te gustan los cuentos? — Sí, me gustan mucho, pero prefiero las historias cortas a las novelas largas. — A mí también me gustan las historias cortas. No me gusta leer con mucho ruido. — A mí tampoco. Prefiero un lugar tranquilo. » Repère les sujets de gustar : los cuentos, las historias, leer con mucho ruido. Compare ensuite les deux verbes prefiero, dont le sujet sous-entendu est yo.

6. Reconnaître les goûts dans un récit au passé
Un récit d’habitudes peut employer l’imparfait : Me gustaba leer, me gustaban los cuentos, prefería estudiar en casa. L’accord de gustar reste le même : infinitif ou nom singulier → gustaba ; nom pluriel → gustaban. Pour les verbes réguliers en -ar, la forme de yo ou él/ella à l’imparfait se termine en -aba : hablaba. Pour les verbes réguliers en -er/-ir, elle se termine en -ía : comía, vivía. Preferir donne prefería ; saber donne sabía. Ne remplace pas automatiquement un passé par un présent quand la consigne demande de garder l’époque du récit.

7. Écrire et vérifier sans modèle
Prépare sur ton cahier trois colonnes : personne / chose ou activité / goût ou préférence. Transforme chaque ligne en phrase, puis vérifie pronom et accord. Écris une phrase négative et une comparaison. Relis les accents et les contractions : a mí, también, prefiero… al… . Ne conclus pas qu’une phrase est correcte parce qu’elle contient gusta : il faut lire son sujet et son complément.`,
  analogy:'Avec gustar, la chose aimée tient le volant de l’accord ; la personne est indiquée par me, te, le, nos, os ou les.',
  workedSteps:['À exprimer : « Mes amies aiment les livres ».','Personnes concernées : a mis amigas → les.','Chose qui plaît : los libros, pluriel.','Choisis gustan, pas gusta.','Phrase : A mis amigas les gustan los libros.','Pour nier : A mis amigas no les gustan los libros.'],
  commonErrors:[{error:'Écrire « Me gustan leer ».',fix:'L’infinitif leer commande ici gusta : Me gusta leer.'},{error:'Accorder gustar avec la personne : « nos gustamos el deporte ».',fix:'Dans ce modèle, el deporte commande gusta : Nos gusta el deporte.'},{error:'Écrire « preferimos » avec le changement ie.',fix:'Nosotros preferimos et vosotros preferís n’ont pas ce changement de radical.'}],
  memoryTip:'Me gusta + singulier/infinitif ; me gustan + nom pluriel. Prefiero = je choisis plutôt.',
  summary:['Pronom pour la personne concernée','Gustar s’accorde avec ce qui plaît','No avant le pronom','También avec un goût partagé ; tampoco avec un rejet partagé','Preferimos sans ie ; prefiero… al… pour comparer'],
  remediation:[{errorTag:'gustar',message:'La personne qui aime est prise à tort pour le sujet de gustar.',action:'Souligne la chose qui plaît et marque S ou P ; choisis gusta/gustan seulement après.'}],
  tests:[
   fill('gouts-singulier','Complète : Me ___ la música.','gusta','La música est singulier : gusta.'),
   fill('gouts-pluriel','Complète : Nos ___ los libros.','gustan','Los libros est pluriel ; nos ne commande pas l’accord.'),
   fill('gouts-infinitif','Complète : A ella le ___ leer.','gusta','L’infinitif leer commande ici gusta.'),
   fill('gouts-pronom','Complète : A mis amigas ___ gustan los cuentos.','les','A mis amigas correspond au pronom les, troisième personne du pluriel.'),
   choice('gouts-negation','Quelle phrase correspond au modèle correct ?',['No me gusta el ruido.','Me no gusta el ruido.','No gusto el ruido.'],'No me gusta el ruido.','La négation no se place avant le pronom me.'),
   choice('gouts-reaction','À « No me gusta el ruido », comment exprimer le même rejet ?',['A mí tampoco.','A mí también.','Yo prefiero.'],'A mí tampoco.','Tampoco permet de partager une préférence négative.'),
   fill('gouts-preferir','Complète au présent : Nosotros ___ leer en casa. (preferir)','preferimos','Preferimos n’a pas le changement e→ie.'),
   fill('gouts-choix','Complète au présent : Yo ___ el té al café. (preferir)','prefiero','La première personne est prefiero.'),
   fill('gouts-contraction','Complète la contraction : Prefiero el té ___ café.','al','La préposition a et l’article el donnent al.'),
   fill('gouts-imparfait','Complète à l’imparfait : A ella le ___ leer cuentos. (gustar)','gustaba','L’infinitif leer commande le singulier, y compris au passé : gustaba.'),
   fill('gouts-passe-pluriel','Complète à l’imparfait : Me ___ los cuentos. (gustar)','gustaban','Los cuentos est pluriel : gustaban.'),
   fill('gouts-preferia','Complète à l’imparfait : Yo ___ leer en casa. (preferir)','prefería','À l’imparfait : prefería, sans le changement e→ie du présent prefiero.'),
   open('gouts-production','Écris quatre phrases : un goût singulier, un goût pluriel, un rejet et une préférence entre deux activités ou objets.','Vérifie à qui plaît l’activité, le pronom, le nombre du sujet de gustar, la place de no et la conjugaison de preferir. Exemples : Me gusta leer. Me gustan los cuentos. No me gusta el ruido. Prefiero el té al café. D’autres goûts sont évidemment possibles ; la production reste à confirmer.')
  ]
 },
 {
  id:'l-expression-des-sentiments',subject:'espagnol',title:'L’expression des sentiments',
  why:'Décrire un état, une émotion ou une réaction exige de choisir la bonne construction et d’accorder l’adjectif, sans traduire systématiquement le verbe français « être ».',
  prerequisites:['Genre et nombre des adjectifs','Présent de ser, estar et tener','Pronoms personnels'],
  simple:'On dit « Estoy contenta », « Está triste » ou « Estamos nerviosos » pour décrire un état. Certaines sensations se construisent avec tener : tengo miedo, hambre, sed ou sueño. Ser et estar ne se distinguent pas par une règle absolue « permanent/temporaire ».',
  detailed:`1. Identifier la construction avant de conjuguer
Pour un état ou une émotion dans la situation décrite, on emploie souvent estar + adjectif : estoy contenta, estás triste, está preocupado, estamos cansadas. Le présent de estar est estoy, estás, está, estamos, estáis, están. Il faut garder les accents de estás, está, estáis et están. On peut renforcer l’adjectif avec muy : Estoy muy contenta. Le français « je suis » ne permet pas à lui seul de choisir entre soy et estoy.

2. Accorder l’adjectif avec la personne décrite
Un garçon peut dire Estoy contento ; une fille Estoy contenta. Plusieurs garçons ou un groupe mixte peuvent être contentos ; plusieurs filles contentas. Certains adjectifs ne changent pas selon le genre : triste reste triste au singulier, mais devient tristes au pluriel. Le verbe et l’adjectif doivent tous deux être contrôlés : Mis amigas están cansadas. Muy ne prend pas le pluriel : están muy cansadas.

3. Ne pas simplifier ser et estar à l’excès
Ser permet notamment d’exprimer une identité, une origine, une nationalité ou une caractéristique présentée comme descriptive : Soy estudiante ; soy de Daloa ; es marfileña ; es amable. Estar sert aussi à localiser : Abidjan está en Costa de Marfil, même si cette localisation est stable. La formule « ser = permanent, estar = temporaire » est donc insuffisante. Le choix peut changer le sens : Es listo signifie qu’il est intelligent ; está listo signifie qu’il est prêt. Avant de choisir, demande-toi ce que la phrase veut dire.

4. Apprendre les expressions avec tener
Tengo miedo signifie « j’ai peur », tengo hambre « j’ai faim », tengo sed « j’ai soif » et tengo sueño « j’ai sommeil ». Dans ces expressions, peur, faim, soif et sommeil sont exprimés par des noms. On peut dire Tengo mucho miedo ou tengo mucha hambre ; ne remplace pas automatiquement la construction par estar. Compare : Tengo sueño décrit le besoin de dormir ; estoy cansada décrit la fatigue. Ces deux états peuvent être liés, mais ne sont pas identiques.

5. Dire comment on se sent et pourquoi
Me siento bien ou Me siento triste utilise sentirse : me siento, te sientes, se siente, nos sentimos, os sentís, se sienten. Pour une première production, les modèles Estoy… et Tengo… sont souvent suffisants. On peut expliquer une émotion avec porque : Estoy contenta porque he terminado mi trabajo. Pour rester au présent : Estoy tranquila porque entiendo la lección. Le lien entre émotion et cause doit être compréhensible.

6. Reconnaître un état passé
Dans un récit au passé, les mêmes constructions changent de temps : Estaba triste, tenía miedo, se sentía sola. Les formes d’imparfait régulières aident à comprendre un état ou une habitude d’alors ; elles ne signalent pas nécessairement une action achevée à un instant précis. Compare Ahora estoy tranquila et Antes estaba nerviosa. Les accords de l’adjectif ne disparaissent pas au passé : Sus amigas estaban contentas. Pour répondre, garde le temps demandé par la consigne et vérifie qui ressent l’émotion.

7. Situation originale à comprendre
« Antes del ejercicio, Awa está nerviosa. Tiene miedo de equivocarse. Respira despacio, lee la consigna y empieza por una pregunta sencilla. Después se siente más tranquila. Sus amigas están contentas porque pueden ayudarse. » Awa passe d’un état à un autre ; le texte ne dit pas qu’elle est toujours anxieuse. Sur ton cahier, associe chaque personne à son verbe et à son adjectif, puis écris un exemple personnel ou fictif sans révéler d’informations privées.`,
  analogy:'Une émotion dans une situation est comme une photo prise à un moment donné ; la phrase doit préciser qui la ressent et dans quel contexte.',
  workedSteps:['À exprimer : « Mes amies sont contentes ».','Sujet pluriel : mis amigas.','État décrit : estar → están.','Adjectif au féminin pluriel : contentas.','Phrase : Mis amigas están contentas.','Pour expliquer : …porque entienden la lección.'],
  commonErrors:[{error:'Employer ser pour toute traduction de « être ».',fix:'Choisis selon le sens : identité/origine avec ser, état ou localisation avec estar dans les modèles du cours.'},{error:'Oublier l’accord de l’adjectif.',fix:'Relie l’adjectif au sujet : ellas → contentas, ellos → contentos.'},{error:'Écrire « estoy hambre ».',fix:'Apprends l’expression entière : tengo hambre ; tengo sed ; tengo miedo ; tengo sueño.'}],
  memoryTip:'Estoy + état/adjectif. Tengo + miedo, hambre, sed, sueño. Le sens décide du choix, pas seulement la durée.',
  summary:['Présent de estar et accents','Accord de l’adjectif','Ser/estar peuvent modifier le sens','Tener dans plusieurs sensations','Une cause peut s’expliquer avec porque'],
  remediation:[{errorTag:'etats',message:'La construction ne correspond pas à l’état que tu veux exprimer.',action:'Classe tes exemples en trois colonnes : Soy… / Estoy… / Tengo… puis explique le choix en français.'}],
  tests:[
   fill('sentiments-estar','Complète : Yo ___ contenta.','estoy','Pour décrire cet état : estoy contenta.'),
   fill('sentiments-accord','Complète au féminin pluriel : Mis amigas están ___. (contento)','contentas','Mis amigas est féminin pluriel : contentas.'),
   fill('sentiments-triste','Complète au pluriel : Los chicos están ___. (triste)','tristes','Triste ne varie pas en genre, mais prend -s au pluriel.'),
   fill('sentiments-faim','Complète : Yo ___ hambre.','tengo','La sensation de faim se construit avec tener : tengo hambre.'),
   choice('sentiments-pret','« Pablo está listo » signifie ici…',['Pablo est prêt.','Pablo est intelligent.','Pablo a faim.'],'Pablo est prêt.','Estar listo signifie être prêt ; ser listo peut signifier être intelligent.'),
   fill('sentiments-identite','Complète : Ella ___ marfileña.','es','La nationalité se construit avec ser : es marfileña.'),
   fill('sentiments-lieu','Complète : Abidjan ___ en Costa de Marfil.','está','Estar peut exprimer une localisation stable ; ce n’est pas seulement une question de durée.'),
   fill('sentiments-pluriel','Complète : Ellas ___ muy cansadas.','están','Le présent de estar à ellas est están, avec accent.'),
   choice('sentiments-texte','Dans le texte original, Awa est-elle décrite comme toujours nerveuse ?',['No, se describe una situación.','Sí, siempre está nerviosa.','No, no entiende ninguna pregunta.'],'No, se describe una situación.','Le texte décrit avant et après l’exercice, pas un trait permanent.'),
   fill('sentiments-passe','Complète à l’imparfait : Antes, Awa ___ nerviosa. (estar)','estaba','Le récit décrit un état passé : estaba nerviosa.'),
   fill('sentiments-peur-passe','Complète à l’imparfait : Él ___ miedo. (tener)','tenía','L’expression reste tener miedo ; à l’imparfait, tenía.'),
   open('sentiments-production','Décris en trois phrases un personnage avant un exercice, la cause de son émotion et son état après l’exercice.','Vérifie le sens de ser/estar/tener, les personnes des verbes, les accords des adjectifs et la cause avec porque. Exemple possible : Awa está nerviosa porque no conoce el ejercicio. Lee despacio. Después está más tranquila. Ce modèle ne remplace pas une comparaison des critères pour ta propre rédaction.')
  ]
 },
 {
  id:'l-expression-de-l-ordre',subject:'espagnol',title:'L’expression de l’ordre',
  why:'Comprendre une consigne, demander une action et formuler une interdiction permet de suivre les exercices et de produire des conseils grammaticalement cohérents.',
  prerequisites:['Infinitifs en -ar, -er et -ir','Personnes tú, usted, vosotros et ustedes','Présent des verbes réguliers'],
  simple:'À tú, l’impératif affirmatif régulier donne habla, come et escribe. Une interdiction emploie une autre forme : no hables, no comas, no escribas. Des affirmatifs fréquents sont irréguliers : di, haz, ve, pon, sal, sé, ten, ven.',
  detailed:`1. Repérer le destinataire et l’intention
Avant de conjuguer, demande à qui l’on parle : une personne tutoyée (tú), une personne vouvoyée (usted), un groupe (ustedes, ou vosotros dans l’usage correspondant). Distingue une action demandée d’une interdiction. Habla veut dire « parle » ; No hables veut dire « ne parle pas ». Il ne suffit donc pas d’ajouter no à la forme affirmative. Por favor peut rendre une demande plus polie sans changer à lui seul la conjugaison.

2. Construire les affirmatifs réguliers de tú
Dans les modèles réguliers étudiés, hablar donne habla, comer donne come et escribir donne escribe. On retrouve ici la forme de la troisième personne du singulier du présent de l’indicatif. Exemples originaux : Lee la consigna. Escucha la pregunta. Escribe tu respuesta. Abre el cuaderno. Ce rapprochement n’est pas une règle universelle : les irréguliers fréquents doivent être appris séparément.

3. Mémoriser les principaux irréguliers de tú
Decir → di ; hacer → haz ; ir → ve ; poner → pon ; salir → sal ; ser → sé ; tener → ten ; venir → ven. Exemples : Di la verdad. Haz el ejercicio. Ve a la biblioteca. Pon el libro en la mesa. Sal despacio. Sé paciente. Ten cuidado. Ven aquí. Sé, impératif de ser, porte un accent ; di, haz, ve, pon, sal, ten et ven n’en portent pas. Dans ces consignes, chaque verbe doit conserver le sens demandé.

4. Former les interdictions
Les interdictions utilisent les formes correspondantes du présent du subjonctif. Pour tú : no hables, no comas, no escribas. On change donc les terminaisons : -ar → -es ; -er/-ir → -as dans ces exemples réguliers. Les irréguliers changent aussi : no digas, no hagas, no vayas, no pongas, no salgas, no seas, no tengas, no vengas. Écris les paires affirmatif/négatif dans ton cahier plutôt que de tenter de deviner chaque négation.

5. Adapter à usted et au pluriel
À usted, les modèles sont hable, coma, escriba ; au négatif no hable, no coma, no escriba. À ustedes : hablen, coman, escriban, précédés de no pour interdire. Pour vosotros, l’affirmatif régulier se construit en remplaçant le -r de l’infinitif par -d : hablad, comed, escribid. Le négatif correspondant est no habléis, no comáis, no escribáis. Suis la personne demandée par l’exercice et n’assemble pas une forme de tú avec usted. Dormir donne dormid à vosotros ; regresar donne regresad. Pour inviter un groupe auquel on appartient à aller quelque part, vamos et vayamos peuvent fonctionner comme des exhortations affirmatives ; l’interdiction se construit avec no vayamos.

6. Placer les pronoms
À l’affirmatif, un pronom complément peut se coller au verbe : Di + lo → Dilo ; lava + te → Lávate. À l’interdiction, il se place avant le verbe : No lo digas ; No te laves. L’accent de lávate conserve la prononciation de la forme entière. Vérifie donc la phrase complète, et pas uniquement la terminaison du verbe.

7. Appliquer à une consigne de travail
« Lee el texto. Subraya dos informaciones. No copies una respuesta sin comprenderla. Después, explica tu elección. » Il y a plusieurs actions à suivre dans l’ordre. Reformule chacune en français si nécessaire, puis réalise-la. Dans une production de conseils, choisis une personne et garde-la : Lee… ; escribe… ; no copies… .`,
  analogy:'Une consigne a deux réglages : la personne à qui l’on parle et le signe de l’action, autorisée/demandée ou interdite.',
  workedSteps:['Consigne : interdire à un camarade de parler.','Destinataire : tú.','Verbe : hablar, régulier en -ar.','Une interdiction utilise ici no + forme en -es.','Phrase : No hables.','Compare à l’affirmatif Habla pour vérifier que tu n’as pas simplement ajouté no.'],
  commonErrors:[{error:'Écrire « No habla » pour interdire à tú de parler.',fix:'Dans ce modèle, écris No hables ; no habla est une forme d’indicatif.'},{error:'Écrire « Hace el ejercicio » comme ordre à tú.',fix:'Hacer est irrégulier à l’affirmatif de tú : Haz el ejercicio.'},{error:'Placer le pronom après un impératif négatif.',fix:'Affirmatif : Dilo. Négatif : No lo digas.'}],
  memoryTip:'Tú : habla/come/escribe ; négatif : no hables/no comas/no escribas. Apprends les irréguliers par paires.',
  summary:['Identifier la personne','Distinguer ordre et interdiction','Connaître les huit affirmatifs irréguliers fréquents','Adapter usted/ustedes/vosotros à la consigne','Pronoms après l’affirmatif, avant le négatif'],
  remediation:[{errorTag:'imperatif',message:'La forme négative ou la personne de l’ordre est confondue.',action:'Écris une paire par verbe : Habla / No hables ; Haz / No hagas ; Di / No digas. Relis le destinataire avant chaque transformation.'}],
  tests:[
   fill('ordre-hablar','Donne l’impératif affirmatif de hablar à tú : ___ despacio.','Habla','Hablar donne habla à tú à l’affirmatif.'),
   fill('ordre-interdiction','Complète l’interdiction à tú : No ___ durante el ejercicio. (hablar)','hables','L’interdiction est no hables, pas no habla.'),
   fill('ordre-hacer','Donne l’ordre affirmatif à tú : ___ el ejercicio. (hacer)','Haz','Hacer donne l’affirmatif irrégulier haz.'),
   fill('ordre-decir','Donne l’ordre affirmatif à tú : ___ la verdad. (decir)','Di','Decir donne di, sans accent.'),
   fill('ordre-venir','Donne l’ordre affirmatif à tú : ___ aquí. (venir)','Ven','Venir donne ven, pas viene.'),
   fill('ordre-ser','Donne l’ordre affirmatif à tú : ___ paciente. (ser)','Sé','L’impératif de ser est sé, avec accent.'),
   fill('ordre-aller','Complète l’interdiction à tú : No ___ a ese lugar. (ir)','vayas','L’interdiction de ir à tú est no vayas.'),
   fill('ordre-usted','Complète en vouvoyant une seule personne : ___ usted, por favor. (hablar)','Hable','Usted demande hable, troisième personne du subjonctif employée comme ordre.'),
   fill('ordre-ustedes','Complète l’ordre à ustedes : ___ sus respuestas. (escribir)','Escriban','Au pluriel ustedes, la forme est escriban.'),
   choice('ordre-pronom','Quelle phrase est l’interdiction correcte correspondant à « Dilo » ?',['No lo digas.','No digaslo.','No dilo.'],'No lo digas.','Le pronom précède le verbe dans la négation : no lo digas.'),
   fill('ordre-vosotros','Donne l’impératif affirmatif régulier de hablar à vosotros.','Hablad','L’affirmatif régulier de vosotros remplace -r par -d : hablar → hablad.'),
   fill('ordre-dormir','Donne l’impératif affirmatif de dormir à vosotras.','Dormid','L’affirmatif à vosotros/vosotras remplace ici le -r par -d : dormid.'),
   choice('ordre-nosotros','Quel modèle correspond à l’interdiction à nosotros de ir ?',['No vayamos.','No vamos.','No id.'],'No vayamos.','L’interdiction à nosotros utilise le subjonctif : no vayamos.'),
   open('ordre-production','Rédige quatre consignes originales à tú pour travailler un texte : deux ordres affirmatifs et deux interdictions.','Vérifie la personne tú, les formes affirmatives/negatives, le sens des consignes et la place éventuelle des pronoms. Exemple possible : Lee el texto. Busca la idea principal. No copies todo. No olvides justificar. Plusieurs ensembles de consignes conviennent ; cette rédaction ne doit pas être validée par un seul mot-clé.')
  ]
 }
];
