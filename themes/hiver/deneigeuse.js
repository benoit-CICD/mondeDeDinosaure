/* La déneigeuse du thème d'hiver.

   Le bouton « Appeler la déneigeuse », rangé au-dessus de la pelle en bas à
   droite (neige.js), fait venir une petite déneigeuse orange : elle entre par la
   gauche, traverse tout l'écran et sort à droite en avalant toute la neige sur
   son passage. Sa fraise tourne à l'avant, la goulotte rejette la neige en gerbe
   et le gyrophare clignote. Dans la cabine, un petit conducteur de 6 ou 7 ans
   (teint brun, cheveux courts un peu frisés, t-shirt bleu) tient le volant à
   deux mains : il sourit, et il tire un bout de langue tant il est concentré.

   Elle met de 10 à 20 secondes à traverser l'écran : plus il y a de neige, plus
   elle va lentement (reglages.deneigeuse dans theme.mjs). Pendant son passage,
   la neige ne s'entasse plus et la pelle attend.

   Le bouton marche aussi au clavier (Entrée, Espace) ; les lecteurs d'écran
   entendent l'arrivée de la déneigeuse et la fin du travail. Elle a besoin de la
   neige (window.Neige) : avec « réduire les animations », il ne neige pas, et il
   n'y a donc ni bouton ni déneigeuse. */
(function () {
  "use strict";

  var Theme = window.Theme, Neige = window.Neige;
  if (!Theme || !Neige || !Neige.outils) return;

  /* ---------- Réglages ---------- */
  var R = Theme.reglages.deneigeuse || {};
  var DUREE_MIN = R.dureeMin || 10, DUREE_MAX = R.dureeMax || 20; // secondes
  var LARGEUR = 260, HAUTEUR = 180; // le repère du dessin
  var ARRIERE = 20, AVANT = 258;    // de l'arrière de la caisse au bord de la lame (repère du dessin)
  var GOULOTTE = { x: 190, y: 47 }; // la sortie de la goulotte (repère du dessin)
  var ROUE_AR = { x: 66, y: 148, r: 30 }, ROUE_AV = { x: 160, y: 156, r: 22 };

  /* ---------- Le dessin ---------- */
  var ORANGE = "#f59f2a", BORD = "#a85f12", ACIER = "#56616b";
  var PEAU = "#9f6743", PEAU_OMBRE = "#86532f", PEAU_TRAIT = "#5e3520", CHEVEUX = "#2a1b14";
  var BLEU = "#2f7fd6", BLEU_OMBRE = "#2263b0";

  /* Une roue : pneu cranté, jante claire et boulons, pour voir qu'elle tourne. */
  function roue(c, rJante, boulons, crans) {
    var rCran = c.r - 2.5, tour = 2 * Math.PI * rCran, s = "", k, a;
    for (k = 0; k < boulons; k++) {
      a = (k / boulons) * 2 * Math.PI - Math.PI / 2;
      s += '<circle cx="' + (c.x + rJante * 0.68 * Math.cos(a)).toFixed(2) + '" cy="' + (c.y + rJante * 0.68 * Math.sin(a)).toFixed(2) + '" r="1.6" fill="' + ACIER + '"/>';
    }
    return '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + c.r + '" fill="#2d333b"/>' +
      '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + rCran + '" fill="none" stroke="#4a535e" stroke-width="5" stroke-dasharray="' +
      (tour / crans * 0.42).toFixed(2) + " " + (tour / crans * 0.58).toFixed(2) + '"/>' +
      '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + rJante + '" fill="#d5dce3" stroke="#8a96a3" stroke-width="2"/>' +
      '<circle cx="' + c.x + '" cy="' + c.y + '" r="' + (rJante * 0.4).toFixed(1) + '" fill="#8a96a3"/>' + s;
  }

  /* Les boucles des cheveux courts et frisés, tout autour du crâne. */
  function boucles() {
    var s = "", points = [[90.5, 41], [85.5, 36], [79, 33], [71.5, 33], [64.5, 35.5], [59.5, 40.5], [56.5, 47], [56, 54], [57.5, 60.5],
      [87, 43.5], [81.5, 41.8], [76, 42.8]];
    for (var k = 0; k < points.length; k++) s += '<circle cx="' + points[k][0] + '" cy="' + points[k][1] + '" r="' + (k < 9 ? 4.4 : 3.2) + '"/>';
    return s;
  }

  /* Le petit conducteur, vu de trois quarts : il regarde la route, vers la droite.
     Dessiné un peu plus haut, puis descendu de 6 unités dans la vitre. */
  var CONDUCTEUR =
    '<g clip-path="url(#deneigeuse-vitre)"><g transform="translate(0 6)">' +
    // Le dossier du siège, derrière lui.
    '<rect x="40" y="52" width="15" height="46" rx="5" fill="#46515c"/>' +
    // Le bras de derrière, qui tient le haut du volant.
    '<path d="M84 78 Q95 73 104.5 66.5" fill="none" stroke="' + PEAU_OMBRE + '" stroke-width="5.5" stroke-linecap="round"/>' +
    '<path d="M83 78.5 L89 76" stroke="' + BLEU_OMBRE + '" stroke-width="7.5" stroke-linecap="round"/>' +
    '<circle cx="105" cy="66.5" r="3.7" fill="' + PEAU_OMBRE + '"/>' +
    // Le t-shirt bleu.
    '<path d="M55 98 V84 Q55 71.5 67 71 H79 Q91 72 92.5 84 V98 Z" fill="' + BLEU + '"/>' +
    '<path d="M55 98 V84 Q55 73 62.5 71.5 L63.5 98 Z" fill="' + BLEU_OMBRE + '"/>' +
    // Le cou et le col.
    '<rect x="71.5" y="65" width="9" height="8.5" rx="3" fill="' + PEAU_OMBRE + '"/>' +
    '<path d="M70 71.5 Q76 76 82.5 71.8" fill="none" stroke="#1d58a0" stroke-width="2.2" stroke-linecap="round"/>' +
    // Le volant, et sa colonne qui descend vers le tableau de bord.
    '<path d="M105 71 L118 96" stroke="#3a3f45" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="105" cy="71" rx="3.6" ry="11" transform="rotate(-22 105 71)" fill="none" stroke="#2b2f33" stroke-width="3.2"/>' +
    // Le bras de devant : manche courte, avant-bras, main sur le volant.
    '<path d="M67 79 L80 84.5 L102.5 75.5" fill="none" stroke="' + PEAU + '" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M66 78.5 L76.5 83" stroke="' + BLEU + '" stroke-width="8.6" stroke-linecap="round"/>' +
    '<path d="M70 82.5 L77 85.2" stroke="' + BLEU_OMBRE + '" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>' +
    '<circle cx="103" cy="75" r="4.3" fill="' + PEAU + '"/>' +
    '<path d="M101.2 72.6 Q104.4 72.4 105.6 74.6" fill="none" stroke="' + PEAU_TRAIT + '" stroke-width=".9" stroke-linecap="round" opacity=".6"/>' +
    // La tête, qui bouge un peu avec les cahots.
    '<g class="conducteur__tete">' +
    '<circle cx="74" cy="54" r="19" fill="' + PEAU + '"/>' +
    '<ellipse cx="65" cy="56.5" rx="4" ry="5.4" fill="' + PEAU + '" stroke="' + PEAU_OMBRE + '" stroke-width="1.2"/>' +
    '<path d="M65.6 54 Q63.6 56.5 65.6 59" fill="none" stroke="' + PEAU_TRAIT + '" stroke-width="1" stroke-linecap="round" opacity=".7"/>' +
    // Les cheveux : courts, un peu frisés.
    '<g fill="' + CHEVEUX + '">' +
    '<path d="M92 45.5 C91.5 35.5 83 30.5 73 31 C62 31.5 54.5 40 55 52 C55.2 58 57 63 60.5 66.5 L63.2 62.4 C60.6 57.6 61.6 50.8 67 48.2 C73 45.6 81 44.4 88 45.4 Z"/>' +
    boucles() + "</g>" +
    '<path d="M68 38.5 q2.6 -2.4 5.2 0 M60.8 46.5 q1.4 -3 4.2 -2.4 M79.5 36.8 q2.4 -1.6 4.4 .6 M84.5 41.4 q1.8 -1.2 3.4 .6" fill="none" stroke="#4d3427" stroke-width="1.2" stroke-linecap="round"/>' +
    // Les sourcils, à peine penchés vers le nez : il se concentre, sans être fâché.
    '<path d="M74.4 48.9 Q77.8 47.4 81.2 49.4 M86.4 49.4 Q88.6 47.8 90.9 48.6" fill="none" stroke="' + CHEVEUX + '" stroke-width="1.6" stroke-linecap="round"/>' +
    // Les yeux, tournés vers la route.
    '<g class="conducteur__yeux">' +
    '<ellipse cx="78.4" cy="56" rx="3.3" ry="4.3" fill="#24160f"/>' +
    '<ellipse cx="88.8" cy="55.6" rx="2.6" ry="4" fill="#24160f"/>' +
    '<circle cx="79.7" cy="54.5" r="1.35" fill="#fff"/><circle cx="77.6" cy="57.9" r=".6" fill="#fff" opacity=".8"/>' +
    '<circle cx="89.7" cy="54.2" r="1.1" fill="#fff"/>' +
    "</g>" +
    // Les joues, le nez, le grand sourire… et le bout de langue de la concentration.
    '<ellipse cx="76" cy="61.8" rx="3.6" ry="2.3" fill="#d9705a" opacity=".38"/>' +
    '<ellipse cx="89.4" cy="60.6" rx="1.7" ry="1.7" fill="#d9705a" opacity=".38"/>' +
    '<path d="M86 57.6 Q88.4 60 85.8 61.2" fill="none" stroke="' + PEAU_TRAIT + '" stroke-width="1.3" stroke-linecap="round"/>' +
    '<path d="M80 62.8 Q85 69.6 90.2 62.4 Q85 65.2 80 62.8 Z" fill="#5a2418" stroke="#4a1f14" stroke-width="1" stroke-linejoin="round"/>' +
    '<path d="M88.6 64 Q92.6 63.4 92.8 66.2 Q92.3 68.5 89.8 67.4 Q88.2 66.4 88.6 64 Z" fill="#ec7d86" stroke="#c35a64" stroke-width=".7"/>' +
    '<path d="M90.5 64.7 L91 66.4" stroke="#c35a64" stroke-width=".6" stroke-linecap="round"/>' +
    "</g>" +
    "</g></g>";

  var DESSIN =
    '<svg viewBox="0 0 ' + LARGEUR + " " + HAUTEUR + '" aria-hidden="true" focusable="false">' +
    "<defs>" +
    '<clipPath id="deneigeuse-vitre"><rect x="36" y="32" width="78" height="66" rx="10"/></clipPath>' +
    '<linearGradient id="deneigeuse-verre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2f3ff"/><stop offset="1" stop-color="#a9d3f0"/></linearGradient>' +
    '<linearGradient id="deneigeuse-tole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb84d"/><stop offset="1" stop-color="#ec8c1b"/></linearGradient>' +
    "</defs>" +
    // L'ombre sur le sol.
    '<ellipse cx="138" cy="177" rx="122" ry="4" fill="rgba(20, 40, 60, .2)"/>' +
    // Tout ce qui est posé sur les ressorts tressaute un peu en roulant.
    '<g class="deneigeuse__caisse">' +
    // Le pot d'échappement et ses petits nuages.
    '<g class="deneigeuse__fumee" fill="#c7d0d8"><circle cx="135" cy="64" r="5"/><circle cx="135" cy="64" r="5"/><circle cx="135" cy="64" r="5"/></g>' +
    '<rect x="131" y="68" width="8" height="26" rx="2" fill="' + ACIER + '"/>' +
    '<rect x="129" y="66" width="12" height="5" rx="2" fill="#3e474f"/>' +
    // La goulotte, qui rejette la neige vers l'arrière.
    '<path d="M213 120 V86 Q213 64 194 50" fill="none" stroke="' + BORD + '" stroke-width="17"/>' +
    '<path d="M213 120 V86 Q213 64 194 50" fill="none" stroke="' + ORANGE + '" stroke-width="13"/>' +
    '<path d="M208.6 118 V87 Q208.6 70 197 59.6" fill="none" stroke="#ffd08a" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>' +
    '<ellipse cx="194" cy="50" rx="8.6" ry="3.2" transform="rotate(-53.6 194 50)" fill="#6e3d0c"/>' +
    // Le carter de la fraise, ouvert vers l'avant, et sa lame d'acier.
    '<path d="M188 114 H236 Q256 114 256 134 V176 H188 Z" fill="url(#deneigeuse-tole)" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M202 122 H233 Q248 122 248 137 V174 H202 Z" fill="#3a2b22"/>' +
    '<g transform="translate(225 149)"><g class="deneigeuse__fraise">' +
    '<circle r="21" fill="transparent"/>' +
    '<g fill="#c9d2da" stroke="#7d8893" stroke-width="1.2" stroke-linejoin="round">' +
    '<path d="M0 -4 Q11 -17 20 -5 Q11 -9 2 4 Z"/>' +
    '<path d="M0 -4 Q11 -17 20 -5 Q11 -9 2 4 Z" transform="rotate(120)"/>' +
    '<path d="M0 -4 Q11 -17 20 -5 Q11 -9 2 4 Z" transform="rotate(240)"/>' +
    "</g>" +
    '<circle r="5" fill="#8a96a3" stroke="#56616b" stroke-width="1.2"/>' +
    "</g></g>" +
    '<rect x="186" y="172" width="73" height="6" rx="2" fill="#9aa6b2" stroke="' + ACIER + '" stroke-width="1"/>' +
    '<rect x="180" y="126" width="12" height="10" rx="2" fill="' + ACIER + '"/>' +
    // La caisse et le capot, avec un flocon peint sur le côté.
    '<path d="M22 104 H118 V96 Q118 88 126 88 H178 Q190 88 190 100 V146 Q190 150 186 150 H26 Q22 150 22 146 Z" fill="url(#deneigeuse-tole)" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M30 150 A36 36 0 0 1 102 150 Z M134 150 A26 26 0 0 1 186 150 Z" fill="#6e3d0c"/>' +
    '<rect x="183" y="104" width="5" height="4" rx="1" fill="#6e3d0c"/><rect x="183" y="111" width="5" height="4" rx="1" fill="#6e3d0c"/><rect x="183" y="118" width="5" height="4" rx="1" fill="#6e3d0c"/>' +
    '<circle cx="184" cy="96" r="11" fill="#fff3b0" opacity=".45"/>' +
    '<circle cx="184" cy="96" r="5.5" fill="#fff8d6" stroke="' + BORD + '" stroke-width="1.5"/>' +
    '<circle cx="150" cy="110" r="10" fill="#fff" stroke="#c9dbec" stroke-width="1.5"/>' +
    '<path d="M150 103 V117 M143.9 106.5 L156.1 113.5 M143.9 113.5 L156.1 106.5 M147.6 104.6 L150 106.6 L152.4 104.6 M147.6 115.4 L150 113.4 L152.4 115.4" fill="none" stroke="#2f6fa8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    // La cabine, sa vitre, et le petit conducteur derrière.
    '<path d="M26 112 V40 Q26 24 42 24 H108 Q124 24 124 40 V112 Z" fill="url(#deneigeuse-tole)" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<rect x="36" y="32" width="78" height="66" rx="10" fill="url(#deneigeuse-verre)"/>' +
    CONDUCTEUR +
    '<path d="M36 56 L60 32 H68 L36 64 Z M36 72 L76 32 H79 L36 75 Z" fill="#fff" opacity=".28" clip-path="url(#deneigeuse-vitre)"/>' +
    '<rect x="36" y="32" width="78" height="66" rx="10" fill="none" stroke="' + BORD + '" stroke-width="2.5"/>' +
    '<rect x="38.5" y="34.5" width="73" height="61" rx="8" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>' +
    '<rect x="116" y="70" width="5" height="10" rx="2" fill="#6e3d0c"/>' +
    // Le toit, couvert de neige, et le gyrophare.
    '<path d="M20 30 Q20 17 34 17 H116 Q130 17 130 30 Z" fill="#e07f12" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M24 22 Q24 12 34 13 Q40 7 50 11 Q58 6 66 10 Q74 6 80 11 L82 18 Q52 21 24 22 Z" fill="#fbfdff" stroke="#b9cde0" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<circle class="deneigeuse__lueur" cx="102" cy="8" r="13" fill="#ffcf4d"/>' +
    '<rect x="94" y="13" width="16" height="5" rx="1.5" fill="#3e474f"/>' +
    '<path d="M95 13.5 Q95 2 102 2 Q109 2 109 13.5 Z" fill="#ffb300" stroke="#b77900" stroke-width="1"/>' +
    '<path d="M98.2 11 Q98.2 5.6 101.6 4.8" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>' +
    "</g>" +
    // Les roues, sous la caisse, qui tournent pour de vrai (rouler()).
    '<g class="deneigeuse__roue-ar">' + roue(ROUE_AR, 15, 5, 12) + "</g>" +
    '<g class="deneigeuse__roue-av">' + roue(ROUE_AV, 11, 4, 9) + "</g>" +
    "</svg>";

  /* L'icône du bouton : la même déneigeuse, en tout petit. */
  var ICONE =
    '<svg class="deneigeuse-icone" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
    '<path d="M25 16V11.5Q25 8.4 21.6 7.6" fill="none" stroke="' + BORD + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M25 16V11.5Q25 8.4 21.6 7.6" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M22.5 14H27.5Q30.5 14 30.5 17V25H22.5Z" fill="' + ORANGE + '" stroke="' + BORD + '" stroke-width="1"/>' +
    '<circle cx="26.6" cy="20.2" r="2.7" fill="#3a2b22"/><path d="M26.6 18.2V22.2M24.6 20.2H28.6" stroke="#c9d2da" stroke-width="1.1"/>' +
    '<path d="M2.5 23V8.2Q2.5 5.5 5.2 5.5H13.6Q16.3 5.5 16.3 8.2V15.5H21.4Q23.2 15.5 23.2 17.3V23Z" fill="' + ORANGE + '" stroke="' + BORD + '" stroke-width="1"/>' +
    '<rect x="4.6" y="7.6" width="9.6" height="7.4" rx="1.6" fill="#cfe9fb"/>' +
    '<circle cx="9.6" cy="11.8" r="2.6" fill="' + PEAU + '"/>' +
    '<path d="M7 11.6Q7 8.9 9.6 8.9Q12.2 8.9 12.2 11.2Q9.8 10.2 7 11.6Z" fill="' + CHEVEUX + '"/>' +
    '<rect x="9" y="14.4" width="4" height="1.2" rx=".6" fill="' + BLEU + '"/>' +
    '<path d="M7.6 5.5a1.9 1.9 0 0 1 3.8 0z" fill="#ffb300"/>' +
    '<circle cx="8" cy="24.6" r="4.6" fill="#2d333b"/><circle cx="8" cy="24.6" r="1.8" fill="#d5dce3"/>' +
    '<circle cx="18.6" cy="25.6" r="3.5" fill="#2d333b"/><circle cx="18.6" cy="25.6" r="1.4" fill="#d5dce3"/>' +
    "</svg>";

  /* ---------- Éléments ---------- */
  var engin = document.createElement("div");
  engin.className = "deneigeuse";
  engin.hidden = true;
  engin.setAttribute("aria-hidden", "true");
  engin.innerHTML = DESSIN;
  document.body.appendChild(engin); // après la neige : la déneigeuse passe devant elle

  var roueAr = engin.querySelector(".deneigeuse__roue-ar");
  var roueAv = engin.querySelector(".deneigeuse__roue-av");

  var bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "deneigeuse-bouton";
  bouton.innerHTML = ICONE + "<span>Appeler la déneigeuse</span>";
  var libelle = bouton.querySelector("span");
  Neige.outils.insertBefore(bouton, Neige.outils.firstChild); // au-dessus de la pelle

  /* ---------- État ---------- */
  var enRoute = false;
  var duree = 0;          // secondes pour traverser l'écran
  var x = 0;              // bord gauche de la déneigeuse (px)
  var largeur = 0;        // largeur de la déneigeuse à l'écran (px)
  var xFin = 0;           // là où elle a fini de sortir, à droite (px)
  var vitesse = 0;        // px/s
  var echelle = 1;        // px par unité du dessin
  var sol = 0;            // le bas de l'écran (px)
  var parcouru = 0;       // distance parcourue (px), pour faire tourner les roues
  var reserve = 0;        // neige avalée, pas encore rejetée par la goulotte (px²)
  var jet = null;         // la gerbe de la goulotte (Neige.projeter)
  var avant = 0, idImage = 0;

  /* La taille de la déneigeuse suit celle de l'écran (hiver.css) : on la mesure au
     départ, et de nouveau si l'écran change de taille en route (elle garde alors
     le même chemin parcouru, en proportion). */
  function mesurer(enChemin) {
    var largeurEcran = document.documentElement.clientWidth;
    var r = engin.getBoundingClientRect();
    var progression = enChemin ? (x + largeur) / (xFin + largeur) : 0;
    largeur = r.width;
    echelle = r.height / HAUTEUR;
    sol = r.bottom;
    xFin = largeurEcran;
    vitesse = (largeurEcran + largeur) / duree;
    x = -largeur + progression * (largeurEcran + largeur);
    /* La neige part vers le haut et l'arrière, puis s'efface au loin. */
    jet = {
      max: 6, plafond: 260, etale: 6 * echelle,
      vx: [vitesse - 190 * echelle, vitesse - 70 * echelle],
      vy: [-430 * echelle, -290 * echelle],
      pesanteur: 520 * echelle,
      vie: [0.9, 1.35],
    };
  }

  function placer() {
    engin.style.transform = "translate3d(" + x.toFixed(1) + "px, 0, 0)";
    var tour = parcouru / echelle * 180 / Math.PI; // angle (degrés) pour un rayon de 1 unité
    roueAr.setAttribute("transform", "rotate(" + (tour / ROUE_AR.r).toFixed(1) + " " + ROUE_AR.x + " " + ROUE_AR.y + ")");
    roueAv.setAttribute("transform", "rotate(" + (tour / ROUE_AV.r).toFixed(1) + " " + ROUE_AV.x + " " + ROUE_AV.y + ")");
  }

  function partir() {
    if (enRoute || !Theme.actif()) return;
    enRoute = true;
    duree = DUREE_MIN + (DUREE_MAX - DUREE_MIN) * Neige.niveau();
    Neige.occuper(true);
    engin.hidden = false;
    mesurer(false); // la déneigeuse attend juste derrière le bord gauche de l'écran
    parcouru = 0;
    reserve = 0;
    placer();
    bouton.setAttribute("aria-disabled", "true");
    libelle.textContent = "La déneigeuse passe…";
    Theme.annoncer("La déneigeuse arrive, avec un petit conducteur au volant : elle va déneiger tout l’écran.");
    avant = 0;
    idImage = requestAnimationFrame(rouler);
  }

  function rouler(t) {
    idImage = requestAnimationFrame(rouler);
    var dt = avant ? Math.min(0.1, (t - avant) / 1000) : 0;
    avant = t;
    x += vitesse * dt;
    parcouru += vitesse * dt;

    /* Toute la neige sous la déneigeuse disparaît, jusqu'au bord de la lame… */
    reserve += Neige.deblayer(x + ARRIERE * echelle, x + AVANT * echelle);
    /* … et ressort par la goulotte, en gerbe : plus il y en a, plus elle est fournie. */
    var nb = Math.min(jet.max, Math.floor(reserve / 150));
    if (nb > 0) {
      reserve = Math.min(reserve - nb * 150, 1500);
      Neige.projeter(x + GOULOTTE.x * echelle, sol - (HAUTEUR - GOULOTTE.y) * echelle, nb * 150, jet);
    }

    placer();
    if (x >= xFin) {
      finir();
      Theme.annoncer("La déneigeuse est passée : tout l’écran est déneigé !");
    }
  }

  function finir() {
    cancelAnimationFrame(idImage);
    enRoute = false;
    engin.hidden = true;
    engin.style.transform = "";
    Neige.occuper(false);
    bouton.removeAttribute("aria-disabled");
    libelle.textContent = "Appeler la déneigeuse";
  }

  bouton.addEventListener("click", partir);
  window.addEventListener("resize", function () { if (enRoute) mesurer(true); });

  /* Thème éteint : la déneigeuse rentre au garage. */
  Theme.surBascule(function (allume) { if (!allume && enRoute) finir(); });
})();
