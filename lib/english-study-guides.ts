import type {RichLesson,TestItem} from './rich-lessons';
type Guide={simple:string;detailed:string;steps:string[];error:string;fix:string;claim:string;truth:'True'|'False';proof:string;criteria:string;checks:[string,string[],string,string][]};
const guides:Record<string,Guide>={
 'life-at-school':{
  simple:'Parle de tes habitudes avec le présent simple : I study English. À he/she/it, ajoute souvent -s : She studies English. Pour poser une question, utilise do/does et la base verbale : Does she study English?',
  detailed:`1. Comprendre un texte sur la vie scolaire
Lis une première fois pour identifier qui parle, où et de quelle activité. Relève ensuite les matières (English, mathematics, history), les lieux (classroom, library, playground) et les repères de fréquence (every day, on Mondays, sometimes). School peut désigner l’établissement ou la scolarité selon le contexte ; subject signifie ici matière scolaire, pas le sujet grammatical.

2. Décrire une habitude
Au présent simple : I/you/we/they study ; he/she/it studies. Pour beaucoup de verbes, on ajoute -s : reads, starts. Avec une consonne suivie de -y, study devient studies. Have devient has à la troisième personne. Exemple original : My sister has English on Tuesdays. Ne rajoute pas systématiquement un verbe be devant une forme au présent simple : She studies, et non she is studies.

3. Interroger et nier
Do you study English? Does Awa study English? Après does ou doesn\'t, le verbe revient à sa base : She doesn\'t study on Sundays. On ne garde donc pas le -s de studies. Les réponses courtes sont Yes, I do ; No, I don\'t ; Yes, she does ; No, she doesn\'t. Avec be, on utilise une autre structure : Is she at school? ; She isn\'t at school. Il faut donc repérer le verbe avant de choisir l\'auxiliaire.

4. Distinguer habitude et moment présent
I read after class décrit une habitude. I am reading now décrit une action en cours : am/is/are + forme en -ing. Le mot now peut aider, mais lis le sens complet. Pour un événement terminé et daté, on peut utiliser le passé : Yesterday, we visited the library. Dans une rédaction, garde les repères de temps cohérents au lieu de mélanger arbitrairement présent et passé.

5. Lire une situation originale
« Tania lives in Daloa. Her classes start at half past seven. She studies English on Tuesdays and Thursdays. After class, she sometimes works in the library with a friend. Today, they are preparing a short presentation about school life. » Le texte donne un horaire, deux jours d\'anglais et une activité du jour. Il ne donne pas toutes les matières de Tania : ne les invente pas. À What time do her classes start?, on répond At half past seven. Pour rédiger, prépare trois renseignements vrais ou fictifs cohérents, puis vérifie sujet, temps et forme du verbe.`,
  steps:['Question : Does Tania study English every day?','Repère le renseignement : on Tuesdays and Thursdays.','Every day signifie tous les jours ; le texte donne seulement deux jours.','Réponse : No, she doesn\'t. She studies English on Tuesdays and Thursdays.','Contrôle : après doesn\'t, pas de studies ; dans la phrase affirmative, studies est bien accordé.'],
  error:'Écrire « Does she studies…? » ou « She doesn\'t studies… ».',fix:'L’auxiliaire does porte la marque de personne ; le verbe suivant reste study.',claim:'After does, the main verb stays in its base form: Does she study English?',truth:'True',proof:'Does porte ici la troisième personne ; on n’écrit pas studies après cet auxiliaire.',criteria:'Trois phrases sur une routine scolaire : sujet clair, présent simple, accord de la troisième personne et repère de temps pertinent. Exemple : I start school at eight. I study English on Tuesdays. I read after class. Une autre routine peut convenir ; production à confirmer.',
  checks:[['Choisis la forme correcte : She ___ English on Tuesdays.',['studies','study','is study'],'studies','She demande ici studies au présent simple.'],['Dans le texte original, les cours de Tania commencent…',['at half past seven','at half past eight','at seven in the evening'],'at half past seven','Le texte dit Her classes start at half past seven, soit 7 h 30.'],['Quelle phrase décrit clairement une action en cours maintenant ?',['They are preparing a presentation now.','They prepare a presentation every Monday.','They prepared a presentation yesterday.'],'They are preparing a presentation now.','Am/is/are + -ing avec now décrit ici l’action en cours.']]
 },
 'women-at-work':{
  simple:'Pour parler de compétences, utilise can suivi de la base du verbe : She can repair a machine. Can ne prend pas -s et n’est pas suivi de to. Une profession ou une compétence ne doit pas être attribuée à une personne uniquement à cause de son genre.',
  detailed:`1. Comprendre le vocabulaire du travail
Job est un emploi dénombrable : a job, two jobs. Work peut désigner le travail en général : She has a job ; she works in a team. Skill désigne une compétence, training une formation et opportunity une possibilité d’accès. Cherche dans un texte les tâches réellement accomplies plutôt que de déduire une profession d’une photo ou d’un prénom.

2. Dire ce qu’une personne sait faire
Can + base verbale exprime une capacité : She can explain the project. They can solve the problem. Can ne change pas selon la personne et n’exige pas to : on n’écrit ni she cans ni she can to explain. Pour nier : cannot ou can\'t. Pour interroger : Can she use this tool? Les réponses courtes sont Yes, she can et No, she can\'t.

3. Discuter des possibilités sans stéréotype
Une incapacité à un moment précis peut venir d’un manque de formation ou d’une condition particulière ; elle ne prouve pas qu’un groupe entier est incapable d’un métier. Pour exprimer un avis sur les possibilités d’apprentissage : I think everyone should have a fair chance to learn. Should est suivi de la base verbale : should have, pas should has. Les arguments doivent porter sur des compétences, des occasions d’apprendre et des situations décrites.

4. Étudier un texte original
« Sali is an engineer. She works with a mixed team to design simple tools for a school workshop. She can read technical drawings, but she still learns new methods from her colleagues. Last year, the team welcomed two trainees. They practised the same tasks and received feedback on their work. » Le texte ne dit pas qu’un métier est réservé à un genre ; il montre un rôle, des compétences et un apprentissage. Trainee signifie personne en formation ; colleague signifie collègue.

5. Justifier une opinion
Pour expliquer l’intérêt d’un accès équitable à la formation, construis opinion → raison → exemple. Modèle original : Equal opportunities matter because people need a chance to develop their skills. For example, trainees can practise the same task before their work is assessed. Une raison n’est pas seulement « because it is good ». Ne fais pas passer ton exemple fictif pour une statistique réelle. Relis l’accord des pronoms, can + base verbale et la différence entre un fait du texte et ton avis.`,
  steps:['Repère dans le texte le métier de Sali : engineer.','Cherche une compétence explicitement donnée : read technical drawings.','Construis : Sali can read technical drawings.','Pour une question : Can Sali read technical drawings?','Vérifie can sans -s et le verbe read sans to.'],
  error:'Généraliser une compétence ou un métier à tout un genre.',fix:'Parle de la personne et des preuves du texte ; distingue compétence, apprentissage et stéréotype.',claim:'The sentence “She can repairs a machine” is grammatically correct.',truth:'False',proof:'Après can, la base verbale est repair, sans -s : She can repair a machine.',criteria:'Donne deux raisons distinctes sur l’accès équitable à la formation ou à l’emploi ; relie-les à une occasion d’apprendre, à des compétences ou à une évaluation du travail. Exemple de début : Equal opportunities matter because… . Vérifie can/should + base verbale et évite les généralisations de genre. Production personnelle à confirmer.',
  checks:[['Quelle phrase exprime correctement une capacité ?',['She can repair a tool.','She cans repair a tool.','She can to repair a tool.'],'She can repair a tool.','Can est invariable et directement suivi de la base verbale.'],['Dans le texte original, Sali peut…',['read technical drawings','speak five languages','fly an aircraft'],'read technical drawings','C’est la compétence explicitement mentionnée ; les deux autres ne sont pas données.'],['Quelle proposition évite une généralisation de genre ?',['People can develop skills through training.','Only men can learn technical skills.','All women have the same skills.'],'People can develop skills through training.','Elle parle d’apprentissage sans attribuer une capacité unique à tout un groupe.']]
 },
 'travelling':{
  simple:'Pour demander un renseignement de voyage : Where…? pour le lieu, What time…? pour l’heure et How much…? pour le prix. L’ordre des mots compte : What time does the bus leave? Le verbe leave reste à sa base après does.',
  detailed:`1. Préparer le vocabulaire et lire un horaire
Destination indique le lieu d’arrivée ; departure le départ ; arrival l’arrivée ; return ticket un billet aller-retour ; single ticket un aller simple. Lis l’en-tête d’un tableau avant de comparer les heures. Un horaire de départ ne donne pas automatiquement la durée du trajet. Un prix d’exemple dans ce cours est fictif, pas un tarif réel à utiliser pour voyager.

2. Demander l’information exacte
Where does the bus go? demande la destination. What time does it leave? demande l’heure de départ. How much is a single ticket? demande le prix. Pour le verbe be, la question se forme sans do : Where is the station? Pour un verbe lexical au présent simple, utilise do/does + sujet + base verbale. Ajouter please ou commencer par Excuse me rend l’échange courtois.

3. Comprendre un dialogue original
« — Excuse me. What time does the bus to Daloa leave? — It leaves at half past eight. — Is that the departure time? — Yes. Please be here fifteen minutes before departure. — Thank you. » La réponse donne 8 h 30 comme départ ; la demande d’arriver quinze minutes avant correspond donc à 8 h 15 dans cette situation fictive. Le dialogue ne donne pas l’heure d’arrivée à Daloa. On ne l’invente pas.

4. Raconter un voyage terminé
Un récit accompagné de yesterday ou last week emploie souvent le past simple : We visited a friend. Certains verbes sont irréguliers : go→went, take→took, see→saw. Pour poser une question ou nier avec un verbe lexical : Did you go? ; We didn\'t go. Le passé est porté par did, donc on ne garde pas went après cet auxiliaire. Be suit son propre modèle : was/were, Was she there?, They weren\'t there.

5. Organiser une production courte
Pour un dialogue de renseignements, garde une question par information et une réponse cohérente. Pour un récit, indique le moment, le déplacement et une activité dans un ordre compréhensible. Modèle original : Last Saturday, we took a bus to visit a friend. We left in the morning and returned in the evening. Avant de vérifier, souligne les repères de temps et demande-toi si le texte parle d’un horaire habituel ou d’un événement terminé.`,
  steps:['On cherche l’heure de départ, pas le lieu d’arrivée.','Choisis What time…?','Au présent : What time does the bus leave?','Dans le dialogue, trouve at half past eight.','Réponds : It leaves at half past eight ; ne confonds pas avec l’heure demandée pour être sur place.'],
  error:'Écrire « Did you went…? » ou prendre l’heure de départ pour celle d’arrivée.',fix:'Après did, utilise go ; dans un horaire, relie chaque heure à departure ou arrival.',claim:'In “Did you go yesterday?”, go stays in its base form after did.',truth:'True',proof:'Did porte le passé ; le verbe lexical qui suit est go, pas went.',criteria:'Dialogue bref et cohérent : salutation, question sur l’heure de départ, réponse et remerciement. Vérifie What time does…leave? ou What time is…?, les heures et les pronoms. Les horaires doivent être fictifs ou issus du document de l’exercice, pas présentés comme une information réelle de transport. Production à confirmer.',
  checks:[['Quelle question demande le prix d’un billet ?',['How much is a ticket?','Where is the ticket?','Who is the ticket?'],'How much is a ticket?','How much demande ici une somme d’argent.'],['Dans le dialogue, le bus part à…',['8:30','8:15','15:00'],'8:30','Half past eight signifie 8 h 30 ; 8 h 15 correspond à quinze minutes avant.'],['Choisis la négation au passé correcte.',['We did not go.','We did not went.','We not went.'],'We did not go.','Après did not, on utilise la base go.']]
 },
 'fashion':{
  simple:'Pour décrire une tenue visible maintenant : She is wearing a blue shirt. Pour parler d’un goût général : She likes blue shirts. Les adjectifs se placent souvent avant le nom et ne prennent pas -s au pluriel : blue shoes.',
  detailed:`1. Identifier les vêtements sans juger les personnes
Shirt est une chemise, skirt une jupe, dress une robe, shoes des chaussures, jacket une veste. Trousers est un nom pluriel dans les modèles de cette leçon : These trousers are blue. Pour une unité, on peut dire a pair of trousers. Décrire une tenue n’autorise pas à déduire la valeur, le caractère ou les moyens d’une personne.

2. Placer les adjectifs
Dans a blue shirt, l’adjectif blue précède le nom. Au pluriel : two blue shirts, sans -s ajouté à blue. Pour la matière : a cotton shirt ou a shirt made of cotton. Dans une phrase descriptive, vérifie a/an, singulier/pluriel et le verbe be : This shirt is… ; These shoes are… . Ne confonds pas les pronoms this/these avec les formes de be.

3. Décrire ce qui est porté maintenant
Le présent continu se forme avec am/is/are + -ing : I am wearing, she is wearing, they are wearing. Pour nier, ajoute not après be ; pour une question, place be avant le sujet : Is she wearing a jacket? Le verbe wear devient wearing. Le présent simple, lui, décrit une habitude ou un goût : She wears a uniform at school ; she likes comfortable clothes.

4. Lire un texte original
« Today, Nina is wearing a blue cotton shirt, dark trousers and comfortable shoes. She likes simple clothes because she walks a lot. Her friend prefers bright colours. They discuss their choices without making fun of each other. Nina repairs a small tear in her jacket before deciding whether she needs another one. » Repère les vêtements, couleurs et raisons. Le texte ne donne aucun prix et ne dit pas qu’une préférence est supérieure à l’autre.

5. Exprimer un choix de façon cohérente
I prefer blue to red compare deux couleurs ; I like wearing comfortable shoes exprime un goût. Pour une tenue sur ton cahier, nomme trois éléments, ajoute une couleur ou une matière utile et explique une préférence avec because. Vérifie si tu décris une scène actuelle ou une habitude. Évite d’accumuler des adjectifs dont tu ne maîtrises pas l’ordre ; des phrases courtes et précises sont plus utiles qu’une liste confuse.`,
  steps:['Scène : Nina porte maintenant une chemise bleue.','Action actuelle : is wearing.','Groupe nominal : a blue shirt.','Phrase : Nina is wearing a blue shirt.','Au pluriel : blue shirts ; l’adjectif blue ne prend pas -s.'],
  error:'Écrire « blues shoes » ou oublier be dans « she wearing ».',fix:'Garde l’adjectif invariable : blue shoes ; construis le continu avec is wearing.',claim:'The adjective blue must take -s in the phrase “two blue shirts”.',truth:'False',proof:'L’adjectif anglais ne prend pas la marque plurielle du nom : two blue shirts.',criteria:'Quatre phrases descriptives cohérentes avec la tenue choisie, noms de vêtements précis, adjectifs placés correctement et accord de be. Si la tenue est décrite maintenant, utilise am/is/are wearing. Si tu ajoutes une préférence, justifie-la sans juger une personne. Production à confirmer.',
  checks:[['Quel groupe nominal est correct ?',['two blue shirts','two blues shirts','two shirt blue'],'two blue shirts','Blue précède shirts et reste invariable.'],['Complète : Look! Nina ___ a jacket.',['is wearing','wear','wearing'],'is wearing','L’action actuelle se construit avec is + wearing.'],['Dans le texte original, pourquoi Nina aime-t-elle des vêtements simples ?',['Because she walks a lot.','Because they cost a stated amount.','Because everyone has the same taste.'],'Because she walks a lot.','La raison est explicitement donnée ; aucun prix n’est mentionné.']]
 },
 'city-or-village':{
  simple:'Pour comparer, utilise un comparatif et than : quieter than, busier than, more convenient than. Good devient better et bad devient worse. Une comparaison sur une ville ou un village doit s’appuyer sur le document, sans généraliser à tous les lieux.',
  detailed:`1. Comprendre les critères de comparaison
Un texte peut comparer transport, distance, services, logement, environnement ou liens sociaux. Un lieu peut avoir un avantage pour une personne et une limite pour une autre. Relève le critère précis au lieu d’affirmer que toutes les villes ou tous les villages sont identiques. Dans un exercice, les données appartiennent à la situation décrite.

2. Construire les comparatifs
Pour de nombreux adjectifs courts, on ajoute -er : small→smaller, quiet→quieter. Si le mot se termine par -e, on ajoute -r : large→larger. Busy devient busier, avec y→i. On utilise more avec de nombreux adjectifs longs : more convenient, more interesting. N’additionne pas les deux procédés : more bigger n’est pas le modèle correct. Than introduit l’élément de comparaison : This road is wider than that one.

3. Connaître quelques formes particulières
Good→better et bad→worse sont irréguliers. Pour une égalité, on peut utiliser as…as : This room is as quiet as that one. Pour dire qu’une qualité est moindre : less expensive than. Quand on compare une mesure, conserve les unités et l’objet du calcul : une distance n’est pas une durée, même si elles sont liées par le moyen de transport.

4. Lire une comparaison originale
« Maya lives in a village near a small town. Her home is closer to her grandparents than her old city flat was. The town library is larger than the library in her school. Buses on her route are less frequent on Sundays. She likes her neighbourhood, but she checks the timetable before planning a visit to town. » Le texte ne dit ni que tous les villages ont peu de bus ni que toutes les bibliothèques de ville sont plus grandes. La fréquence moins élevée concerne une route et un jour précis.

5. Construire une réponse argumentée
Fais un tableau lieu A / lieu B / critère / preuve. Rédige ensuite deux différences avec des comparatifs, puis ta préférence avec because. Une préférence ne doit pas être présentée comme un fait universel. Vérifie les irréguliers et la présence de than. Si aucune donnée ne permet une comparaison demandée, indique ce qui manque plutôt que de fabriquer une mesure.`,
  steps:['Deux lieux ont des bibliothèques différentes dans le texte.','Repère l’adjectif : large.','Comparatif : larger, sans ajouter more.','Phrase : The town library is larger than the school library.','Contrôle la preuve : la comparaison concerne ces deux bibliothèques, pas tous les établissements.'],
  error:'Écrire « more bigger » ou généraliser une observation d’un texte.',fix:'Choisis un seul procédé de comparatif et limite la conclusion aux données étudiées.',claim:'“More bigger than” is the usual correct comparative form of big.',truth:'False',proof:'Le comparatif de big est bigger ; on n’ajoute pas more dans ce modèle.',criteria:'Deux comparaisons fondées sur des critères explicités, avec -er/more ou une forme irrégulière correcte et than. Une préférence peut suivre avec because. Ne transforme pas un exemple de ville/village en stéréotype universel. Production à confirmer.',
  checks:[['Le comparatif de busy est…',['busier','more busyer','busyest'],'busier','Le y devient i avant -er : busier.'],['Choisis la phrase correcte.',['This route is better than the old one.','This route is gooder than the old one.','This route is more better than the old one.'],'This route is better than the old one.','Good a pour comparatif irrégulier better.'],['Dans le texte original, les bus sont moins fréquents…',['on Maya’s route on Sundays','in every village every day','in all cities on Mondays'],'on Maya’s route on Sundays','L’information est limitée à la route et au jour décrits.']]
 },
 'human-rights':{
  simple:'Dans les textes sur les droits et la vie collective, distingue permission, obligation, interdiction et conseil. Can peut donner une permission ; must une obligation ; must not une interdiction ; should un conseil. Don’t have to signifie que ce n’est pas obligatoire, pas que c’est interdit.',
  detailed:`1. Lire les mots du thème
Right signifie ici droit, duty devoir, respect respect, freedom liberté et responsibility responsabilité. Selon le contexte, right peut aussi vouloir dire correct ou droite : choisis le sens dans la phrase entière. Une question de compréhension demande de repérer ce qu’un texte affirme, pas d’inventer le contenu d’une règle. Les textes de cette fiche sont des situations de langue originales, pas un inventaire juridique exhaustif.

2. Distinguer les intentions des modaux
You can speak now donne ici une permission. You must listen to the speaker formule une obligation. You must not insult others formule une interdiction. You should explain your idea clearly donne un conseil. Après ces modaux, on utilise la base verbale : must listen, pas must listens ni must to listen. Le même mot peut avoir d’autres valeurs dans d’autres contextes ; lis l’intention de la phrase étudiée.

3. Comprendre la négation
Mustn\'t et don\'t have to ne sont pas synonymes. Dans un règlement fictif de club, You mustn\'t interrupt interdit l’interruption ; You don\'t have to join the club laisse le choix d’y participer. La première phrase dit ce qui n’est pas permis ; la seconde enlève une obligation. Une mauvaise traduction de la négation peut donc inverser la consigne.

4. Étudier un texte original
« At the reading club, every member can share an idea. Members must listen when another person speaks. They must not mock a classmate\'s language or appearance. Joining the club is optional, so pupils don\'t have to become members. If they choose to join, they discuss the club\'s rules together. » Le texte donne des règles de fonctionnement d’un club fictif. Il ne dit pas que les droits d’une personne disparaissent si elle n’adhère pas à ce club. Distingue les règles de l’activité et le respect dû à chacun.

5. Produire une réponse précise
Pour une question sur le texte, cite ou reformule la règle concernée. Pour une activité de rédaction, prépare une phrase de permission, une d’obligation, une d’interdiction et une de conseil, puis explique en français la différence de sens. Vérifie les sujets, la base verbale et la négation. Pour défendre une idée de respect, ajoute une raison compréhensible au lieu d’écrire seulement « it is good ».`,
  steps:['Phrase : Pupils don\'t have to join the club.','Repère don\'t have to : absence d’obligation.','Reformule : l’adhésion est facultative.','Ne traduis pas par une interdiction de rejoindre le club.','Compare à mustn\'t interrupt, qui interdit bien une action.'],
  error:'Traduire don’t have to comme mustn’t.',fix:'Don’t have to = pas obligatoire ; mustn’t = interdit, dans les modèles de règles du cours.',claim:'In a rule, mustn\'t and don\'t have to always have the same meaning.',truth:'False',proof:'Mustn’t exprime une interdiction ; don’t have to une absence d’obligation.',criteria:'Sépare clairement les droits ou possibilités évoqués et les devoirs/règles de vie collective. Vérifie le sens de can, must, mustn’t et should, avec une base verbale. Compare les formulations avec ton cours/professeur : cette activité ne remplace pas l’étude d’un texte de référence donné par l’enseignant.',
  checks:[['Dans la règle du club, “You must not interrupt” signifie…',['Il est interdit d’interrompre.','Il n’est pas obligatoire d’interrompre.','Il faut interrompre.'],'Il est interdit d’interrompre.','Must not marque ici une interdiction.'],['D’après le texte original, rejoindre le club est…',['optional','forbidden','compulsory'],'optional','Le texte indique Joining the club is optional.'],['Quelle phrase contient un modal correctement construit ?',['Members must listen.','Members must listens.','Members must to listen.'],'Members must listen.','Après must, on utilise la base verbale listen.']]
 },
 'hygiene-and-health':{
  simple:'Cette unité entraîne à lire une affiche, comprendre une consigne et exprimer un conseil en anglais. Should + base verbale donne un conseil ; l’impératif commence par la base verbale. Il faut distinguer conseil, règle et renseignement dans le document.',
  detailed:`1. Comprendre le vocabulaire en contexte
Health se rapporte à la santé ; hygiene à l’hygiène ; illness à une maladie ou au fait d’être malade ; appointment à un rendez-vous. Dans une lecture, nurse et doctor désignent des professionnels différents. Repère qui parle : une affiche, un élève, un professionnel ou un narrateur ne remplissent pas forcément la même fonction. Le cours travaille le langage des documents ; il ne donne pas de diagnostic ni de traitement.

2. Lire des instructions
Une consigne peut commencer directement par un verbe : Read the notice. Keep the room tidy. Pour interdire, on peut employer Don\'t + base verbale : Don\'t leave litter on the floor. Le sujet you est généralement sous-entendu. Dans une affiche, un mot comme please peut accompagner la consigne sans modifier sa construction.

3. Formuler un conseil
Should + base verbale propose ce qu’il serait préférable de faire dans la situation : You should read the instructions. La négation est should not ou shouldn\'t. Should reste invariable : elle ne devient pas shoulds avec he/she. Advice est habituellement indénombrable : some advice, a piece of advice ; on n’écrit pas an advice dans le modèle courant.

4. Lire une affiche originale de salle de classe
« Keep our classroom tidy. Put paper in the correct bin. Do not leave bags across the doorway. Please tell the teacher if something in the room is broken. You should check the notice board before an activity. » Repère quatre actions et classe-les selon leur fonction : consigne, interdiction ou conseil. Le texte ne donne pas une ordonnance médicale ni une dose de médicament. Réponds à partir des mots de l’affiche et conserve la négation.

5. Rédiger sans inventer une recommandation médicale
Pour t’entraîner, transforme les consignes d’une affiche donnée en phrases grammaticales, ou rédige des règles simples de propreté et d’organisation d’une salle. Le but évalué est la compréhension et la langue. Une information de santé dans un sujet doit être lue avec sa source et son contexte ; n’ajoute pas un traitement imaginé. Avant de vérifier, entoure les modaux, souligne la base verbale et compare chaque phrase à la fonction demandée.`,
  steps:['Phrase de l’affiche : Do not leave bags across the doorway.','Repère do not : consigne négative.','Action : leave bags across the doorway.','Reformule le sens sans supprimer la négation.','Pour un conseil : You should check the notice board, avec should + check.'],
  error:'Écrire « You should to read » ou « an advice ».',fix:'Utilise should read et, pour un conseil dénombré, a piece of advice.',claim:'In “You should read the notice”, read is in the base form.',truth:'True',proof:'Should est suivi de la base verbale, sans to ni -s.',criteria:'Quatre consignes/conseils simples et compréhensibles liés à une affiche ou à l’organisation d’un lieu. Vérifie impératif, négation et should + base verbale. N’invente pas de diagnostic, médicament ou traitement. Une réponse personnelle reste à comparer aux critères et au document de l’exercice.',
  checks:[['Quelle phrase exprime grammaticalement un conseil ?',['You should read the notice.','You should to read the notice.','You should reads the notice.'],'You should read the notice.','Should est directement suivi de read, base verbale.'],['Quelle expression correspond à « un conseil » dans le modèle courant ?',['a piece of advice','an advice','one advices'],'a piece of advice','Advice est habituellement indénombrable ; on emploie a piece of advice.'],['Dans l’affiche originale, que demande la phrase concernant un objet cassé ?',['Tell the teacher.','Repair it with an unknown tool.','Hide it from everyone.'],'Tell the teacher.','Le texte dit Please tell the teacher if something in the room is broken.']]
 },
 'information-and-communication-technologies':{
  simple:'Pour parler d’outils numériques, distingue device, file, folder, message et connection. Un fichier enregistré localement peut être accessible sans Internet ; un lien vers une ressource distante ne devient pas automatiquement disponible hors ligne.',
  detailed:`1. Identifier l’objet et l’action
A device est un appareil ; a file un fichier ; a folder un dossier ; a message un message. Save signifie enregistrer, open ouvrir, download transférer une ressource vers son appareil, upload l’envoyer vers un service distant. Le contexte décide du sens exact : cliquer sur un lien n’est pas nécessairement enregistrer le fichier complet.

2. Décrire un usage et un résultat
Au présent simple : This application stores files. These devices use electricity. Le sujet singulier this application demande stores ; le pluriel these devices demande use. Pour une action en cours : She is saving a file. Un texte peut aussi utiliser le passif : The file is saved in a folder ; l’attention porte alors sur le fichier et le résultat plutôt que sur l’auteur de l’action.

3. Comprendre hors ligne et en ligne
Texte original : « Ama downloads a lesson while a connection is available. She saves the file in a folder named School and checks that it opens without a connection. Later, a friend sends her a link to another page. The link is useful, but the page is not automatically saved on her device. Ama keeps a copy of her own notes in a separate folder. » Le texte distingue un fichier réellement enregistré et une simple adresse. Vérifie ce qui est disponible avant de conclure que tout un site est accessible hors ligne.

4. Lire une règle ou une condition
You must not share someone else\'s password est une règle négative de l’activité. You should keep a backup of your own work est un conseil. Une phrase conditionnelle peut relier situation et résultat : If the file is saved locally, you can open it offline, à condition que l’appareil dispose du logiciel adapté. Pour un événement futur : If I have a connection, I will download the lesson. Dans ce modèle, la proposition après if utilise le présent, pas will.

5. Écrire des règles précises
Une bonne consigne nomme l’action et l’objet : Save your work, plutôt qu’un seul mot computer. Pour expliquer un choix, ajoute because : I keep a backup because I want to protect my work. Garde les règles de mot de passe générales et ne donne pas d’information privée dans un exercice. Relis le sujet, le temps, les modaux et les mots de liaison. Cette activité de langue ne demande ni d’installer un programme ni de transmettre un fichier à un site extérieur.`,
  steps:['Question : Is a link the same as a locally saved file?','Dans le texte, Ama enregistre d’abord un fichier et le teste sans connexion.','Le second élément est seulement un lien reçu.','Réponse : No. A link does not automatically save the page.','Pour décrire une sauvegarde : She saves her work in a folder.'],
  error:'Confondre un lien distant avec un fichier présent sur l’appareil.',fix:'Distingue l’adresse et la copie locale ; le texte doit indiquer un enregistrement et sa vérification.',claim:'Receiving a link automatically means that the whole page is saved for offline use.',truth:'False',proof:'Le texte distingue le lien reçu et le fichier enregistré ; la réception du lien ne crée pas une copie complète.',criteria:'Trois règles compréhensibles pour utiliser un outil numérique, avec un verbe et un objet clairs ; distingue obligation/interdiction/conseil et fichier/lien. Exemple de structure : Save your work. You should keep a backup. You must not share private passwords. N’utilise aucune donnée privée réelle ; production à confirmer.',
  checks:[['Dans le texte, quel élément Ama vérifie-t-elle sans connexion ?',['The lesson file she saved.','Every website on the Internet.','Only the new link from her friend.'],'The lesson file she saved.','Elle teste le fichier réellement enregistré dans son dossier.'],['Complète : This application ___ files.',['stores','store','storing'],'stores','This application est singulier : stores au présent simple.'],['Choisis la phrase conditionnelle du modèle correct.',['If I have a connection, I will download the lesson.','If I will have a connection, I download yesterday.','If I have a connection, I will downloaded the lesson.'],'If I have a connection, I will download the lesson.','Le modèle futur utilise if + présent puis will + base verbale.']]
 }
};

export function enrichEnglishStudy(lesson:RichLesson):RichLesson{
 const guide=lesson.subject==='anglais'?guides[lesson.id]:undefined;
 if(!guide)return lesson;
 const tests=lesson.tests.map(item=>item.id===lesson.id+'-2'?{...item,prompt:guide.claim,answer:guide.truth,explanation:guide.proof}:item.id===lesson.id+'-1'?{...item,explanation:guide.criteria}:item);
 const extra:TestItem[]=guide.checks.map(([prompt,options,answer,explanation],index)=>({id:'english-study-'+lesson.id+'-'+(index+1),type:'mcq',prompt,options,answer,explanation,difficulty:index===0?1:2}));
 return {...lesson,simple:guide.simple,detailed:guide.detailed,workedSteps:guide.steps,commonErrors:[...lesson.commonErrors,{error:guide.error,fix:guide.fix}],tests:[...tests,...extra]};
}
export const englishStudyGuideIds=Object.keys(guides);
