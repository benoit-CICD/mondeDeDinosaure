// Les créatures ajoutées en décembre 2026 : des dinosaures célèbres qui manquaient au site,
// des cousins du T-rex, des herbivores connus, des dinosaures d'histoire et de France.
// Faits vérifiés en décembre 2026 (sources en commentaire) ; les points débattus sont dits avec prudence.
export const dinos = [
// Sources : Xu et al. 2012 (Nature 484) ; https://en.wikipedia.org/wiki/Yutyrannus ;
//   https://nhm.ac.uk/discover/dino-directory/yutyrannus.html ;
//   https://blogs.nature.com/blog/largest-feathered-dinosaur-discovered-in-china/
{
  slug: "yutyrannus",
  nom: "Yutyrannus",
  prononciation: "you-ti-ra-nuss",
  sens: "« le beau tyran à plumes »",
  periode: "cretace",
  epoque: "Crétacé inférieur",
  ageDebut: 126, ageFin: 122,
  famille: "theropodes",
  archetype: "theropode-plume",
  regime: "carnivore",
  longueur: 7.5, hauteur: 2.2, poids: 1100, vitesse: 30,
  lieux: ["Asie"],
  decouverte: { annee: 2012, par: "Xu Xing et son équipe", lieu: "Liaoning, Chine" },
  vraiDino: true,
  couleurs: ["#9a5b6f", "#e3b2c0", "#52283a"],
  accroche: "Un cousin du T-rex, grand comme un camion… et couvert de plumes !",
  comparaison: "aussi long qu’un camion de pompiers",
  cri: "GROOOUH !",
  paragraphes: [
    "Yutyrannus est un cousin ancien du T-rex : il vivait en Chine il y a environ 125 millions d’années, près de 60 millions d’années avant lui.",
    "On a retrouvé trois squelettes presque complets : un adulte et deux jeunes. Autour de leurs os, la roche a gardé l’empreinte de leurs plumes. Ce n’étaient pas des plumes d’oiseau, mais de longs filaments, comme un duvet, qui mesuraient jusqu’à 20 centimètres.",
    "Ces plumes étaient sans doute bien utiles : dans sa région, il faisait plutôt frais, environ 10 °C en moyenne sur l’année. Elles l’aidaient peut-être à garder sa chaleur, comme un manteau.",
    "Les trois Yutyrannus ont été trouvés ensemble. Certains paléontologues pensent qu’ils chassaient en groupe. Mais on ne sait pas comment ils sont morts : ils sont peut-être simplement arrivés au même endroit par hasard."
  ],
  superPouvoir: { titre: "Le manteau de plumes", texte: "C’est le plus grand dinosaure dont on a retrouvé les plumes : il pesait environ une tonne !" },
  saviezVous: [
    "Il avait trois doigts à chaque main, alors que le T-rex n’en avait que deux.",
    "Une crête d’os courait sur le dessus de son museau.",
    "Les premiers calculs lui donnaient 9 mètres de long. Des études plus récentes le voient plutôt autour de 7,5 mètres."
  ]
},
// Sources : Zanno et Makovicky 2013 (Nature Communications 4:2827) ;
//   https://news.ncsu.edu/releases/new-predator-dinosaur-siats ; https://en.wikipedia.org/wiki/Siats ;
//   https://www.nationalgeographic.com/animals/article/131122-dinosaur-carnivore-rex-predator-science-paleontology-utah
//   Classement débattu : Naish et Cau 2022 (mégaraptoriens parmi les tyrannosaures), Kellermann et al. 2025.
{
  slug: "siats",
  nom: "Siats",
  prononciation: "si-atch",
  sens: "le nom d’un monstre des légendes du peuple ute",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 99, ageFin: 94,
  famille: "theropodes",
  archetype: "theropode-grand",
  regime: "carnivore",
  longueur: 10, hauteur: 3, poids: 4000, vitesse: 25,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 2008, par: "Lindsay Zanno et Peter Makovicky", lieu: "Utah, États-Unis" },
  vraiDino: true,
  couleurs: ["#4d6b6b", "#a9cccc", "#253b3b"],
  accroche: "Le géant qui empêchait les tyrannosaures de devenir les rois !",
  comparaison: "aussi long qu’un bus",
  cri: "RRRAAAWWR !",
  paragraphes: [
    "En 2008, dans le désert de l’Utah, aux États-Unis, deux paléontologues ont vu des os dépasser d’une colline. Il leur a fallu plusieurs étés pour tout dégager. C’était un grand carnivore inconnu : Siats.",
    "Il vivait il y a environ 95 millions d’années. Son squelette n’était pas fini de grandir : c’était un jeune. Il mesurait pourtant déjà une dizaine de mètres et pesait au moins 4 tonnes. Adulte, il aurait pu être encore plus grand.",
    "À la même époque, les tyrannosaures d’Amérique du Nord étaient petits. Les paléontologues pensent que de grands chasseurs comme Siats occupaient la place de roi. Les tyrannosaures ne seraient devenus des géants qu’après la disparition de ces rivaux.",
    "On n’a retrouvé ni son crâne ni ses dents : seulement des vertèbres, des os de la hanche et des pattes. Son visage, sur les dessins, est donc imaginé. Les paléontologues ne sont pas d’accord sur sa famille : cousin de l’Allosaurus pour les uns, parent lointain des tyrannosaures pour d’autres."
  ],
  superPouvoir: { titre: "Le roi d’avant le T-rex", texte: "Il régnait sur son territoire avant que les tyrannosaures ne deviennent géants." },
  saviezVous: [
    "Siats porte le nom d’un monstre géant des légendes du peuple ute, des Amérindiens de l’Utah.",
    "La deuxième partie de son nom, meekerorum, remercie la famille Meeker, qui a aidé de jeunes paléontologues.",
    "Dans les mêmes roches, on a trouvé un petit tyrannosaure, Moros : les deux vivaient sans doute à peu près à la même époque."
  ]
},
// Sources Amargasaurus :
//   https://en.wikipedia.org/wiki/Amargasaurus
//   https://fr.wikipedia.org/wiki/Amargasaurus
//   Cerda et al. 2022, Journal of Anatomy 240 : 1005-1019, doi 10.1111/joa.13659 : https://pmc.ncbi.nlm.nih.gov/articles/PMC9119615
//   https://pubmed.ncbi.nlm.nih.gov/35332552/
//   Salgado & Bonaparte 1991, Ameghiniana (description) ; Carabajal et al. 2014 (oreille interne, posture de la tête)
// Taille : 9 à 13 m, 2,5 à 4 t selon les auteurs (Mazzetta et al. 2004, Novas 2009) -> 10 m, 3 t.
// Âge : Formation La Amarga, Barrémien-Aptien (environ 129 à 122 Ma ; la WP fr est incohérente entre intro et infobox).
{
  slug: "amargasaurus",
  nom: "Amargasaurus",
  prononciation: "a-mar-ga-so-russ",
  sens: "« le lézard de La Amarga »",
  periode: "cretace",
  epoque: "Crétacé inférieur",
  ageDebut: 129, ageFin: 122,
  famille: "sauropodes",
  archetype: "sauropode-epines",
  regime: "herbivore",
  longueur: 10, hauteur: 3, poids: 3000, vitesse: 12,
  lieux: ["Amérique du Sud"],
  decouverte: { annee: 1991, par: "Leonardo Salgado et José Bonaparte", lieu: "Neuquén, Argentine" },
  vraiDino: true,
  couleurs: ["#a8654a", "#e6bfa6", "#5a3022"],
  accroche: "Un long cou hérissé de deux rangées d’épines !",
  comparaison: "aussi long qu’un camion de pompiers",
  cri: "Hrrmmm-hrrmmm !",
  paragraphes: [
    "Sur le cou d’Amargasaurus se dressaient deux rangées de longues épines d’os, côte à côte. Les plus hautes mesuraient environ 60 centimètres. Ce sont les plus hautes épines connues chez un sauropode.",
    "À quoi servaient-elles ? Les paléontologues hésitent. Pour certains, une peau tendue entre les épines formait une sorte de voile. Pour d’autres, les épines étaient couvertes de corne, comme les cornes d’une vache. Une étude de 2022 penche pour la voile, mais la question n’est pas réglée.",
    "Ces épines servaient peut-être à se faire remarquer, à impressionner un rival ou à décourager un prédateur.",
    "Pour un sauropode, il était petit : environ 10 mètres de long et 3 tonnes. Son cou était plutôt court pour un sauropode. On ne connaît qu’un seul squelette, presque complet, trouvé en Argentine en 1984."
  ],
  superPouvoir: { titre: "La crinière d’épines", texte: "Deux rangées de longues épines sur le cou, sans doute pour se faire remarquer ou se faire respecter." },
  saviezVous: [
    "« Amarga » veut dire « amère » en espagnol. C’est le nom du ruisseau près duquel on l’a trouvé.",
    "D’après la forme de son oreille interne, il tenait sans doute la tête basse, pour brouter près du sol.",
    "Son squelette est conservé dans un musée de Buenos Aires, la capitale de l’Argentine."
  ]
},
// Sources Mamenchisaurus :
//   https://en.wikipedia.org/wiki/Mamenchisaurus
//   https://fr.wikipedia.org/wiki/Mamenchisaurus
//   https://news.stonybrookmedicine.edu/news/new-fossil-analysis-reveals-dinosaur-with-record-holding-15-meter-long-neck
//   https://www.nhm.ac.uk/discover/news/2023/march/longest-ever-necked-dinosaur-discovered-in-china.html
//   Moore et al. 2023, Journal of Systematic Palaeontology 21 : https://ui.adsabs.harvard.edu/abs/2023JSPal..2171818M/abstract
// Taille : M. hochuanensis 21-22 m, 14 à 18 t (les 45 t de Young et Zhao sont abandonnées) -> 22 m, 15 t.
// Âge : environ 161 à 150 Ma (WP fr : 161,5-149,2 ; M. anyuensis, à 114 Ma, n'appartient sans doute pas au genre).
{
  slug: "mamenchisaurus",
  nom: "Mamenchisaurus",
  prononciation: "ma-mèn-tchi-so-russ",
  sens: "« le lézard de Mamenxi », un ruisseau de Chine",
  periode: "jurassique",
  epoque: "Jurassique supérieur",
  ageDebut: 161, ageFin: 150,
  famille: "sauropodes",
  archetype: "sauropode-long-cou",
  regime: "herbivore",
  longueur: 22, hauteur: 6, poids: 15000, vitesse: 10,
  lieux: ["Asie"],
  decouverte: { annee: 1954, par: "Yang Zhongjian", lieu: "Sichuan, Chine" },
  vraiDino: true,
  couleurs: ["#8a7f72", "#d8cfc2", "#463f37"],
  accroche: "Un cou presque aussi long que tout le reste de son corps !",
  comparaison: "aussi long que deux camions de pompiers, dont un rien que pour le cou",
  cri: "Wooouuummm !",
  paragraphes: [
    "Mamenchisaurus avait l’un des cous les plus longs de tous les animaux. Son cou faisait presque la moitié de la longueur de son corps.",
    "Chez l’espèce Mamenchisaurus hochuanensis, le cou mesurait plus de 9 mètres. Il comptait 18 ou 19 vertèbres, selon les paléontologues. Une girafe n’en a que 7 !",
    "Une autre espèce, Mamenchisaurus sinocanadorum, avait peut-être un cou de 15 mètres. Mais on n’a retrouvé que quelques os de son cou et de sa tête. Les paléontologues ont estimé le reste en le comparant à des cousins mieux connus.",
    "Un cou aussi long, c’était lourd ? Moins qu’on ne croit : ses vertèbres étaient creusées de poches d’air, comme les os des oiseaux. Chez Mamenchisaurus sinocanadorum, elles étaient remplies d’air aux trois quarts environ."
  ],
  superPouvoir: { titre: "Le cou géant", texte: "Un cou si long qu’il pouvait sans doute brouter tout autour de lui sans faire un pas." },
  saviezVous: [
    "Le premier squelette a été découvert en 1952 en Chine, sur le chantier d’une route.",
    "Son nom est né d’une erreur : le nom du ruisseau où on l’a trouvé a été mal noté.",
    "Chez une espèce, de fines côtes longues d’environ 4 mètres longeaient le cou et le rendaient plus raide."
  ]
},
// Sources Ampelosaurus :
//   https://en.wikipedia.org/wiki/Ampelosaurus
//   https://fr.wikipedia.org/wiki/Ampelosaurus
//   https://www.dinosauria.org/musee-english (musée Dinosauria d'Espéraza : squelette « Eva » de 2001, reconstitution grandeur nature)
//   Le Loeuff 1995, « Ampelosaurus atacis (nov. gen., nov. sp.), un nouveau Titanosauridae du Crétacé supérieur de la Haute
//     Vallée de l'Aude (France) », C. R. Acad. Sci. Paris IIa 321 : 693-699 (ostéodermes en plaque, en bulbe, à épine)
//   Le Loeuff 2005, « Osteology of Ampelosaurus atacis (Titanosauria) from Southern France », in Thunder-Lizards (Indiana Univ. Press)
//     (référence citée par la WP ; je n'ai pas pu lire le texte)
//   Klein et al. 2012, PLoS ONE (histologie, pas un nain insulaire) : https://doaj.org/article/46ecb1cee6594e85bd899ee515be0b83
// Taille : Le Loeuff 15-16 m, environ 8 t ; Vila et al. 2022 : 13,9 m et environ 10 t pour le plus grand fémur -> 14 m, 8 t.
// Âge : Marnes Rouges Inférieures, Maastrichtien inférieur, environ 72 à 71 Ma.
{
  slug: "ampelosaurus",
  nom: "Ampelosaurus",
  prononciation: "am-pé-lo-so-russ",
  sens: "« le lézard de la vigne »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 72, ageFin: 71,
  famille: "sauropodes",
  archetype: "sauropode-armure",
  regime: "herbivore",
  longueur: 14, hauteur: 4, poids: 8000, vitesse: 12,
  lieux: ["Europe"],
  decouverte: { annee: 1995, par: "Jean Le Loeuff", lieu: "Campagne-sur-Aude, Aude, France" },
  vraiDino: true,
  couleurs: ["#9a9455", "#dedbaa", "#4e4a26"],
  accroche: "Un dinosaure au long cou, découvert en France, dans l’Aude !",
  comparaison: "un peu plus long qu’un bus",
  cri: "Brrouuum !",
  paragraphes: [
    "Ampelosaurus vivait il y a environ 72 millions d’années dans le sud de la France, là où se trouve aujourd’hui le département de l’Aude.",
    "C’est un titanosaure, de la même famille que l’immense Argentinosaurus. Mais il était bien plus petit que son cousin : environ 14 mètres de long et sans doute 8 à 10 tonnes.",
    "Près de ses os, on a trouvé quelques plaques d’os qui poussaient dans la peau : des « ostéodermes ». Certaines sont plates, d’autres bombées ou munies d’une pointe. Elles ont été trouvées seules : on pense qu’elles sont à lui, sans en être tout à fait sûr.",
    "Ses os viennent du site de Bellevue, près de Campagne-sur-Aude, à quelques kilomètres d’Espéraza. Depuis 1989, les fouilles y ont livré plus de 1 400 os de dinosaures, surtout de titanosaures. Certains appartiennent peut-être à une autre espèce, que les paléontologues étudient encore."
  ],
  superPouvoir: { titre: "La peau renforcée", texte: "Quelques plaques d’os dans la peau, qui le protégeaient peut-être un peu." },
  saviezVous: [
    "Son nom veut dire « le lézard de la vigne » : on l’a trouvé dans une région de vignobles.",
    "En 2001, une étudiante a trouvé un squelette presque complet, surnommé « Eva ». Au musée Dinosauria d’Espéraza, on peut voir une reconstitution grandeur nature d’Ampelosaurus.",
    "Dans les mêmes roches, on a trouvé des coquilles d’œufs de titanosaures. Mais on ne sait pas à quelle espèce elles appartiennent."
  ]
},
// Sources Corythosaurus :
//   https://en.wikipedia.org/wiki/Corythosaurus
//   https://fr.wikipedia.org/wiki/Corythosaurus
//   Evans, Ridgely & Witmer 2009, The Anatomical Record 292 : 1315-1337 (oreille interne, sons graves, crête et appels) :
//     https://people.ohio.edu/witmerl/Downloads/2009_Evans_et_al._lambeosaurine_brains_&_crests.pdf
//   https://www.eurekalert.org/news-releases/836251
// Taille : 7,7 à 9 m ; 2,8 t (Paul 2016), 3,1 t (Seebacher 2001), 3,8 t (Colbert 1962) -> 9 m, 2,8 t (3 t donnait une égalité de puissance avec Maiasaura).
// Âge : Formation de Dinosaur Park et haut de la Formation d'Oldman, environ 77 à 75,7 Ma.
{
  slug: "corythosaurus",
  nom: "Corythosaurus",
  prononciation: "ko-ri-to-so-russ",
  sens: "« le lézard casqué »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 77, ageFin: 76,
  famille: "hadrosaures",
  archetype: "hadrosaure-casque",
  regime: "herbivore",
  longueur: 9, hauteur: 3, poids: 2800, vitesse: 25,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1914, par: "Barnum Brown", lieu: "Alberta, Canada" },
  vraiDino: true,
  couleurs: ["#6e7f8c", "#c9d5dc", "#34414b"],
  accroche: "Un dinosaure à bec de canard coiffé d’un casque !",
  comparaison: "aussi long que deux grandes voitures mises bout à bout",
  cri: "HOUMMMM !",
  paragraphes: [
    "Sur sa tête, Corythosaurus portait une haute crête arrondie. Elle rappelait le casque des soldats de la Grèce antique : c’est pour ça que son nom veut dire « le lézard casqué ».",
    "Cette crête était creuse. À l’intérieur, les passages de son nez faisaient de longs détours avant de rejoindre la gorge. Les paléontologues pensent que l’air y résonnait, comme dans un trombone, pour lancer des appels graves.",
    "Son oreille interne montre qu’il entendait sans doute bien les sons graves, comme ceux de ses propres appels. La crête servait peut-être aussi à se reconnaître de loin entre Corythosaurus.",
    "Les jeunes n’avaient pas encore de crête. Elle commençait à pousser quand l’animal atteignait à peu près la moitié de sa taille d’adulte."
  ],
  superPouvoir: { titre: "Le casque qui résonne", texte: "Une crête creuse qui faisait sans doute résonner sa voix, pour appeler les siens de loin." },
  saviezVous: [
    "Le premier squelette, trouvé au Canada par Barnum Brown, gardait des empreintes de sa peau, couverte de petites écailles.",
    "En 1916, pendant la Première Guerre mondiale, un bateau emportait deux squelettes de Corythosaurus vers l’Angleterre. Il a été coulé : les fossiles reposent toujours au fond de l’océan Atlantique.",
    "On a cru qu’il nageait sous l’eau en respirant par sa crête, comme avec un tuba. Mais la crête n’avait pas de trou au sommet : l’idée a été abandonnée."
  ]
},
// Sources : Zanno et al. 2019, Communications Biology 2:64 : https://pmc.ncbi.nlm.nih.gov/articles/PMC6385174
//   https://en.wikipedia.org/wiki/Moros_intrepidus
//   https://news.ncsu.edu/2019/02/zanno-moros/ (communiqué NC State : cerf mulet, « exceptionnellement rapide », Siats)
//   https://www.eurekalert.org/news-releases/776088 (même communiqué)
//   https://www.kuer.org/2019-02-21/paleontologists-find-an-ancestor-of-t-rex-in-utah-its-small (os qui dépassait d'une colline grise)
//   https://nhmu.utah.edu/articles/tiny-tyrant-stalked-utah-t-rex (78 kg, 6 ou 7 ans, presque adulte)
//   https://www.sciencenews.org/?p=224891 (1,2 m à la hanche) ; longueur d'environ 3 m : presse (AP), pas l'article.
//   Siats : https://en.wikipedia.org/wiki/Siats (membre Mussentuchit, 99 à 94,5 Ma)
{
  slug: "moros",
  nom: "Moros",
  prononciation: "mo-ross",
  sens: "« le présage de malheur »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 96, ageFin: 94,
  famille: "theropodes",
  archetype: "theropode-petit",
  regime: "carnivore",
  longueur: 3, hauteur: 1.2, poids: 80, vitesse: 40,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 2019, par: "Lindsay Zanno et son équipe", lieu: "Utah, États-Unis" },
  vraiDino: true,
  couleurs: ["#b0784a", "#ecc9a2", "#5a3a22"],
  accroche: "Un tout petit cousin du T-rex, léger et taillé pour la course !",
  comparaison: "à peu près de la taille d’un grand cerf",
  cri: "KRIIIK-KRAK !",
  paragraphes: [
    "Moros est un cousin du T-rex, mais en modèle réduit. Il mesurait environ 1,2 mètre à la hanche et pesait à peu près 80 kilos, autant qu’un adulte humain.",
    "Ses pattes étaient longues et fines, comme celles des dinosaures coureurs. Les paléontologues pensent qu’il était léger et très rapide : il pouvait rattraper ses proies et fuir les plus grands carnivores.",
    "La paléontologue Lindsay Zanno a repéré un os de sa patte qui dépassait d’une colline grise, dans le désert de l’Utah. Les os montrent qu’il avait 6 ou 7 ans à sa mort et qu’il était presque adulte.",
    "Ses os ont été trouvés dans la même région que ceux de Siats, un énorme carnivore, et dans les mêmes couches de roches. Les deux vivaient donc sans doute à peu près à la même époque."
  ],
  superPouvoir: { titre: "Les pattes de coureur", texte: "De longues pattes fines et légères, faites pour courir vite." },
  saviezVous: [
    "Il a vécu il y a environ 96 millions d’années. C’est le plus ancien tyrannosaure du Crétacé connu en Amérique du Nord.",
    "Ses plus proches cousins vivaient en Asie. Les paléontologues pensent que ses ancêtres sont venus de là-bas.",
    "On ne connaît de lui qu’une patte arrière et deux petites dents. C’est assez pour savoir qu’il était petit et rapide, mais son crâne reste un mystère."
  ]
},
// Sources : Xu et al. 2006, Nature 439:715-718 : https://www.nature.com/articles/nature04511
//   https://en.wikipedia.org/wiki/Guanlong
//   https://sciencedaily.com/releases/2006/02/060209084256.htm (communiqué GWU : 3 m, 1,1 m à la hanche, crête de 1,5 mm,
//     pleine d'air, 160 Ma, morts à 12 et 6 ans)
//   Fosses : Eberth, Xing et Clark 2010, Palaios ; https://www.nationalgeographic.com/animals/article/100119-dinosaur-fossil-death-pits-footprints
//   https://en.wikipedia.org/wiki/Shishugou_Formation
{
  slug: "guanlong",
  nom: "Guanlong",
  prononciation: "gouan-long",
  sens: "« le dragon couronné »",
  periode: "jurassique",
  epoque: "Jurassique supérieur",
  ageDebut: 161, ageFin: 158,
  famille: "theropodes",
  archetype: "theropode-crete-nez",
  regime: "carnivore",
  longueur: 3, hauteur: 1.1, poids: 125, vitesse: 30,
  lieux: ["Asie"],
  decouverte: { annee: 2006, par: "Xu Xing, James Clark et leur équipe", lieu: "Xinjiang, Chine" },
  vraiDino: true,
  couleurs: ["#7a6a3a", "#d4c79a", "#3d3419"],
  accroche: "Un ancêtre du T-rex avec une crête fine comme du papier sur le nez !",
  comparaison: "aussi long qu’une petite voiture",
  cri: "KIAAA-OUK !",
  paragraphes: [
    "Guanlong vivait en Chine il y a environ 160 millions d’années, près de 100 millions d’années avant le T-rex. On le range parmi les plus anciens cousins connus du roi des dinosaures.",
    "Sur son museau se dressait une grande crête d’os, du nez jusqu’à l’arrière de la tête. Elle était creuse, remplie d’air, et épaisse d’à peine 1,5 millimètre. Trop fragile pour se battre, elle servait sans doute à se faire remarquer.",
    "Il était bien plus petit que le T-rex : environ 3 mètres de long. Et contrairement à lui, il avait de longs bras avec trois doigts griffus à chaque main.",
    "Les deux squelettes connus ont été trouvés l’un sur l’autre, dans un trou rempli de boue. Les paléontologues pensent que ces trous étaient peut-être les empreintes de pas d’un énorme dinosaure à long cou : de vrais pièges pour les petits animaux."
  ],
  superPouvoir: { titre: "La crête de parade", texte: "Une crête d’os creuse et très fine sur le museau, sans doute pour se montrer aux autres." },
  saviezVous: [
    "Le squelette de l’adulte avait 12 ans à sa mort, et celui du jeune 6 ans. Chez le jeune, la crête était encore petite.",
    "Il portait peut-être des plumes simples, comme son cousin Dilong, mais on n’en a pas retrouvé sur ses fossiles.",
    "Son nom d’espèce, wucaii, veut dire « aux mille couleurs » : il rappelle les roches colorées du désert où il a été trouvé."
  ]
},
// Sources : https://en.wikipedia.org/wiki/Albertosaurus
//   https://ised-isde.canada.ca/site/science/en/educational-resources/history-geological-survey-canada-175-objects/37-albertosaurus-1884
//     (Commission géologique du Canada : crâne trouvé par Joseph Tyrrell en 1884 au bord de la rivière Red Deer)
//   https://www.lindahall.org/about/news/scientist-of-the-day/joseph-burr-tyrrell (le Royal Tyrrell Museum porte son nom)
//   https://www.guinnessworldrecords.com/world-records/640744-largest-tyrannosaur-bonebed (Dry Island : au moins 12, peut-être 26)
//   Erickson et al. 2006, Science 313:213 (croissance, 28 ans) ; Currie 1998 et Eberth et Currie 2010 (Dry Island).
{
  slug: "albertosaurus",
  nom: "Albertosaurus",
  prononciation: "al-bèr-to-so-russ",
  sens: "« le lézard de l’Alberta »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 71, ageFin: 68,
  famille: "theropodes",
  archetype: "theropode-grand",
  regime: "carnivore",
  longueur: 8, hauteur: 2.5, poids: 2000, vitesse: 30,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1884, par: "Joseph Burr Tyrrell", lieu: "Alberta, Canada" },
  vraiDino: true,
  couleurs: ["#8c5a4a", "#dcb4a4", "#46281f"],
  accroche: "Un cousin du T-rex, plus léger, qui vivait peut-être en bande !",
  comparaison: "aussi long que deux voitures mises bout à bout",
  cri: "GRRROUAF !",
  paragraphes: [
    "Albertosaurus était un tyrannosaure, comme le T-rex, mais plus petit et plus léger : environ 8 mètres de long et 2 tonnes. Il vivait au Canada il y a environ 70 millions d’années.",
    "En 1884, le géologue Joseph Burr Tyrrell cherchait du charbon au bord de la rivière Red Deer. Il a trouvé à la place un crâne de dinosaure carnivore. C’était le premier Albertosaurus.",
    "En 1910, des chercheurs ont découvert un lieu rempli d’os d’Albertosaurus. Le site a ensuite été oublié, puis retrouvé en 1997 par le paléontologue Philip Currie. On y compte au moins 12 individus, jeunes et vieux, peut-être même 26.",
    "Pour Philip Currie, c’est la preuve qu’ils vivaient en groupe. D’autres paléontologues pensent plutôt qu’une sécheresse ou une inondation les a réunis au même endroit."
  ],
  superPouvoir: { titre: "Peut-être en bande", texte: "Des os d’au moins douze Albertosaurus retrouvés ensemble : ils chassaient peut-être en groupe." },
  saviezVous: [
    "Le plus vieil Albertosaurus connu avait 28 ans. Le plus jeune n’avait que 2 ans et pesait environ 50 kilos.",
    "Comme le T-rex, il n’avait que deux doigts à chaque main.",
    "Le grand musée des dinosaures du Canada, le Royal Tyrrell Museum, porte le nom de celui qui a trouvé son premier crâne."
  ]
},
// Sources : https://en.wikipedia.org/wiki/Carcharodontosaurus
//   https://paulsereno.uchicago.edu/discoveries/carcharodontosaurus/ (crâne trouvé en 1995 au Maroc par l'équipe de Paul Sereno)
//   Sereno et al. 1996, Science 272:986 ; Brusatte et Sereno 2007 (C. iguidensis, néotype) ;
//   Amiot et al. 2010, Geology (isotopes : Spinosaurus semi-aquatique, Carcharodontosaurus terrestre) ;
//   étude de 2022 citée par Wikipédia (morsure : environ 25 000 N à l'arrière de la mâchoire, bien moins que le T-rex) ;
//   https://ezorigin.csmonitor.com/1996/0528/052896.feat.scitech.1.html (1996 : crâne d'environ 1,6 m, poids incertain)
//   Spécimen de Stromer redécrit comme Tameryraptor (Kellermann, Cuesta et Rauhut 2025).
{
  slug: "carcharodontosaurus",
  nom: "Carcharodontosaurus",
  prononciation: "kar-ka-ro-don-to-so-russ",
  sens: "« le lézard aux dents de requin »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 100, ageFin: 94,
  famille: "theropodes",
  archetype: "theropode-grand",
  regime: "carnivore",
  longueur: 12, hauteur: 3.8, poids: 6000, vitesse: 25,
  lieux: ["Afrique"],
  decouverte: { annee: 1925, par: "Charles Depéret et Justin Savornin", lieu: "Timimoun, Algérie" },
  vraiDino: true,
  couleurs: ["#b39a73", "#ece0c8", "#5c4a33"],
  accroche: "Un géant du Sahara aux dents tranchantes comme celles d’un requin !",
  comparaison: "aussi long qu’un bus, avec une tête presque aussi grande qu’un enfant de 10 ans",
  cri: "GHRAAAAOR !",
  paragraphes: [
    "Carcharodontosaurus était l’un des plus grands carnivores d’Afrique : environ 12 mètres de long et 6 tonnes. Il vivait il y a près de 100 millions d’années, là où s’étend aujourd’hui le désert du Sahara.",
    "Ses dents étaient plates, tranchantes et crantées sur les bords. Elles ressemblent à celles du grand requin blanc, et c’est ce qui lui a donné son nom. Elles découpaient la viande plutôt qu’elles ne broyaient les os.",
    "Son crâne mesurait environ 1,5 mètre. En 1995, l’équipe du paléontologue Paul Sereno en a trouvé un au Maroc : c’est grâce à lui qu’on sait à quoi ressemblait sa tête.",
    "Il vivait dans la même région que Spinosaurus. Les deux géants ne se gênaient sans doute pas trop : Spinosaurus passait beaucoup de temps près de l’eau, tandis que Carcharodontosaurus chassait plutôt sur la terre ferme."
  ],
  superPouvoir: { titre: "Les dents de requin", texte: "Des dents plates et crantées comme des couteaux, faites pour découper de grandes proies." },
  saviezVous: [
    "Il est de la même famille que Giganotosaurus, son cousin géant d’Amérique du Sud.",
    "Ses premières dents ont été trouvées en 1924 dans le sud de l’Algérie, au bord de canaux creusés pour amener l’eau.",
    "Un squelette trouvé en Égypte et longtemps rangé avec lui a été détruit par une bombe en 1944. Aujourd’hui, les paléontologues pensent qu’il appartenait à un autre dinosaure."
  ]
},
// Sources Protoceratops :
//   https://en.wikipedia.org/wiki/Protoceratops (taille 2 à 2,5 m, 62 à 104 kg ; 75 à 71 Ma ; Granger et Gregory 1923 ;
//     désert à dunes de Djadokhta ; « Fighting Dinosaurs » 1971, le Protoceratops mord la main droite du Velociraptor,
//     ensevelis sans doute par une tempête de sable ou une dune ; groupes de jeunes du même âge, Hone et al. 2014 ;
//     légende du griffon : hypothèse d'A. Mayor, critiquée par Witton 2016 et Witton et Hing 2024)
//   https://www.nhm.ac.uk/discover/dino-directory/protoceratops.html (« first horned face », Granger et Gregory 1923)
//   https://www.nature.com/articles/s41586-020-2412-8 (Norell et al. 2020, œufs à coquille molle)
//   https://news.yale.edu/2020/06/17/hard-news-early-dinosaur-eggs-were-soft-scientists-say (œufs enterrés en couvées)
//   https://www.qmul.ac.uk/media/news/2016/se/first-demonstration-of-sexual-selection-in-dinosaurs-identified.html
//     (Hone et al. 2016 : collerette petite chez les jeunes, qui grandit vite chez les adultes ; parade)
{
  slug: "protoceratops",
  nom: "Protoceratops",
  prononciation: "pro-to-sé-ra-tops",
  sens: "« la première face à cornes »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 75, ageFin: 71,
  famille: "ceratopsiens",
  archetype: "ceratopsien-sans-cornes",
  regime: "herbivore",
  longueur: 2, hauteur: 0.6, poids: 80, vitesse: 20,
  lieux: ["Asie"],
  decouverte: { annee: 1923, par: "Walter Granger et William K. Gregory", lieu: "Désert de Gobi, Mongolie" },
  vraiDino: true,
  couleurs: ["#b59a62", "#ecdcb0", "#5a4a26"],
  accroche: "Un petit cousin du Tricératops, sans vraies cornes, qui pondait des œufs mous !",
  comparaison: "à peu près aussi gros qu’un mouton",
  cri: "GROUK-GROUK !",
  paragraphes: [
    "Protoceratops vivait il y a environ 73 millions d’années dans le désert de Gobi, en Mongolie. Déjà à l’époque, la région était chaude et sèche, avec de grandes dunes de sable.",
    "C’est un petit cousin du Tricératops, mais il n’avait pas de vraies cornes : juste une bosse sur le nez. Derrière la tête, il portait une collerette d’os. Elle était petite chez les jeunes et devenait grande chez les adultes. Elle servait sans doute à se faire remarquer.",
    "En 2020, des chercheurs ont étudié des œufs de Protoceratops avec des bébés à l’intérieur. Leur coquille était molle, comme celle des œufs de tortue. Les parents les enterraient sans doute pour les garder humides.",
    "En 1971, en Mongolie, des paléontologues ont trouvé un fossile célèbre : un Protoceratops et un Vélociraptor morts en plein combat. Le Protoceratops serre dans son bec le bras du Vélociraptor. Les deux ont sans doute été ensevelis d’un coup par le sable."
  ],
  superPouvoir: { titre: "Le bec qui serre", texte: "Un bec solide et des dents tranchantes pour couper les plantes du désert, et pour mordre un Vélociraptor qui l’attaquait." },
  saviezVous: [
    "Les jeunes vivaient parfois en petits groupes d’animaux du même âge, sans adulte avec eux.",
    "En 1923, on a cru que des œufs trouvés en Mongolie étaient les siens. Ils appartenaient en fait à la famille de l’Oviraptor.",
    "Une historienne a proposé que ses crânes, trouvés par des chercheurs d’or, aient inspiré la légende du griffon. Beaucoup de paléontologues en doutent."
  ]
},
// Sources Psittacosaurus :
//   https://en.wikipedia.org/wiki/Psittacosaurus (« parrot lizard » ; 125 à 105 Ma ; P. mongoliensis environ 2 m et
//     « most likely over 20 kg » ; découvert en 1922 par le chauffeur de la 3e expédition d'Asie centrale, nommé par
//     Osborn en 1923 ; plus de 50 gastrolithes ; soies de 16 cm sur la queue du spécimen SMF R 4970 ; 9 à 11 espèces
//     valides, le genre de dinosaure non aviens le plus riche en espèces ; Repenomamus avec un jeune dans le ventre)
//   https://www.nhm.ac.uk/discover/dino-directory/psittacosaurus.html (2 m, 50 kg, Osborn 1923)
//   https://bristol.ac.uk/news/2016/september/dinosaur-colour-patterns.html et
//   https://pmc.ncbi.nlm.nih.gov/articles/PMC5049543 (Vinther et al. 2016, Current Biology : contre-ombrage, dos foncé,
//     ventre clair, forêt à lumière diffuse)
//   https://www.bristol.ac.uk/news/2013/9497.html (Zhao et al. 2013 : bébés à quatre pattes, adultes sur deux)
//   https://www.npr.org/2023/07/18/1188275701/this-fossil-of-a-mammal-biting-a-dinosaur-captures-a-death-battles-final-moments
//     (Han, Mallon et al. 2023, Scientific Reports : Repenomamus mord un Psittacosaurus, coulée volcanique)
{
  slug: "psittacosaurus",
  nom: "Psittacosaurus",
  prononciation: "psi-ta-ko-so-russ",
  sens: "« le lézard perroquet »",
  periode: "cretace",
  epoque: "Crétacé inférieur",
  ageDebut: 125, ageFin: 105,
  famille: "ceratopsiens",
  archetype: "psittacosaure",
  regime: "herbivore",
  longueur: 2, hauteur: 0.5, poids: 20, vitesse: 25,
  lieux: ["Asie"],
  decouverte: { annee: 1923, par: "Henry Fairfield Osborn", lieu: "Mongolie" },
  vraiDino: true,
  couleurs: ["#80583a", "#e6d2b0", "#3e2c1c"],
  accroche: "Un bec de perroquet, et un camouflage connu grâce aux pigments de sa peau fossile !",
  comparaison: "à peu près aussi lourd qu’un enfant de 7 ans",
  cri: "KRRÉK !",
  paragraphes: [
    "Psittacosaurus doit son nom à son bec court et crochu, comme celui d’un perroquet. Il s’en servait pour couper des plantes. Dans son ventre, on trouve parfois plus de cinquante petits cailloux : il les avalait sans doute pour l’aider à broyer sa nourriture.",
    "On connaît le dessin de sa peau. Sur un fossile très bien conservé, des pigments montrent un dos foncé et un ventre clair. Ce camouflage s’appelle le contre-ombrage. Il l’aidait sans doute à passer inaperçu dans une forêt, à l’ombre des arbres.",
    "Ce même fossile porte, sur le dessus de la queue, une rangée de longs poils raides d’environ 16 centimètres. Les paléontologues ne savent pas encore à quoi ils servaient.",
    "Les bébés marchaient à quatre pattes. En grandissant, leurs pattes arrière poussaient bien plus vite que leurs bras. Les adultes marchaient sur deux pattes."
  ],
  superPouvoir: { titre: "Le camouflage", texte: "Un dos foncé et un ventre clair pour se fondre dans l’ombre des forêts." },
  saviezVous: [
    "Un fossile de Chine montre un mammifère, Repenomamus, en train de mordre un Psittacosaurus. Une coulée de débris volcaniques les a ensevelis tous les deux.",
    "C’est l’un des dinosaures qui comptent le plus d’espèces : on en connaît une dizaine.",
    "Le premier squelette a été trouvé en 1922 en Mongolie, par le chauffeur d’une expédition américaine."
  ]
},
// Sources Troodon :
//   https://en.wikipedia.org/wiki/Troodon (dent trouvée en 1855, nommée par Leidy en 1856, prise d'abord pour une dent de
//     lézard ; « wounding tooth » ; nomen dubium pour certains ; Stenonychosaurus ; Varricchio et al. 2025 ; dents aux
//     crans proches de ceux de reptiles herbivores, régime peut-être omnivore ; Alaska : restes plus grands, 2/3 des
//     théropodes trouvés)
//   https://en.wikipedia.org/wiki/Stenonychosaurus (jusqu'à 2,5 m, environ 35 kg ; grands yeux un peu tournés vers
//     l'avant, vision des distances ; gros cerveau ; adulte en position de couvaison, œufs groupés par paires)
//   https://www.nhm.ac.uk/discover/dino-directory/troodon.html (omnivore ; 79 à 75 Ma ; débat sur la validité du nom ;
//     le crâne au gros cerveau est aujourd'hui rangé par certains sous Stenonychosaurus)
//   https://www.eurekalert.org/news-releases/1142541 (Varricchio et Caldwell 2026, PLOS One : proposition d'un nouveau
//     fossile de référence, décision de la Commission internationale de nomenclature zoologique en attente ; 75 à 78 Ma)
//   https://centaur.reading.ac.uk/123748/ (Varricchio, Hogan et Gardner 2025, Journal of Paleontology)
//   https://www.nature.com/articles/385247a0 (Varricchio et al. 1997 : nids, œufs pondus deux par deux, à moitié enterrés)
//   https://ucmp.berkeley.edu/taxa/verts/dinosauria/troodontidae.php (troodontidés : très grandes orbites, grand cerveau)
{
  slug: "troodon",
  nom: "Troodon",
  prononciation: "tro-o-don",
  sens: "« la dent qui blesse »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 78, ageFin: 75,
  famille: "theropodes",
  archetype: "theropode-plume-petit",
  regime: "omnivore",
  longueur: 2.5, hauteur: 1, poids: 40, vitesse: 40,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1856, par: "Joseph Leidy", lieu: "Montana, États-Unis" },
  vraiDino: true,
  couleurs: ["#8a7560", "#e3d3bf", "#46382a"],
  accroche: "Un nom donné à partir d’une seule dent… et un grand débat entre paléontologues !",
  comparaison: "à peu près aussi lourd qu’un enfant de 12 ans",
  cri: "TRIIOU !",
  paragraphes: [
    "En 1855, dans le Montana, aux États-Unis, on a trouvé une petite dent aux bords en dents de scie. L’année suivante, le paléontologue Joseph Leidy l’a appelée Troodon, « la dent qui blesse ». Il a d’abord cru que c’était une dent de lézard.",
    "Plus tard, on a rangé sous ce nom des squelettes de petits dinosaures aux longues pattes fines, sans doute couverts de plumes. Mais une seule dent ne suffit peut-être pas pour reconnaître un animal, et les paléontologues ne sont pas d’accord. Certains donnent à une partie de ces squelettes un autre nom : Stenonychosaurus.",
    "Ces squelettes montrent de très grands yeux, un peu tournés vers l’avant, et un gros cerveau pour un dinosaure. L’animal voyait sans doute bien les distances, et peut-être aussi dans la pénombre.",
    "Dans le Montana, on a découvert des nids attribués à Troodon. Les œufs, allongés, étaient à moitié enterrés et sans doute pondus deux par deux. Un adulte a été trouvé couché sur des œufs : il les couvait peut-être, comme un oiseau."
  ],
  superPouvoir: { titre: "Les grands yeux", texte: "De très grands yeux tournés un peu vers l’avant, sans doute pour bien juger les distances quand la lumière baisse." },
  saviezVous: [
    "Ses dents ressemblent un peu à celles de reptiles qui mangent des plantes : il mangeait peut-être aussi des végétaux, en plus de petits animaux.",
    "En Alaska, près du pôle Nord, les dents de sa famille sont très nombreuses, et plus grosses que plus au sud.",
    "Pour régler le débat, des chercheurs proposent de prendre des os du Montana comme nouveau « modèle » de Troodon, à la place de la dent. Une commission internationale doit encore décider."
  ]
},
// Sources Utahraptor :
//   https://en.wikipedia.org/wiki/Utahraptor (Kirkland, Gaston et Burge 1993 ; griffe : os de 22 cm, environ 24 cm avec
//     l'étui de corne ; 250 à 350 kg selon la plupart des estimations ; robuste, pas aussi rapide que Deinonychus,
//     chasseur à l'affût ; plumes déduites de ses cousins)
//   https://www.nhm.ac.uk/discover/dino-directory/utahraptor.html (« Utah plunderer » ; 5,5 m, 350 kg ; 139 à 135 Ma ;
//     plus grand dromaeosauridé connu ; trapu, sans doute peu rapide et peu doué pour bondir ; ostrommaysi en l'honneur
//     de John Ostrom et Chris Mays ; dinosaure officiel de l'Utah en 2018 après la pétition d'un élève de 10 ans)
//   https://geology.utah.gov/popular/dinosaurs-fossils/megablock (bloc de grès de 9 tonnes, Stikes Quarry : adulte,
//     jeunes et bébés, au moins deux iguanodontes, sables mouvants)
//   https://www.nationalgeographic.com/animals/article/150106-utahraptor-death-trap-fossil (bloc de neuf tonnes,
//     hypothèse de l'iguanodonte enlisé puis des prédateurs piégés)
{
  slug: "utahraptor",
  nom: "Utahraptor",
  prononciation: "iou-ta-rap-tor",
  sens: "« le voleur de l’Utah »",
  periode: "cretace",
  epoque: "Crétacé inférieur",
  ageDebut: 139, ageFin: 135,
  famille: "raptors",
  archetype: "raptor",
  regime: "carnivore",
  longueur: 5.5, hauteur: 1.5, poids: 300, vitesse: 25,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1993, par: "James Kirkland, Robert Gaston et Donald Burge", lieu: "Utah, États-Unis" },
  vraiDino: true,
  couleurs: ["#6b6a4a", "#cfcaa0", "#363521"],
  accroche: "Le plus grand raptor connu, avec une griffe de pied plus longue qu’un crayon neuf !",
  comparaison: "plus long qu’une voiture",
  cri: "KRAAAH !",
  paragraphes: [
    "Utahraptor est le plus grand raptor connu. Il mesurait environ 5,5 mètres de long, presque trois fois plus que le Vélociraptor, et pesait autour de 300 kilos.",
    "Sur chaque pied, il portait une énorme griffe en faucille. L’os seul mesure 22 centimètres. Avec son étui de corne, la griffe était encore un peu plus longue.",
    "Il était bien plus massif que ses cousins, avec des pattes épaisses et musclées. Il ne courait sans doute pas très vite. On pense qu’il chassait plutôt par surprise, à l’affût, peut-être de grands herbivores.",
    "Dans l’Utah, les paléontologues dégagent un bloc de grès de 9 tonnes rempli d’os : un adulte, des jeunes et des bébés Utahraptor, avec au moins deux herbivores de la famille de l’Iguanodon. Une idée : un herbivore se serait enlisé dans des sables mouvants, et les Utahraptor venus le manger auraient été piégés à leur tour."
  ],
  superPouvoir: { titre: "La griffe géante", texte: "Une griffe en faucille de plus de 20 centimètres sur chaque pied, et des pattes sans doute assez fortes pour donner de violents coups." },
  saviezVous: [
    "Depuis 2018, c’est le dinosaure officiel de l’État de l’Utah, grâce à la pétition d’un élève de 10 ans.",
    "On n’a pas retrouvé ses plumes, mais ses cousins raptors en portaient : il était sans doute couvert de plumes lui aussi.",
    "Son nom d’espèce, ostrommaysi, rend hommage à deux personnes : le paléontologue John Ostrom et Chris Mays, qui a aidé à financer les recherches."
  ]
},
// Megalosaurus bucklandii : seule espèce retenue (les autres « Megalosaurus » du XIXᵉ siècle sont exclus).
//   https://en.wikipedia.org/wiki/Megalosaurus
//   https://oumnh.ox.ac.uk/node/265961  (Oxford University Museum of Natural History : Buckland 1824, Stonesfield, mâchoire exposée)
//   https://www.oumnh.ox.ac.uk/node/4062996  (OUMNH : la mâchoire, présentée à la Geological Society en 1824)
//   https://www.birmingham.ac.uk/news/2024/major-new-footprint-discoveries-on-britains-dinosaur-highway  (pistes de Dewars Farm)
//   https://www.nhm.ac.uk/discover/news/2025/january/footprints-from-a-vast-dinosaur-highway-discovered-in-the-uk.html
//   Taille : Paul 2010 (6 m, 700 kg) ; Benson 2010 (943 kg, sans doute sous-estimé) ; Oxford et Birmingham : 9 m.
{
  slug: "megalosaurus",
  nom: "Megalosaurus",
  prononciation: "mé-ga-lo-so-russ",
  sens: "« le grand lézard »",
  periode: "jurassique",
  epoque: "Jurassique moyen",
  ageDebut: 167, ageFin: 165,
  famille: "theropodes",
  archetype: "theropode-grand",
  regime: "carnivore",
  longueur: 7, hauteur: 2, poids: 1000, vitesse: 30,
  lieux: ["Europe"],
  decouverte: { annee: 1824, par: "William Buckland", lieu: "Stonesfield, Angleterre" },
  vraiDino: true,
  couleurs: ["#8a6248", "#d8c2a2", "#45301f"],
  accroche: "Le tout premier dinosaure à avoir reçu un nom, en 1824 !",
  comparaison: "presque aussi long que deux voitures mises bout à bout",
  cri: "GRROOOAR !",
  paragraphes: [
    "En 1824, le savant anglais William Buckland présente des os géants trouvés à Stonesfield, près d’Oxford. Il appelle leur propriétaire Megalosaurus, « le grand lézard ». C’est le premier dinosaure à recevoir un nom scientifique. Le mot « dinosaure », lui, n’a été inventé qu’en 1842.",
    "Son fossile le plus célèbre est un morceau de mâchoire du bas. Ses dents sont longues et recourbées, avec des bords dentelés comme un couteau à pain. Cette mâchoire est aujourd’hui exposée au musée d’histoire naturelle de l’université d’Oxford.",
    "Au début, on l’imaginait à quatre pattes, comme un énorme lézard. On sait maintenant qu’il marchait sur ses deux pattes arrière, avec une longue queue pour garder l’équilibre. Il mesurait sans doute entre 6 et 9 mètres de long. C’était probablement le plus grand chasseur de sa région.",
    "Pendant longtemps, les savants ont rangé sous le nom Megalosaurus presque tous les os de grands carnivores trouvés en Europe, parfois une simple dent. Beaucoup appartenaient en fait à d’autres animaux. Aujourd’hui, les paléontologues ne gardent qu’une espèce : Megalosaurus bucklandii."
  ],
  superPouvoir: { titre: "Les dents-couteaux", texte: "Des dents recourbées, longues comme un doigt, aux bords couverts de minuscules dentelures pour trancher la viande." },
  saviezVous: [
    "En 2024, près d’Oxford, des chercheurs ont dégagé dans une carrière une longue piste d’empreintes à trois doigts griffus, laissée par un Megalosaurus il y a environ 166 millions d’années.",
    "Dès 1676, un savant anglais, Robert Plot, a dessiné un os géant trouvé dans la région. Il a cru qu’il venait d’un géant humain. C’était peut-être un os de Megalosaurus, mais il a été perdu.",
    "Ses bras étaient courts mais très solides, avec sans doute trois doigts."
  ]
},

// Sinosauropteryx prima.
//   https://en.wikipedia.org/wiki/Sinosauropteryx
//   https://www.nhm.ac.uk/discover/dino-directory/sinosauropteryx.html  (Natural History Museum, Londres)
//   https://www.naturalhistory.si.edu/sites/default/files/media/translated_publications/Ji%26amp%3BJi_96.pdf  (Ji et Ji 1996, traduction Smithsonian)
//   https://bristol.ac.uk/news/2017/october/feathered-dinosaur-camouflage.html  (Smithwick et al. 2017, Current Biology, doi:10.1016/j.cub.2017.09.032)
//   https://www.nature.com/articles/nature08740  (Zhang et al. 2010, Nature 463:1075)
//   https://en.wikipedia.org/wiki/Huadanosaurus  (le spécimen IVPP V14202 de Zhang 2010 devient Huadanosaurus)
//   Qiu et al. 2025, National Science Review 12(5) nwaf068, doi:10.1093/nsr/nwaf068
{
  slug: "sinosauropteryx",
  nom: "Sinosauropteryx",
  prononciation: "si-no-so-rop-té-rix",
  sens: "« l’aile de lézard chinoise »",
  periode: "cretace",
  epoque: "Crétacé inférieur",
  ageDebut: 125, ageFin: 122,
  famille: "theropodes",
  archetype: "theropode-plume-raye",
  regime: "carnivore",
  longueur: 1, hauteur: 0.3, poids: 1, vitesse: 30,
  lieux: ["Asie"],
  decouverte: { annee: 1996, par: "Ji Qiang et Ji Shu’an", lieu: "Liaoning, Chine" },
  vraiDino: true,
  couleurs: ["#b5652e", "#f0dcc0", "#5a2e14"],
  accroche: "Le premier dinosaure à plumes découvert… qui n’était pas un oiseau !",
  comparaison: "à peu près aussi long qu’un chat, queue comprise",
  cri: "Tchik-tchik !",
  paragraphes: [
    "En 1996, dans la province du Liaoning, en Chine, un fermier trouve un petit squelette entouré d’une sorte de duvet. Les paléontologues Ji Qiang et Ji Shu’an le nomment Sinosauropteryx. Avant lui, on ne connaissait des plumes que chez les oiseaux et leurs plus proches parents, comme Archaeopteryx.",
    "Ses plumes ne ressemblaient pas à celles d’un pigeon. C’étaient de simples filaments, comme un duvet, longs de 4 centimètres au plus. On en voit sur sa tête, son cou, son dos et sa queue.",
    "Sa queue était immense : 64 vertèbres, plus longue que le reste de son corps. Ses bras, eux, étaient très courts, avec une grosse griffe au pouce. Dans le ventre d’un Sinosauropteryx, on a retrouvé le squelette d’un petit lézard : son dernier repas.",
    "Des traces de pigments sont restées dans ses plumes fossiles. D’après elles, il avait le dos foncé, le ventre clair, une queue rayée et sans doute un masque sombre autour des yeux, comme un raton laveur. On l’a longtemps imaginé roux. Mais le fossile étudié pour cette couleur a été rangé en 2025 dans une autre espèce : sa vraie teinte reste incertaine."
  ],
  superPouvoir: { titre: "Le camouflage", texte: "Un dos foncé et un ventre clair : ce motif rend un animal plus difficile à repérer." },
  saviezVous: [
    "Un fossile contient des œufs qui n’avaient pas encore été pondus : c’était sans doute une femelle.",
    "Son nom complet est Sinosauropteryx prima. « Prima » veut dire « la première ».",
    "Le fermier qui l’a trouvé a fendu la pierre en deux et vendu chaque moitié à un musée différent."
  ]
},

// Pteranodon (ptérosaure, PAS un dinosaure).
//   https://en.wikipedia.org/wiki/Pteranodon
//   https://www.amnh.org/explore/ology/ology-cards/358-pteranodon-longiceps  (American Museum of Natural History)
//   https://ebsco.com/research-starters/geology/pteranodon
//   Witton et Habib 2010, PLoS ONE (masse des grands mâles : 20 à 35 kg) : https://pmc.ncbi.nlm.nih.gov/articles/PMC2981443
//   Envergure : mâles 5,6 m en moyenne (jusqu'à 7,6 m), femelles 3,8 m (Bennett, d'après Wikipédia).
{
  slug: "pteranodon",
  nom: "Pteranodon",
  prononciation: "pté-ra-no-don",
  sens: "« l’aile sans dent »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 86, ageFin: 78,
  famille: "pterosaures",
  archetype: "pterosaure-crete",
  regime: "piscivore",
  longueur: 6, hauteur: 1.5, poids: 25, vitesse: 50,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1876, par: "Othniel Charles Marsh", lieu: "Kansas, États-Unis" },
  vraiDino: false,
  couleurs: ["#c9b28f", "#f3ead8", "#5d4a33"],
  accroche: "Un géant des airs sans une seule dent. (Et ce n’est pas un dinosaure !)",
  comparaison: "ailes ouvertes, plus large qu’une girafe n’est haute",
  cri: "Kraaak-kraaak !",
  paragraphes: [
    "Pteranodon planait au-dessus d’une mer chaude qui coupait alors l’Amérique du Nord en deux. La plupart de ses fossiles viennent du Kansas, aux États-Unis, dans de la craie formée au fond de cette mer.",
    "Son nom veut dire « l’aile sans dent ». À la place des dents, il avait un long bec pointu. On a retrouvé des restes de poissons dans le ventre de l’un d’eux et entre les mâchoires d’un autre : il mangeait surtout du poisson.",
    "Sur la tête, il portait une crête. Chez les mâles, elle était grande et pointait vers l’arrière. Chez les femelles, elle était petite et arrondie. Elle servait sans doute à se faire remarquer. Les mâles étaient aussi plus grands : environ 5,5 mètres d’envergure en moyenne, contre moins de 4 mètres pour les femelles.",
    "Attention : Pteranodon n’est pas un dinosaure ! C’est un ptérosaure, un reptile volant cousin des dinosaures. Ses ailes étaient faites de peau, tendue entre son corps et un doigt très long."
  ],
  superPouvoir: { titre: "Le planeur des mers", texte: "Des ailes longues et étroites, comme celles d’un albatros, pour planer longtemps au-dessus de l’eau." },
  saviezVous: [
    "On connaît environ 1 200 fossiles de Pteranodon : c’est le ptérosaure dont on a trouvé le plus de restes.",
    "Malgré ses grandes ailes, il était léger : un grand mâle pesait sans doute 20 à 35 kilos.",
    "Pour s’envoler, il prenait sans doute appui sur ses quatre membres et se lançait d’un bond."
  ]
},

// Elasmosaurus platyurus (plésiosaure, PAS un dinosaure).
//   https://en.wikipedia.org/wiki/Elasmosaurus
//   Leidy 1870, Proceedings of the Academy of Natural Sciences of Philadelphia 22:9-10 (l'erreur de Cope)
//   https://explorepahistory.com/odocument.php?docId=1-4-24F  (scan du document de l'Académie)
//   Davidson 2002, « Bonehead mistakes », Proc. Acad. Nat. Sci. Philadelphia 152:215 :
//     https://bioone.org/journals/proceedings-of-the-academy-of-natural-sciences-of-philadelphia/volume-152/issue-1/0097-3157(2002)152[0215:HPOVBM]2.0.CO;2/Bonehead-mistakes--The-background-in-scientific-literature-and-illustrations/10.1635/0097-3157(2002)152[0215:HPOVBM]2.0.CO;2.full
//   Naissance vivante chez Polycotylus : O'Keefe et Chiappe 2011, Science (cité par Wikipédia)
//   Masse : aucune estimation publiée pour Elasmosaurus ; voir les doutes en fin de fichier.
{
  slug: "elasmosaurus",
  nom: "Elasmosaurus",
  prononciation: "é-las-mo-so-russ",
  sens: "« le lézard aux plaques fines »",
  periode: "cretace",
  epoque: "Crétacé supérieur",
  ageDebut: 81, ageFin: 77,
  famille: "reptiles-marins",
  archetype: "plesiosaure",
  regime: "carnivore",
  longueur: 10, hauteur: 1.5, poids: 2000, vitesse: 10,
  lieux: ["Amérique du Nord"],
  decouverte: { annee: 1868, par: "Edward Drinker Cope", lieu: "Kansas, États-Unis" },
  vraiDino: false,
  couleurs: ["#3f7f86", "#a9d6d4", "#1f4447"],
  accroche: "Un cou de 7 mètres… que son découvreur a d’abord mis au bout de la queue ! (Pas un dinosaure.)",
  comparaison: "presque aussi long qu’un bus, dont le cou ferait les deux tiers",
  cri: "Glouglou-PLOUF !",
  paragraphes: [
    "Elasmosaurus était un plésiosaure : un reptile marin au corps large, qui nageait avec quatre grandes nageoires. Il vivait il y a environ 80 millions d’années dans la mer qui recouvrait le milieu de l’Amérique du Nord. Ce n’est pas un dinosaure, mais un reptile marin, cousin éloigné des dinosaures.",
    "Il mesurait environ 10 mètres de long, et son cou faisait à lui seul 7 mètres. Ce cou comptait 72 vertèbres. Les humains et les girafes, eux, n’en ont que 7 !",
    "En 1867, un médecin de l’armée américaine trouve ses os au Kansas. Ils arrivent chez le savant Edward Drinker Cope, qui nomme l’animal en 1868. Mais sur son dessin, Cope place la tête au bout de la queue ! En 1870, un autre savant, Joseph Leidy, signale l’erreur. Cope essaie alors de récupérer tous les exemplaires de son article.",
    "Son long cou n’était pas aussi souple qu’un cou de cygne : il ne pouvait pas le dresser bien haut au-dessus de l’eau. Il attrapait sans doute de petits poissons et d’autres petits animaux marins avec ses dents longues et fines. À quoi servait un cou aussi long ? Les paléontologues ne sont pas encore sûrs."
  ],
  superPouvoir: { titre: "Le cou record", texte: "72 vertèbres dans le cou : presque aucun animal connu n’en a autant." },
  saviezVous: [
    "Son nom d’espèce, platyurus, veut dire « à queue plate ». Cope l’a choisi en pensant décrire la queue… mais c’était le cou !",
    "Othniel Charles Marsh, le grand rival de Cope, s’est moqué de cette erreur pendant des années. Leur dispute est restée célèbre sous le nom de « guerre des os ».",
    "Les plésiosaures ne pondaient sans doute pas d’œufs : chez un cousin, Polycotylus, on a trouvé une mère fossilisée avec son petit dans le ventre."
  ]
},
];
