import type {RichLesson,TestItem} from './rich-lessons';
type Guide={detailed:string;steps:string[];pitfall:string;fix:string;claim:string;truth:'Vrai'|'Faux';proof:string;answerExplanation:string;checks:[string,string[],string,string][]};
const guides:Record<string,Guide>={
 'thales':{
  detailed:`Préparer la configuration
Dans le triangle ABC, A, B et C ne sont pas alignés. On prend M sur [AB] et N sur [AC]. Si (MN) est parallèle à (BC), les triangles AMN et ABC sont en configuration de Thalès. Écris d’abord ces alignements et ce parallélisme. Le dessin seul ne prouve pas qu’une droite est parallèle ; un codage ou une donnée de l’énoncé doit le fournir.

Écrire les rapports dans le même ordre
Le petit triangle correspond au grand : A↔A, M↔B, N↔C. On peut écrire AM/AB = AN/AC = MN/BC. Chaque numérateur appartient au petit triangle ; chaque dénominateur au grand. On peut inverser tous les rapports, mais pas seulement un. Les dénominateurs doivent représenter des longueurs non nulles.

Calculer une longueur
Si AM=4 cm, AB=10 cm et AC=15 cm, on écrit 4/10=AN/15. Le produit en croix donne 10×AN=4×15, donc AN=6 cm. Le rapport vaut 0,4 : AN doit être plus petite que AC dans cette configuration emboîtée. Ce contrôle ne remplace pas le calcul, mais repère un rapport inversé.

Utiliser la réciproque
Pour démontrer le parallélisme, il faut les alignements dans le même ordre et l’égalité de rapports de longueurs correspondantes. Par exemple, M∈[AB], N∈[AC], AM/AB=4/10 et AN/AC=6/15 : les rapports sont égaux à 0,4 ; la réciproque permet de conclure (MN)∥(BC). On n’utilise pas la propriété directe pour prouver le parallélisme qui lui servirait déjà d’hypothèse.

Méthode sur une copie
Nomme les triangles, écris les conditions, annonce la propriété, donne l’égalité avant les nombres, résous puis indique l’unité. Si des points sont sur des prolongements, refais soigneusement la correspondance et l’ordre des points au lieu d’appliquer sans contrôle le modèle emboîté de cette fiche.`,
  steps:['M∈[AB], N∈[AC] et (MN)∥(BC).','Thalès : AM/AB = AN/AC.','4/10 = AN/15.','10×AN = 60, donc AN = 6 cm.','Contrôle : AN/AC = 6/15 = 0,4, comme AM/AB.'],
  pitfall:'Utiliser la réciproque sans vérifier les alignements et l’ordre.',fix:'Écris les deux alignements puis les deux rapports correspondants avant de conclure.',claim:'L’égalité de deux rapports suffit à elle seule à prouver un parallélisme, sans vérifier les alignements.',truth:'Faux',proof:'La réciproque exige une configuration et un ordre des points adaptés, en plus de l’égalité des rapports.',answerExplanation:'Par Thalès : AN/15=4/10 ; AN=15×4/10=6.',
  checks:[['AM/AB = 2/5 et AC=20 cm dans la configuration donnée. AN vaut…',['8 cm','50 cm','18 cm'],'8 cm','AN=(2/5)×20=8 cm.'],['Pour écrire Thalès dans les triangles AMN et ABC correspondants, quel rapport est cohérent avec AM/AB ?',['AN/AC','AC/AN','AB/AN'],'AN/AC','Le rapport conserve l’ordre petit/grand : AN/AC.'],['Si AM/AB=0,4 et AN/AC=0,5, peut-on conclure le parallélisme par cette réciproque ?',['Non, les rapports ne sont pas égaux.','Oui, car les rapports sont positifs.','Oui, car 0,4 est proche de 0,5.'],'Non, les rapports ne sont pas égaux.','Une proximité numérique ne remplace pas l’égalité exacte.']]
 },
 'triangle-rectangle':{
  detailed:`Choisir l’hypoténuse
Dans un triangle rectangle, l’hypoténuse est le côté opposé à l’angle droit. C’est le plus long côté. Si ABC est rectangle en A, BC est l’hypoténuse et BC²=AB²+AC². La position du triangle sur la feuille ne change rien : le côté oblique du dessin n’est pas automatiquement l’hypoténuse.

Calculer une longueur
Avec AB=6 cm et AC=8 cm, BC²=36+64=100. Une longueur est positive, donc BC=√100=10 cm. Si l’hypoténuse et un autre côté sont connus, on soustrait : avec BC=13 cm et AB=5 cm, AC²=169−25=144, d’où AC=12 cm. Le résultat intermédiaire est une aire au carré ; la longueur finale ne s’obtient qu’après la racine.

Prouver un angle droit
Pour la réciproque, repère le plus grand côté et compare son carré à la somme des deux autres carrés. Pour 5, 12 et 13 : 13²=169 et 5²+12²=169 ; le triangle est rectangle, et le côté de longueur 13 est l’hypoténuse. Si l’égalité est fausse, le triangle n’est pas rectangle. On ne suppose pas l’angle droit pour démontrer qu’il existe.

Choisir un rapport trigonométrique
Pour un angle aigu α d’un triangle rectangle : sin α = opposé/hypoténuse ; cos α = adjacent/hypoténuse ; tan α = opposé/adjacent. Le côté opposé et le côté adjacent changent quand on choisit l’autre angle aigu ; l’hypoténuse ne change pas. Si l’opposé vaut 6, l’adjacent 8 et l’hypoténuse 10, sin α=0,6, cos α=0,8 et tan α=0,75.

Contrôler les calculs
Le sinus et le cosinus d’un angle aigu sont compris entre 0 et 1. Pour chercher un angle avec une calculatrice, utilise la fonction inverse adaptée et le mode degrés si l’énoncé travaille en degrés. Garde suffisamment de chiffres avant d’arrondir, puis indique la précision demandée.`,
  steps:['Triangle rectangle : côtés de l’angle droit 6 cm et 8 cm.','Écris c² = 6² + 8².','c² = 36 + 64 = 100.','c = √100 = 10 cm car une longueur est positive.','Contrôle : 10 est plus grand que 6 et que 8.'],
  pitfall:'Confondre le carré d’une longueur et la longueur.',fix:'Après Pythagore, prends la racine carrée positive et remets l’unité de longueur.',claim:'Un triangle de côtés 5 cm, 12 cm et 13 cm est rectangle.',truth:'Vrai',proof:'13 est le plus grand côté et 13²=169=5²+12² ; la réciproque de Pythagore s’applique.',answerExplanation:'L’hypoténuse c vérifie c²=6²+8²=100, donc c=10.',
  checks:[['Une hypoténuse vaut 13 cm et un autre côté 5 cm. Le troisième côté vaut…',['12 cm','18 cm','√194 cm'],'12 cm','Son carré vaut 13²−5²=144 ; sa longueur vaut 12 cm.'],['Dans un triangle rectangle, sin α est égal à…',['côté opposé / hypoténuse','côté adjacent / hypoténuse','hypoténuse / côté opposé'],'côté opposé / hypoténuse','Le sinus utilise l’opposé à l’angle aigu choisi et l’hypoténuse.'],['Pour prouver qu’un triangle est rectangle, quelle égalité comparer ?',['carré du plus grand côté = somme des deux autres carrés','plus grand côté = somme des deux autres','carré du plus petit côté = somme des deux autres carrés'],'carré du plus grand côté = somme des deux autres carrés','C’est la condition de la réciproque de Pythagore.']]
 },
 'calcul-numerique':{
  detailed:`Lire et représenter les intervalles
[a;b] comprend ses deux bornes ; ]a;b[ les exclut. Ainsi x∈[−2;3[ signifie −2≤x<3. Une borne infinie n’est jamais incluse : x>−3 se note x∈]−3;+∞[. Fais une droite graduée pour vérifier quelle partie est conservée et si la borne est autorisée.

Combiner deux contraintes
L’intersection A∩B garde les nombres qui appartiennent aux deux ensembles. La réunion A∪B garde ceux qui appartiennent à au moins l’un des deux. Par exemple [−2;3]∩[1;5]=[1;3], tandis que leur réunion vaut [−2;5]. Si les intervalles ne se touchent pas, leur réunion ne se transforme pas en un seul intervalle continu : elle conserve le trou.

Calculer et comparer
Pour additionner des fractions, commence par un dénominateur commun non nul : 1/2+1/3=3/6+2/6=5/6. Pour multiplier, multiplie les numérateurs entre eux et les dénominateurs entre eux. Pour diviser par une fraction non nulle, multiplie par son inverse. Ne simplifie pas des termes de part et d’autre d’un signe + comme s’ils étaient des facteurs.

Transformer une inégalité
Ajouter ou retrancher un même nombre conserve le sens. Multiplier ou diviser par un nombre strictement positif le conserve aussi. Avec un nombre négatif, le sens s’inverse : −2x<6 donne x>−3. L’ajout d’un nombre négatif n’inverse pas le sens : x−2<6 donne x<8. Distingue donc l’opération du seul signe du nombre.

Comprendre la valeur absolue et les encadrements
|x| est la distance de x à 0 : elle est positive ou nulle, et |−4|=4. Pour vérifier un encadrement, compare les bornes et la valeur dans le bon ordre. Certaines opérations exigent une condition de signe : sur les nombres positifs, prendre les inverses inverse l’ordre, alors que l’élévation au carré ne conserve pas l’ordre sur tout ℝ. Teste par exemple −3<2 mais 9>4. Justifie les conditions au lieu de transformer tous les symboles mécaniquement.`,
  steps:['Résoudre −2x<6.','Diviser les deux membres par −2, nombre négatif.','Inverser le sens de l’inégalité : x>−3.','Solutions : ]−3;+∞[.','Vérifie avec x=0 : −2×0<6 est vrai.'],
  pitfall:'Élever une inégalité au carré sans contrôler les signes.',fix:'Le carré n’est pas croissant sur tout ℝ ; examine d’abord les signes ou les intervalles concernés.',claim:'Ajouter −2 aux deux membres d’une inégalité oblige à inverser son sens.',truth:'Faux',proof:'L’addition conserve le sens, même si le nombre ajouté est négatif. Le changement concerne multiplication/division par un négatif.',answerExplanation:'Diviser −2x<6 par −2 inverse le sens : x>−3.',
  checks:[['[−2;3]∩[1;5] est…',['[1;3]','[−2;5]','[−2;1]'],'[1;3]','Les nombres conservés appartiennent aux deux intervalles.'],['1/2+1/3 vaut…',['5/6','2/5','1/5'],'5/6','Avec le dénominateur commun 6 : 3/6+2/6=5/6.'],['La valeur de |−4| est…',['4','−4','0'],'4','La valeur absolue est une distance, donc jamais négative.']]
 },
 'angles-inscrits':{
  detailed:`Reconnaître les angles
Dans un cercle de centre O, un angle au centre a son sommet en O. Un angle inscrit a son sommet sur le cercle et ses côtés portent des cordes. Si les côtés d’un angle aboutissent en A et C, il intercepte l’arc AC qui ne contient pas son sommet. Il faut identifier cet arc avant de comparer les mesures.

Relier le bord et le centre
Un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc. Si l’angle au centre associé mesure 100°, l’angle inscrit mesure 50°. Réciproquement, si l’inscrit mesure 35°, l’angle au centre associé mesure 70°. Attention aux arcs : pour un grand arc, l’angle au centre associé peut être un angle rentrant ; prendre systématiquement le petit angle tracé au centre serait faux.

Comparer deux angles inscrits
Deux angles inscrits interceptant le même arc ont la même mesure. Nomme leurs extrémités et repère de quel côté de la corde sont leurs sommets. Si les sommets sont sur des arcs opposés, ils n’interceptent pas le même arc : on ne peut pas les déclarer égaux par cette propriété. Dans une résolution, écris quel arc est commun au lieu de dire seulement « ils sont dans le même cercle ».

Cas d’un diamètre
Un diamètre délimite un demi-cercle, soit un arc de 180°. Tout angle inscrit qui intercepte ce demi-cercle mesure 90°. On peut ainsi reconnaître un triangle rectangle inscrit dans un cercle dont un côté est le diamètre. Le sommet de l’angle doit être sur le cercle et distinct des extrémités du diamètre.

Méthode de rédaction
Entoure le sommet de chaque angle, nomme les deux extrémités de l’arc, vérifie la nature de l’angle et l’arc choisi, puis applique la relation numérique. Indique les degrés. Une mesure estimée sur la figure n’est qu’un contrôle ; elle ne remplace pas une égalité justifiée.`,
  steps:['O est le centre ; l’angle au centre associé à l’arc AC mesure 100°.','B est sur le cercle et l’angle ABC intercepte ce même arc.','Un angle inscrit vaut la moitié de l’angle au centre associé.','ABC = 100°÷2 = 50°.','La réponse doit citer le même arc et donner l’unité degré.'],
  pitfall:'Comparer deux angles simplement parce qu’ils appartiennent au même cercle.',fix:'Identifie l’arc intercepté par chacun ; la propriété d’égalité exige le même arc.',claim:'Un angle inscrit interceptant un diamètre mesure 90°.',truth:'Vrai',proof:'Le demi-cercle correspond à 180° au centre ; l’angle inscrit mesure sa moitié.',answerExplanation:'Pour le même arc, l’inscrit mesure 100°/2=50°.',
  checks:[['Un angle inscrit mesure 35°. L’angle au centre associé au même arc mesure…',['70°','17,5°','35°'],'70°','L’angle au centre associé est le double : 2×35°=70°.'],['Où se trouve le sommet d’un angle inscrit ?',['Sur le cercle','Toujours au centre','Toujours à l’extérieur du disque'],'Sur le cercle','C’est une condition de définition d’un angle inscrit.'],['Deux angles inscrits sont égaux grâce à la propriété du cours lorsqu’ils interceptent…',['le même arc','deux arcs quelconques','seulement des cordes de directions parallèles'],'le même arc','La justification porte sur l’arc commun, pas seulement sur le cercle.']]
 },
 'vecteurs':{
  detailed:`Décrire un déplacement
Le vecteur AB⃗ représente le déplacement de A vers B. Deux vecteurs égaux ont la même direction, le même sens et la même longueur, même si leurs origines sont différentes. La droite (AB) n’est pas un vecteur et la longueur AB n’indique pas le sens. Le vecteur BA⃗ est l’opposé de AB⃗ : BA⃗=−AB⃗. Si A=B, on obtient le vecteur nul.

Additionner avec Chasles
La relation AB⃗+BC⃗=AC⃗ traduit un trajet de A vers B puis de B vers C. Le point B est une arrivée puis un départ. Si les lettres ne s’enchaînent pas, on peut parfois remplacer un vecteur par un vecteur égal ou utiliser son opposé pour construire un trajet. La somme AB⃗+BA⃗ est nulle : on revient au point de départ.

Utiliser un parallélogramme
Si ABCD est un parallélogramme, AB⃗=DC⃗ et AD⃗=BC⃗. La somme AB⃗+AD⃗ donne AC⃗, la diagonale issue de la même origine A. Attention : AB⃗=CD⃗ est généralement faux, car CD⃗ a le sens opposé à AB⃗. Le nom des sommets et leur ordre sont donc essentiels.

Multiplier et étudier la colinéarité
Le vecteur 2u⃗ garde le sens de u⃗ et double sa longueur ; −2u⃗ double sa longueur et inverse le sens. Deux vecteurs colinéaires peuvent s’écrire u⃗=k v⃗, pour un réel k, avec les précautions nécessaires lorsque l’un des vecteurs est nul. Pour déduire le parallélisme de deux droites, celles-ci doivent être définies par des points distincts. Pour un milieu M de [AB], AM⃗=MB⃗ ; on peut aussi écrire AB⃗=2AM⃗.

Construire puis justifier
Commence par un croquis avec flèches, distingue les égalités de longueurs des égalités de vecteurs, puis écris la relation choisie. Un dessin peut suggérer une colinéarité, mais une égalité vectorielle ou un calcul doit la justifier. Une démonstration gagne à garder le même sens des vecteurs de bout en bout.`,
  steps:['On veut simplifier AB⃗+BC⃗.','Le point B est l’arrivée du premier vecteur et le départ du second.','Le trajet composé va de A à C.','Par Chasles : AB⃗+BC⃗=AC⃗.','Contrôle : AB⃗+BA⃗ donnerait au contraire le vecteur nul.'],
  pitfall:'Déduire une égalité vectorielle de la seule égalité des longueurs.',fix:'Contrôle aussi direction et sens ; deux longueurs égales ne suffisent pas.',claim:'Dans un parallélogramme ABCD, AB⃗=CD⃗.',truth:'Faux',proof:'Le bon sens est AB⃗=DC⃗. CD⃗ est l’opposé de DC⃗.',answerExplanation:'Le trajet de A vers B puis de B vers C est celui de A vers C : AC⃗.',
  checks:[['AB⃗+BA⃗ donne…',['le vecteur nul','2AB⃗','BA⃗'],'le vecteur nul','Les deux déplacements sont opposés et se compensent.'],['Dans un parallélogramme ABCD, AB⃗+AD⃗ est…',['AC⃗','BD⃗','AB⃗'],'AC⃗','La règle du parallélogramme donne la diagonale issue de A.'],['Si M est le milieu de [AB], alors…',['AB⃗=2AM⃗','AM⃗=AB⃗','AM⃗=−MB⃗'],'AB⃗=2AM⃗','Les déplacements AM⃗ et MB⃗ sont égaux ; leur somme est AB⃗.']]
 },
 'equations-r':{
  detailed:`Transformer une égalité sans changer ses solutions
On peut ajouter ou retrancher le même nombre dans les deux membres, puis multiplier ou diviser les deux membres par un même nombre non nul. Pour 3x−7=11, on ajoute 7 : 3x=18 ; on divise par 3 : x=6. La vérification remplace x par 6 dans l’équation initiale : 18−7=11.

Traiter les parenthèses et le produit nul
Développe et réduis avant d’isoler l’inconnue si cela simplifie le problème. Si un produit vaut zéro, au moins un facteur est nul : (2x+1)(x−3)=0 donne 2x+1=0 ou x−3=0, donc x=−1/2 ou x=3. Cette propriété ne s’applique pas directement à une somme, ni à un produit égal à un nombre non nul.

Ne pas diviser par une expression sans condition
Avant de diviser par x ou par x−a, demande si cette expression pourrait être nulle : on risquerait de perdre une solution ou d’effectuer une division impossible. Pour une équation avec un dénominateur, note d’abord les valeurs interdites. Une solution trouvée par transformation doit rester autorisée dans l’expression initiale.

Reconnaître les cas particuliers
Après réduction, 0x=0 est vraie pour tout réel : l’ensemble des solutions est ℝ. En revanche 0x=4 n’a aucune solution : l’ensemble est vide. On ne cherche pas à diviser par zéro pour produire une valeur de x.

Résoudre une inéquation
Les opérations d’addition et de soustraction conservent le sens ; la multiplication ou la division par un négatif l’inverse. Ainsi −2x<6 donne x>−3. La borne −3 n’est pas incluse, puisque l’inégalité est stricte. Sur une copie, écris aussi l’ensemble ]−3;+∞[ et vérifie une valeur de chaque côté de la borne, par exemple 0 et −4.`,
  steps:['Équation : 3x−7=11.','Ajouter 7 aux deux membres : 3x=18.','Diviser par 3 : x=6.','Vérifier dans l’équation initiale : 3×6−7=11.','Conclure : l’ensemble des solutions est {6}.'],
  pitfall:'Diviser par x sans considérer le cas x=0.',fix:'Avant toute division, impose un diviseur non nul et examine le cas exclu séparément.',claim:'L’équation 0x=4 a pour solution x=0.',truth:'Faux',proof:'Le membre gauche vaut toujours 0, jamais 4. L’équation n’a pas de solution.',answerExplanation:'3x−7=11 donne 3x=18, puis x=6 ; 3×6−7=11.',
  checks:[['Les solutions de (2x+1)(x−3)=0 sont…',['−1/2 et 3','1/2 et −3','seulement 3'],'−1/2 et 3','On annule chacun des facteurs : 2x+1=0 ou x−3=0.'],['L’équation 0x=0 est vérifiée…',['par tous les réels','seulement par 0','par aucun réel'],'par tous les réels','Pour toute valeur réelle de x, le produit 0x vaut 0.'],['−2x<6 équivaut à…',['x>−3','x<−3','x>3'],'x>−3','On divise par −2 et inverse le sens.']]
 },
 'pyramides-cones':{
  detailed:`Identifier la base et la hauteur
Une pyramide a une base polygonale et des faces latérales triangulaires qui rejoignent un sommet. Un cône de révolution a une base circulaire. La hauteur h est la distance perpendiculaire du sommet au plan de la base. Une arête latérale de pyramide ou une génératrice de cône n’est généralement pas cette hauteur.

Calculer le volume
Dans les deux cas, V=A×h/3, où A est l’aire de la base. Pour une base d’aire 18 cm² et h=6 cm, V=18×6/3=36 cm³. L’aire doit donc être connue ou calculée avant de remplacer dans la formule. Pour un cône de rayon r, A=πr², donc V=πr²h/3. Avec r=3 cm et h=4 cm, V=π×9×4/3=12π cm³.

Garder les unités cohérentes
Les dimensions doivent utiliser une même unité de longueur avant le calcul de l’aire ou du volume. Une aire en cm² multipliée par une hauteur en cm donne des cm³. Si la hauteur est donnée en mm, convertis-la d’abord ou convertis toutes les données dans une unité commune. Ne confonds pas 1 dm³ et 1 cm³ : 1 dm³=1000 cm³ et correspond à un litre.

Retrouver une dimension
Si V et A sont connus et A>0, la hauteur vaut h=3V/A. Par exemple V=60 cm³ et A=15 cm² donnent h=12 cm. Vérifie la dimension de la réponse : une hauteur s’exprime en cm, pas en cm² ou en cm³. Pour trouver un rayon à partir d’un volume de cône, isole d’abord r² puis prends la racine positive.

Agrandir ou réduire
Si toutes les longueurs sont multipliées par k>0, les aires sont multipliées par k² et les volumes par k³. Une réduction de rapport 1/2 donne donc un volume huit fois plus petit, pas deux fois. Pour une section parallèle à la base d’une pyramide ou d’un cône, vérifie la similitude et le rapport des hauteurs à partir du sommet avant d’utiliser ces puissances.`,
  steps:['Aire de base A=18 cm² ; hauteur perpendiculaire h=6 cm.','V=A×h/3.','V=18×6/3=108/3.','V=36 cm³.','Contrôle : 108 cm³ serait le volume du prisme de même base et hauteur, pas de la pyramide.'],
  pitfall:'Utiliser une génératrice à la place de la hauteur.',fix:'Repère le segment perpendiculaire à la base ; si nécessaire, calcule-le avant le volume.',claim:'Doubler toutes les longueurs d’un cône multiplie son volume par 2.',truth:'Faux',proof:'Le volume est multiplié par 2³=8 lorsque toutes les longueurs sont doublées.',answerExplanation:'V=18×6/3=36 cm³. Le résultat doit indiquer une unité de volume.',
  checks:[['Un cône de rayon 3 cm et hauteur 4 cm a pour volume…',['12π cm³','36π cm³','12π cm²'],'12π cm³','V=π×3²×4/3=12π cm³.'],['Si V=60 cm³ et l’aire de base vaut 15 cm², la hauteur vaut…',['12 cm','4 cm','900 cm'],'12 cm','h=3V/A=3×60/15=12 cm.'],['Une réduction de rapport 1/2 multiplie le volume par…',['1/8','1/2','1/4'],'1/8','Le volume suit le cube du rapport des longueurs : (1/2)³=1/8.']]
 },
 'statistique':{
  detailed:`Organiser la série
Une valeur est un résultat observé ; son effectif est le nombre de fois où elle apparaît. L’effectif total N est la somme des effectifs. Pour les valeurs 10, 12 et 15 d’effectifs respectifs 2, 1 et 2, N=5. On peut développer la série : 10, 10, 12, 15, 15. Cette écriture aide à vérifier un tableau.

Calculer fréquence et pourcentage
La fréquence d’une valeur vaut son effectif divisé par N. Pour 15, f=2/5=0,4, soit 40 %. La somme de toutes les fréquences vaut 1 et celle des pourcentages vaut 100 %. Pour un diagramme circulaire complet, l’angle d’un secteur vaut fréquence×360° ; ici 0,4×360°=144° pour la valeur 15.

Calculer une moyenne pondérée
La moyenne utilise toutes les observations : somme des produits valeur×effectif, divisée par N. Ici (10×2+12×1+15×2)/5=62/5=12,4. Faire (10+12+15)/3 oublierait les effectifs. La moyenne a la même unité que les données et se situe entre la plus petite et la plus grande valeur.

Trouver une médiane
Range les observations dans l’ordre. Pour un effectif impair, la valeur centrale a le rang (N+1)/2. Pour les cinq notes 10,10,12,15,15, le rang central est 3, donc la médiane est 12. Pour un effectif pair, la convention usuelle consiste à prendre la moyenne des deux valeurs centrales ; indique cette méthode. La médiane ne se calcule pas simplement à partir de l’ordre des lignes si le tableau n’est pas trié.

Cumuler et interpréter
Un effectif cumulé croissant compte toutes les observations inférieures ou égales à la valeur considérée. Ici, jusqu’à 12 inclus, il y a 2+1=3 observations, soit 60 %. Pour « au moins 12 », on compte 12 et 15, encore 3 observations dans cet exemple. Lis donc attentivement au plus/au moins/strictement plus. Une moyenne ou une médiane résume une série, sans décrire à elle seule toute sa dispersion.`,
  steps:['Série : 2, 9, 4, 7, 5.','Range : 2, 4, 5, 7, 9.','Il y a 5 observations, effectif impair.','Le rang central est (5+1)/2=3.','La troisième valeur est 5 : médiane=5.'],
  pitfall:'Calculer la moyenne des valeurs distinctes sans leurs effectifs.',fix:'Multiplie chaque valeur par son effectif, additionne puis divise par l’effectif total.',claim:'Pour les valeurs 10, 12 et 15 d’effectifs 2, 1 et 2, la moyenne vaut 12,4.',truth:'Vrai',proof:'La somme pondérée vaut 20+12+30=62 et l’effectif total 5 ; 62/5=12,4.',answerExplanation:'On range 2,4,5,7,9 ; la troisième valeur sur cinq est 5.',
  checks:[['Un effectif de 8 sur un total de 20 représente…',['40 %','8 %','2,5 %'],'40 %','8/20=0,4, soit 40 %.'],['La médiane de 3, 5, 7, 9 selon la convention du cours est…',['6','5','7'],'6','Les deux valeurs centrales sont 5 et 7 ; leur moyenne vaut 6.'],['Un secteur représentant 25 % d’une série dans un disque complet mesure…',['90°','25°','180°'],'90°','Un quart de 360° vaut 90°.']]
 },
 'coordonnees-vecteurs':{
  detailed:`Calculer arrivée moins départ
Dans un repère, si A(xA;yA) et B(xB;yB), alors AB⃗=(xB−xA;yB−yA). Avec A(1;2) et B(4;6), AB⃗=(3;4). L’ordre est essentiel : BA⃗=(−3;−4), l’opposé. Ces coordonnées décrivent un déplacement, pas les coordonnées d’un point unique tant qu’une origine n’est pas choisie.

Additionner et multiplier
Les calculs se font coordonnée par coordonnée : (a;b)+(c;d)=(a+c;b+d), et k(a;b)=(ka;kb). Ainsi (3;4)+(−1;2)=(2;6). Si on sait que AB⃗=(3;4) et A(1;2), alors B s’obtient en ajoutant ce déplacement à A : B(4;6).

Trouver un milieu et une distance
Le milieu M de [AB] a pour coordonnées ((xA+xB)/2;(yA+yB)/2). Ici M(2,5;4). Pour calculer une distance à partir des coordonnées avec AB=√((xB−xA)²+(yB−yA)²), le repère doit être orthonormé. Ici AB=√(9+16)=5 unités. Il ne faut pas prendre la somme 3+4, qui décrit un trajet en deux segments et pas la distance directe.

Tester la colinéarité
Pour u⃗=(a;b) et v⃗=(c;d), le calcul ad−bc permet de tester la colinéarité : il vaut zéro exactement pour des vecteurs colinéaires. Avec (3;4) et (6;8), 3×8−4×6=0. On peut aussi voir le facteur 2. Pour conclure que des points A,B,C sont alignés, on applique ce test à AB⃗ et AC⃗. Pour parler d’une droite (AB), il faut A≠B.

Contrôler l’orthogonalité
Dans un repère orthonormé, deux vecteurs non nuls de coordonnées (a;b) et (c;d) sont orthogonaux si ac+bd=0. Ainsi (3;4) et (−4;3) donnent −12+12=0. Ne confonds pas cette somme avec le déterminant ad−bc de la colinéarité. Commence chaque démonstration par l’énoncé du repère et des points/vecteurs utilisés.`,
  steps:['A(1;2), B(4;6).','AB⃗=(4−1;6−2)=(3;4).','BA⃗=(1−4;2−6)=(−3;−4).','Milieu M=((1+4)/2;(2+6)/2)=(2,5;4).','En repère orthonormé : AB=√(3²+4²)=5.'],
  pitfall:'Utiliser la formule de distance dans un repère non orthonormé sans justification.',fix:'Vérifie que les axes sont perpendiculaires et que les unités de base sont de même longueur.',claim:'Dans un repère orthonormé, la longueur du vecteur (3;4) vaut 7.',truth:'Faux',proof:'Sa longueur vaut √(3²+4²)=5 ; on n’additionne pas simplement les coordonnées.',answerExplanation:'On calcule arrivée moins départ : (4−1;6−2)=(3;4).',
  checks:[['Le milieu de A(0;2) et B(4;6) est…',['(2;4)','(4;8)','(−2;−2)'],'(2;4)','On fait la moyenne de chaque coordonnée : (2;4).'],['Les vecteurs (2;3) et (4;6) sont…',['colinéaires','de sens opposés','orthogonaux dans un repère orthonormé'],'colinéaires','Le second est le double du premier.'],['Si AB⃗=(3;4), alors BA⃗ est…',['(−3;−4)','(3;4)','(4;3)'],'(−3;−4)','Changer départ et arrivée donne le vecteur opposé.']]
 },
 'equations-droites':{
  detailed:`Reconnaître une forme réduite
Une droite non verticale s’écrit y=mx+p. Le coefficient directeur m exprime la variation de y pour une augmentation de x de 1 ; p est l’ordonnée du point où la droite coupe l’axe vertical. Dans y=3x−5, m=3 et p=−5. La droite verticale d’équation x=2 ne peut pas s’écrire sous cette forme avec un coefficient directeur réel.

Déterminer m et p à partir de deux points
Si A(xA;yA) et B(xB;yB) ont des abscisses différentes, m=(yB−yA)/(xB−xA). Pour A(1;2) et B(3;6), m=4/2=2. En utilisant A : 2=2×1+p, donc p=0 ; l’équation est y=2x. Si les deux abscisses sont égales et les points distincts, la droite est verticale : il ne faut pas diviser par zéro.

Vérifier l’appartenance d’un point
Remplace les coordonnées dans l’équation. Pour y=2x+1, le point P(2;5) appartient à la droite car 5=2×2+1. Le point Q(2;6) n’y appartient pas. Cette vérification est souvent plus sûre qu’une lecture approximative du graphique.

Étudier les positions relatives
Deux droites non verticales de même coefficient directeur sont parallèles ou confondues. Si leurs ordonnées à l’origine sont différentes, elles sont distinctes ; si elles sont identiques, leurs équations décrivent la même droite. Dans un repère orthonormé, deux droites non verticales sont perpendiculaires lorsque le produit de leurs coefficients directeurs vaut −1. Une droite horizontale est aussi perpendiculaire à une verticale ; la formule du produit ne traite pas ce cas avec une pente verticale inexistante.

Construire la droite
Calcule deux points distincts, place-les précisément, puis trace la droite. Pour y=2x+1, on peut prendre (0;1) et (1;3). Vérifie les coordonnées, puis identifie visuellement le sens de variation : m>0 monte de gauche à droite ; m<0 descend ; m=0 donne une horizontale. La précision du dessin ne remplace pas le calcul de m.`,
  steps:['Droite : y=3x−5.','Compare à y=mx+p.','Le nombre qui multiplie x est m=3.','Le terme constant est p=−5.','Points de contrôle : pour x=0, y=−5 ; pour x=1, y=−2.'],
  pitfall:'Calculer un coefficient directeur avec deux abscisses égales.',fix:'La droite est verticale si les points sont distincts ; écris x=constante au lieu de diviser par zéro.',claim:'Toute droite du plan peut s’écrire y=mx+p avec m réel.',truth:'Faux',proof:'Les droites verticales ont une équation x=k et aucun coefficient directeur réel.',answerExplanation:'Dans y=3x−5, le coefficient de x est 3 ; l’ordonnée à l’origine est −5.',
  checks:[['Une droite passant par A(1;2) et B(3;6) a pour coefficient directeur…',['2','1/2','4'],'2','m=(6−2)/(3−1)=4/2=2.'],['Le point (2;5) appartient-il à y=2x+1 ?',['Oui','Non','On ne peut jamais le vérifier par calcul.'],'Oui','En remplaçant : 5=2×2+1.'],['Dans un repère orthonormé, une droite de pente 2 est perpendiculaire à une droite de pente…',['−1/2','2','−2'],'−1/2','Le produit 2×(−1/2) vaut −1.']]
 },
 'applications-affines':{
  detailed:`Lire une règle de calcul
Une application affine est donnée par f(x)=ax+b, pour des nombres a et b fixés. L’image d’un nombre x est le résultat f(x). Pour f(x)=2x+3, l’image de 4 est 2×4+3=11. Les parenthèses signalent la valeur choisie de x ; f(4) n’est pas un produit f×4.

Chercher un antécédent
Pour trouver les antécédents d’un nombre y, on résout ax+b=y. Avec f(x)=2x+3, l’antécédent de 11 est 4 car 2x+3=11 donne x=4. Si a≠0, il y a un unique antécédent pour chaque réel y. Si a=0, la fonction est constante : certaines valeurs n’ont aucun antécédent, et sa valeur constante en a une infinité.

Déterminer une fonction à partir de deux valeurs
Si f(1)=5 et f(3)=9, alors a=(9−5)/(3−1)=2. Avec f(1)=5 : 5=2×1+b, donc b=3. La fonction est f(x)=2x+3. Les deux nombres de départ doivent être différents pour utiliser ce quotient. La représentation graphique est une droite ; le point (x;f(x)) appartient à cette droite.

Distinguer affine et proportionnel
Le cas b=0 donne f(x)=ax : c’est une application linéaire et la situation est proportionnelle, avec une droite passant par l’origine. Avec b≠0, doubler x ne double généralement pas f(x). Un tarif original de taxi T(d)=200d+300 contient une part fixe de 300 et une part de 200 par kilomètre : T(2)=700, mais T(4)=1100 et non 1400. Ce tarif est un exemple construit pour apprendre, pas un prix réel.

Étudier la variation et le contexte
Si a>0, f augmente avec x ; si a<0, elle diminue ; si a=0, elle est constante. Dans un problème concret, contrôle aussi le domaine autorisé : une distance peut être positive ou nulle, même si la formule affine est définie pour tous les réels. Une solution algébrique négative peut donc être inadmissible dans la situation. Indique les unités et la signification du résultat.`,
  steps:['f(x)=2x+3 ; on cherche f(4).','Remplace seulement x par 4 : f(4)=2×4+3.','Effectue la multiplication avant l’addition : 8+3.','f(4)=11.','Contrôle inverse : l’équation 2x+3=11 donne x=4.'],
  pitfall:'Confondre chercher une image et chercher un antécédent.',fix:'Pour l’image, remplace x ; pour l’antécédent, résous une équation dont le résultat est donné.',claim:'La fonction f(x)=2x+3 décrit une situation de proportionnalité.',truth:'Faux',proof:'f(0)=3 et non 0 : la droite ne passe pas par l’origine, le terme constant n’est pas nul.',answerExplanation:'f(4)=2×4+3=8+3=11.',
  checks:[['Pour f(x)=2x+3, un antécédent de 11 est…',['4','11','25'],'4','On résout 2x+3=11, d’où x=4.'],['Laquelle est une application linéaire ?',['f(x)=3x','g(x)=3x+1','h(x)=x²'],'f(x)=3x','Une application linéaire est de la forme ax, sans terme constant non nul.'],['Une fonction affine de coefficient a=−2 est…',['décroissante','croissante','nécessairement constante'],'décroissante','Quand a<0, augmenter x fait diminuer ax+b.']]
 },
 'equations-rxr':{
  detailed:`Comprendre une solution commune
Une équation à deux inconnues décrit des couples (x;y). Résoudre un système demande que le même couple satisfasse toutes les lignes. Le couple est ordonné : (3;2) ne désigne pas la même valeur pour x et y que (2;3). Dans x+y=5 et x−y=1, le couple (3;2) vérifie 3+2=5 et 3−2=1.

Combiner les équations
Additionner les deux lignes de ce système élimine y : 2x=6, donc x=3. On remplace dans x+y=5 : y=2. On peut multiplier une ligne par un nombre non nul avant de combiner pour obtenir des coefficients opposés. Écris les opérations ; ne transforme pas une seule partie d’une égalité.

Substituer
Avec x+y=5, on peut isoler y=5−x, puis remplacer y dans la seconde équation : x−(5−x)=1, soit 2x−5=1. Après le calcul de x, on retrouve y, puis on vérifie les deux valeurs dans les équations initiales. Attention au signe moins devant une parenthèse.

Lire graphiquement et traiter les cas particuliers
Deux équations de droites peuvent avoir un point d’intersection, aucun si les droites sont parallèles distinctes, ou une infinité si elles sont confondues. Par exemple x+y=2 et 2x+2y=4 donnent la même contrainte, donc une infinité de couples. En remplaçant la seconde ligne par 2x+2y=6, le système devient impossible. Un dessin suggère le résultat ; le calcul donne les valeurs exactes.

Comprendre des inéquations du plan
Une inéquation comme x+y≤5 décrit un demi-plan avec sa droite frontière incluse. Avec x≥0 et y≥0, les solutions communes forment la région du premier quadrant située sous cette frontière. Les couples (0;0), (5;0) et (0;5) vérifient les contraintes ; (4;4) ne les vérifie pas. Pour plusieurs inéquations, on garde l’intersection des régions et on vérifie un point test. Dans un problème, traduis enfin x et y dans le contexte et conserve seulement les couples admissibles.`,
  steps:['Système : x+y=5 et x−y=1.','Additionner : 2x=6, donc x=3.','Remplacer dans la première équation : 3+y=5.','y=2 ; couple candidat (3;2).','Contrôler les deux lignes : 3+2=5 et 3−2=1.'],
  pitfall:'S’arrêter après avoir trouvé x ou satisfait une seule équation.',fix:'Trouve le couple complet et remplace ses deux valeurs dans toutes les équations initiales.',claim:'Le couple (4;1) résout x+y=5 et x−y=1.',truth:'Faux',proof:'Il vérifie la première ligne, mais 4−1=3 et non 1.',answerExplanation:'En additionnant : 2x=6, donc x=3 ; ensuite y=2.',
  checks:[['Le système x+y=5 et x−y=1 a pour solution…',['(3;2)','(2;3)','(4;1)'],'(3;2)','3+2=5 et 3−2=1.'],['x+y=2 et 2x+2y=4 ont…',['une infinité de solutions','aucune solution','seulement (1;1)'],'une infinité de solutions','La seconde ligne est le double de la première : elles expriment la même contrainte.'],['Quel couple vérifie x≥0, y≥0 et x+y≤5 ?',['(2;3)','(4;4)','(−1;2)'],'(2;3)','2 et 3 sont positifs et leur somme vaut 5, frontière incluse.']]
 },
 'racines-carrees':{
  detailed:`Définition et domaine
Pour a≥0, √a est l’unique nombre positif ou nul dont le carré est a. On a √0=0 et √25=5, pas −5. En revanche l’équation x²=25 a deux solutions, −5 et 5 : ne confonds pas résoudre une équation et écrire le symbole √25. Dans les réels, √a n’est pas définie si a<0.

Utiliser les propriétés avec leurs conditions
Pour a,b≥0 : √(ab)=√a×√b. Si b>0, √(a/b)=√a/√b. Pour tout réel x, √(x²)=|x| ; ainsi √((−3)²)=3. La formule √(a²b)=a√b ne peut donc être utilisée sans condition de signe sur a : avec b≥0, on écrit en général |a|√b.

Simplifier et réduire
Dans √50, cherche un facteur carré parfait : 50=25×2, donc √50=5√2. De même √8=√(4×2)=2√2. Alors √50−2√8=5√2−4√2=√2. On ne regroupe que les mêmes racines ; 2√2+3√3 ne se réduit pas en 5√5. Comme pour des termes en x, le coefficient multiplie toute la racine.

Ne pas distribuer la racine sur une somme
En général √(a+b) n’est pas égale à √a+√b. Le contre-exemple 9 et 16 suffit : √25=5, tandis que √9+√16=3+4=7. Avant d’appliquer une propriété, identifie donc si l’opération sous la racine est un produit, un quotient ou une somme.

Transformer un dénominateur et vérifier
Pour 3/√2, multiplie numérateur et dénominateur par √2, qui est non nul : 3/√2=3√2/2. La valeur de la fraction est conservée. Si une valeur approchée est demandée, garde d’abord la forme exacte puis arrondis à la fin. Pour vérifier un résultat positif annoncé comme racine de a, élève-le au carré et retrouve a.`,
  steps:['√50−2√8.','50=25×2 et 8=4×2.','√50=5√2 ; √8=2√2.','5√2−2×2√2=5√2−4√2.','Résultat exact : √2.'],
  pitfall:'Écrire √(x²)=x même lorsque x est négatif.',fix:'La racine est positive ou nulle : √(x²)=|x| pour tout réel x.',claim:'√((−3)²)=−3.',truth:'Faux',proof:'√9=3 ; la racine carrée est positive ou nulle.',answerExplanation:'On simplifie chaque racine par un carré parfait avant de regrouper les termes de même nature.',
  checks:[['√((−4)²) vaut…',['4','−4','16'],'4','√16=4 ; cela illustre √(x²)=|x|.'],['Laquelle est une égalité vraie ?',['√(9×4)=√9×√4','√(9+4)=√9+√4','√9=−3'],'√(9×4)=√9×√4','La propriété du produit s’applique à des nombres positifs ou nuls.'],['3/√2 s’écrit aussi…',['3√2/2','3√2','3/2'],'3√2/2','On multiplie en haut et en bas par √2 ; le dénominateur devient 2.']]
 }
};

export function enrichMathsStudy(lesson:RichLesson):RichLesson{
 const guide=lesson.subject==='mathematiques'?guides[lesson.id]:undefined;
 if(!guide)return lesson;
 const tests=lesson.tests.map(item=>{
  if(item.id===lesson.id+'-tf')return {...item,prompt:guide.claim,answer:guide.truth,explanation:guide.proof};
  if(item.id===lesson.id+'-mcq')return {...item,...(lesson.id==='pyramides-cones'?{prompt:item.prompt+' Donne aussi l’unité de volume.',answer:'36 cm³'}:{}),explanation:guide.answerExplanation};
  return item;
 });
 const extra:TestItem[]=guide.checks.map(([prompt,options,answer,explanation],index)=>({id:'math-study-'+lesson.id+'-'+(index+1),type:'mcq',prompt,options,answer,explanation,difficulty:index===0?1:2}));
 return {...lesson,detailed:guide.detailed,workedSteps:guide.steps,commonErrors:[...lesson.commonErrors,{error:guide.pitfall,fix:guide.fix}],tests:[...tests,...extra]};
}

export const mathsStudyGuideIds=Object.keys(guides);
