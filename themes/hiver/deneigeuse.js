/* Le chasse-neige du thème d'hiver (le fichier garde son premier nom).

   Le bouton « Appeler le chasse-neige », rangé au-dessus de la pelle en bas à
   droite (neige.js), fait venir un petit camion chasse-neige orange : il entre
   par la gauche, traverse tout l'écran et sort à droite. Sa lame, à l'avant,
   pousse la neige : un tas grossit devant elle et la neige gicle par-dessus.
   Derrière la cabine, la saleuse bleue ; sur le toit, deux gyrophares. Dans la
   cabine, un petit conducteur de 6 ou 7 ans dessiné façon dessin animé (teint
   brun, cheveux courts un peu frisés, t-shirt bleu, grands yeux blancs) tient
   le volant à deux mains : il a un grand sourire content, et ses paupières à
   moitié baissées montrent qu'il est concentré.

   Il met de 10 à 20 secondes à traverser l'écran : plus il y a de neige, plus
   il va lentement (reglages.deneigeuse dans theme.mjs). Pendant son passage, la
   neige ne s'entasse plus et la pelle attend.

   Le bouton marche aussi au clavier (Entrée, Espace) ; les lecteurs d'écran
   entendent l'arrivée du chasse-neige et la fin du travail. Il a besoin de la
   neige (window.Neige) : avec « réduire les animations », il ne neige pas, et il
   n'y a donc ni bouton ni chasse-neige. */
(function () {
  "use strict";

  var Theme = window.Theme, Neige = window.Neige;
  if (!Theme || !Neige || !Neige.outils) return;

  /* ---------- Réglages ---------- */
  var R = Theme.reglages.deneigeuse || {};
  var DUREE_MIN = R.dureeMin || 10, DUREE_MAX = R.dureeMax || 20; // secondes
  var LARGEUR = 330, HAUTEUR = 190; // le repère du dessin
  var SOL = 186;                    // le bas des roues (repère du dessin)
  var ARRIERE = 10, AVANT = 326;    // de l'arrière du camion au pied de la lame
  var LAME = { x: 318, haut: 74 };  // le bord avant de la lame, et sa hauteur
  var TAS = { x: 320, y: 186 };     // le pied du tas de neige poussé par la lame
  var ROUE_AR = { x: 70, y: 162, r: 24 }, ROUE_AV = { x: 214, y: 162, r: 24 };

  /* ---------- Le dessin ---------- */
  var ORANGE = "#f59f2a", BORD = "#a85f12", ACIER = "#56616b", SOMBRE = "#3e474f";
  var CUVE = "#2a62c9", CUVE_BORD = "#1b438f", CUVE_CLAIR = "#6a9ff0", COUVERCLE = "#2354b0";
  var PEAU = "#9f6743", PEAU_OMBRE = "#86532f", PEAU_TRAIT = "#5e3520", CHEVEUX = "#2a1b14";
  var BLEU = "#2f7fd6", BLEU_OMBRE = "#2263b0";
  var NEIGE = 'fill="#fbfdff" stroke="#b9cde0" stroke-width="1.5" stroke-linejoin="round"';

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

  /* Un gyrophare sur le toit : sa lueur clignote (hiver.css). */
  function gyrophare(cx, classe) {
    return '<circle class="deneigeuse__lueur ' + classe + '" cx="' + cx + '" cy="31" r="12" fill="#ffcf4d"/>' +
      '<rect x="' + (cx - 7) + '" y="37" width="14" height="5" rx="1.5" fill="' + SOMBRE + '"/>' +
      '<path d="M' + (cx - 6) + " 37.5 Q" + (cx - 6) + " 26 " + cx + " 26 Q" + (cx + 6) + " 26 " + (cx + 6) + ' 37.5 Z" fill="#ffb300" stroke="#b77900" stroke-width="1"/>' +
      '<path d="M' + (cx - 3) + " 35 Q" + (cx - 3) + " 29.4 " + (cx + 0.2) + ' 28.6" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>';
  }

  /* Un fanion au bout de la lame, pour qu'on la voie de loin. Le camion avance
     vers la droite : le vent rabat le fanion vers l'arrière. */
  function fanion(x, y) {
    var h = y - 26;
    return '<path d="M' + x + " " + y + " V" + h + '" stroke="' + SOMBRE + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<g class="deneigeuse__fanion">' +
      '<path d="M' + x + " " + h + " H" + (x - 14) + " Q" + (x - 15.5) + " " + (h + 5) + " " + (x - 14) + " " + (h + 10) + " H" + x + ' Z" fill="#fff" stroke="#c9d2da" stroke-width=".8"/>' +
      '<rect x="' + (x - 14.6) + '" y="' + (h + 3.4) + '" width="14.6" height="3.2" fill="#f26b1d"/>' +
      "</g>";
  }

  /* Les boucles des cheveux courts et frisés, tout autour du crâne, et une petite
     frange de boucles sur le front (repère de la tête : centre du visage en 0 0). */
  function boucles() {
    var tour = [[13, -11.5, 3], [9.5, -15.6, 3.8], [4, -18.6, 4.2], [-2.2, -19.4, 4.2], [-8.2, -17.6, 4.2],
      [-12.8, -13, 4], [-15.6, -7.2, 3.8], [-16.4, -1.2, 3.4], [-15.2, 4, 3],
      [10.8, -13.6, 2.6], [6.2, -15, 2.9], [1.2, -15.4, 2.9], [-3.6, -14.4, 2.7]];
    var s = "";
    for (var k = 0; k < tour.length; k++) s += '<circle cx="' + tour[k][0] + '" cy="' + tour[k][1] + '" r="' + tour[k][2] + '"/>';
    return s;
  }

  /* La tête, façon dessin animé : un grand visage rond au menton bien marqué, de
     trois quarts, tourné vers la route (à droite), avec un trait sombre tout
     autour. Les deux grands yeux blancs se touchent ; les petites pupilles
     regardent devant, et les paupières à moitié baissées disent qu'il se
     concentre. En dessous, un grand sourire content, dents et langue visibles. */
  var TRAIT = "#3b2316";
  var TETE =
    // Le visage.
    '<path d="M-15 -2 C-15 -13 -6 -18 3 -18 C12 -18 17 -11 17 -2 C17 6 15 12 10 15.5 C6 18 0 18.5 -5 16.5 C-11 14 -15 8 -15 -2 Z" fill="' + PEAU + '" stroke="' + TRAIT + '" stroke-width="1.3" stroke-linejoin="round"/>' +
    // Les cheveux.
    '<g fill="' + CHEVEUX + '">' +
    '<path d="M14 -11 C12 -17 5 -21 -2 -21 C-10 -21 -17 -14 -17.4 -5 C-17.6 0 -16.6 4 -14.6 6.4 L-11.4 3 C-12.4 -1 -11 -6 -8 -8.4 C-3 -11.6 5 -12.4 14 -11 Z"/>' +
    boucles() + "</g>" +
    '<path d="M-7.4 -18.4 q2.4 -2 4.6 .2 M1.6 -19.4 q2.2 -1.4 4 .4 M-13.6 -11.6 q.8 -2.6 3.4 -2.6 M-15.4 -3 q.2 -2.4 2.4 -3 M4.4 -16 q1.6 -1.2 3.2 0" fill="none" stroke="#5a3d2e" stroke-width="1.2" stroke-linecap="round"/>' +
    // L'oreille.
    '<path d="M-12.4 -1.8 C-17.6 -2.8 -18.4 6.6 -12.8 6.6" fill="' + PEAU + '" stroke="' + TRAIT + '" stroke-width="1.2" stroke-linecap="round"/>' +
    '<path d="M-13.6 .8 Q-15.6 2.4 -13.6 4.2" fill="none" stroke="' + TRAIT + '" stroke-width=".9" stroke-linecap="round" opacity=".7"/>' +
    // Les sourcils, fins et arrondis.
    '<path d="M1.4 -10.4 Q5 -12.2 8.6 -10.6 M11 -10.9 Q13.8 -12.3 16.4 -10.7" fill="none" stroke="' + TRAIT + '" stroke-width="1.3" stroke-linecap="round"/>' +
    // Les yeux : le blanc, la pupille, la paupière un peu baissée.
    '<g class="conducteur__yeux">' +
    '<ellipse cx="13" cy="-2.4" rx="4" ry="5.6" fill="#fff" stroke="' + TRAIT + '" stroke-width="1.1"/>' +
    '<circle cx="15" cy="-1.2" r="1.3" fill="#1d120c"/><circle cx="14.6" cy="-1.7" r=".4" fill="#fff"/>' +
    '<path d="M9.54 -5.2 A4 5.6 0 0 1 16.46 -5.2 Q13 -4.4 9.54 -5.2 Z" fill="' + PEAU + '" stroke="' + TRAIT + '" stroke-width="1.1" stroke-linejoin="round"/>' +
    '<ellipse cx="5" cy="-2" rx="4.8" ry="6" fill="#fff" stroke="' + TRAIT + '" stroke-width="1.1"/>' +
    '<circle cx="7.4" cy="-.8" r="1.5" fill="#1d120c"/><circle cx="6.9" cy="-1.4" r=".45" fill="#fff"/>' +
    '<path d="M.84 -5 A4.8 6 0 0 1 9.16 -5 Q5 -4.1 .84 -5 Z" fill="' + PEAU + '" stroke="' + TRAIT + '" stroke-width="1.1" stroke-linejoin="round"/>' +
    "</g>" +
    // La joue, à peine rosée.
    '<ellipse cx="-2.2" cy="7.4" rx="3" ry="2" fill="#e0745c" opacity=".35"/>' +
    // Le nez, une petite bosse au bord du visage.
    '<path d="M15.4 2.6 Q19.4 3.4 18.8 5.8 Q18 7.4 15.2 6.8" fill="' + PEAU + '" stroke="' + TRAIT + '" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>' +
    // Le grand sourire, ses dents, sa langue, et les petits plis aux coins.
    '<path d="M1.6 9.2 Q8.4 12 14.6 8.6 Q13.4 15 8.4 15.2 Q3.2 14.8 1.6 9.2 Z" fill="#6a2a1c" stroke="' + TRAIT + '" stroke-width="1.1" stroke-linejoin="round"/>' +
    '<path d="M2.8 10 Q8.4 12.5 13.6 9.6 L13.2 11.2 Q8.4 13.6 3.3 11.5 Z" fill="#fff"/>' +
    '<path d="M5 13.7 Q8.6 12.3 12 13.3 Q10.8 15 8.4 15.1 Q6.2 15 5 13.7 Z" fill="#e0707a"/>' +
    '<path d="M1.6 9.2 Q8.4 12 14.6 8.6" fill="none" stroke="' + TRAIT + '" stroke-width="1.1" stroke-linecap="round"/>' +
    '<path d="M.7 7.8 Q.1 9.3 1.2 10.4 M15.2 7.5 Q16.2 8.6 15.4 9.8" fill="none" stroke="' + TRAIT + '" stroke-width="1" stroke-linecap="round"/>';

  /* Le petit conducteur derrière la vitre de la portière, les deux mains sur le
     volant. */
  var CONDUCTEUR =
    '<g clip-path="url(#deneigeuse-vitre)">' +
    // Le dossier du siège.
    '<rect x="167" y="76" width="10" height="30" rx="4" fill="#46515c"/>' +
    // Le bras de derrière, qui tient le haut du volant.
    '<path d="M201 92 Q209 86 217 81.5" fill="none" stroke="' + PEAU_OMBRE + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M199.5 92 L204.5 89.5" stroke="' + BLEU_OMBRE + '" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="218" cy="81" r="3.4" fill="' + PEAU_OMBRE + '"/>' +
    // Le t-shirt bleu.
    '<path d="M177 106 V95 Q177 87 185 86.5 H198 Q206 87.5 207 95 V106 Z" fill="' + BLEU + '"/>' +
    '<path d="M177 106 V95 Q177 88 182.5 86.9 L184 106 Z" fill="' + BLEU_OMBRE + '"/>' +
    // Le cou et le col.
    '<rect x="187" y="83" width="8" height="6" rx="3" fill="' + PEAU_OMBRE + '"/>' +
    '<path d="M185.6 87.2 Q191 91 196.8 87.4" fill="none" stroke="#1d58a0" stroke-width="2" stroke-linecap="round"/>' +
    // Le volant, et sa colonne qui descend vers le tableau de bord.
    '<path d="M222 89 L233 108" stroke="#3a3f45" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="222" cy="89" rx="3.4" ry="10.5" transform="rotate(-24 222 89)" fill="none" stroke="#2b2f33" stroke-width="3"/>' +
    // Le bras de devant : manche courte, avant-bras, main sur le volant.
    '<path d="M183 92 L192 97.5 L218.5 94" fill="none" stroke="' + PEAU + '" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M181.5 91.5 L188.5 95.2" stroke="' + BLEU + '" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="220" cy="93.6" r="4" fill="' + PEAU + '"/>' +
    '<path d="M218.3 91.3 Q221.3 91 222.6 93.2" fill="none" stroke="' + PEAU_TRAIT + '" stroke-width=".9" stroke-linecap="round" opacity=".6"/>' +
    // La tête, qui bouge un peu avec les cahots.
    '<g transform="translate(191 72) scale(.94)"><g class="conducteur__tete">' + TETE + "</g></g>" +
    "</g>";

  /* Les nervures de la cuve de la saleuse. */
  function nervures() {
    var s = "";
    [46, 70, 94, 118].forEach(function (x) {
      s += '<path d="M' + x + ' 80 V114" stroke="' + CUVE_BORD + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M' + (x + 2.4) + ' 80 V114" stroke="' + CUVE_CLAIR + '" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
    });
    return s;
  }

  var DESSIN =
    '<svg viewBox="0 0 ' + LARGEUR + " " + HAUTEUR + '" aria-hidden="true" focusable="false">' +
    "<defs>" +
    '<clipPath id="deneigeuse-vitre"><rect x="166" y="50" width="62" height="52" rx="9"/></clipPath>' +
    '<linearGradient id="deneigeuse-verre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2f3ff"/><stop offset="1" stop-color="#a9d3f0"/></linearGradient>' +
    '<linearGradient id="deneigeuse-tole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb84d"/><stop offset="1" stop-color="#ec8c1b"/></linearGradient>' +
    '<linearGradient id="deneigeuse-lame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc56b"/><stop offset=".25" stop-color="#f9a83a"/><stop offset=".7" stop-color="#e5820e"/><stop offset="1" stop-color="#f29a28"/></linearGradient>' +
    '<pattern id="deneigeuse-rayures" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="#d8322c"/><rect x="3" width="3" height="6" fill="#fff"/></pattern>' +
    "</defs>" +
    // L'ombre sur le sol.
    '<ellipse cx="172" cy="' + SOL + '" rx="158" ry="4" fill="rgba(20, 40, 60, .2)"/>' +
    // Tout ce qui est posé sur les ressorts tressaute un peu en roulant.
    '<g class="deneigeuse__caisse">' +
    // Le pot d'échappement, derrière la cabine, et ses petits nuages.
    '<g class="deneigeuse__fumee" fill="#c7d0d8"><circle cx="152.5" cy="54" r="5"/><circle cx="152.5" cy="54" r="5"/><circle cx="152.5" cy="54" r="5"/></g>' +
    '<rect x="150" y="60" width="5" height="80" rx="2" fill="' + ACIER + '"/>' +
    '<rect x="148.5" y="57" width="8" height="5" rx="2" fill="' + SOMBRE + '"/>' +
    // Le châssis, et l'épandeur de sel sous l'arrière.
    '<rect x="18" y="138" width="236" height="11" rx="3" fill="' + SOMBRE + '"/>' +
    '<path d="M20 140 H32 L30 149 H22 Z" fill="#4a535e"/>' +
    '<ellipse cx="26" cy="150" rx="9" ry="2.2" fill="' + ACIER + '"/>' +
    // L'échelle, à l'arrière.
    '<path d="M8 72 V138 M14 72 V138 M8 80 H14 M8 90 H14 M8 100 H14 M8 110 H14 M8 120 H14 M8 130 H14" fill="none" stroke="#8a96a3" stroke-width="1.8" stroke-linecap="round"/>' +
    // Le plateau orange, avec ses bandes rouges et blanches à l'arrière.
    '<rect x="16" y="118" width="140" height="22" rx="3" fill="url(#deneigeuse-tole)" stroke="' + BORD + '" stroke-width="2"/>' +
    '<rect x="19" y="122" width="12" height="14" rx="1.5" fill="url(#deneigeuse-rayures)" stroke="#9a2b25" stroke-width="1"/>' +
    // La saleuse : une grande cuve bleue, son couvercle, et de la neige dessus.
    '<path d="M22 118 V77 Q22 73 26 73 H142 Q146 73 146 77 V118 Z" fill="' + CUVE + '" stroke="' + CUVE_BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    nervures() +
    '<circle cx="134" cy="100" r="4.2" fill="#c9d2da" stroke="#7d8893" stroke-width="1.2"/>' +
    '<path d="M134 96.4 V103.6" stroke="#7d8893" stroke-width="1.4" stroke-linecap="round"/>' +
    '<rect x="16" y="63" width="136" height="12" rx="4" fill="' + COUVERCLE + '" stroke="' + CUVE_BORD + '" stroke-width="2"/>' +
    '<path d="M21 66.5 H147" stroke="' + CUVE_CLAIR + '" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>' +
    '<path d="M19 65 Q18 56 28 57 Q34 49 44 54 Q53 47 63 53 Q73 48 80 54 Q87 53 89 59 L91 65 Z M106 65 Q107 58 115 59 Q121 54 129 58 Q136 57 137 65 Z" ' + NEIGE + "/>" +
    // La cabine, posée au-dessus de la roue avant.
    '<path d="M156 142 V56 Q156 42 170 42 H234 Q244 42 246 52 L252 100 V142 Z" fill="url(#deneigeuse-tole)" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M161 132 V54 Q161 47 168 47 H226 Q233 47 233 54 V132 Z" fill="none" stroke="' + BORD + '" stroke-width="1.2" opacity=".45"/>' +
    // La vitre de la portière, et le petit conducteur derrière.
    '<rect x="166" y="50" width="62" height="52" rx="9" fill="url(#deneigeuse-verre)"/>' +
    CONDUCTEUR +
    '<path d="M166 66 L182 50 H189 L166 73 Z M214 102 L228 88 V94 L220 102 Z" fill="#fff" opacity=".25" clip-path="url(#deneigeuse-vitre)"/>' +
    '<rect x="166" y="50" width="62" height="52" rx="9" fill="none" stroke="' + BORD + '" stroke-width="2.5"/>' +
    '<rect x="168.5" y="52.5" width="57" height="47" rx="7" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>' +
    // Le bout du pare-brise, la poignée, et un flocon peint sur la portière.
    '<path d="M236.5 51 H243 Q244.6 51 244.9 52.6 L250 97 Q250.2 99 248.2 99 H239.4 Z" fill="url(#deneigeuse-verre)" stroke="' + BORD + '" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<rect x="213" y="108" width="11" height="3.4" rx="1.7" fill="#6e3d0c"/>' +
    '<circle cx="184" cy="119" r="9" fill="#fff" stroke="#c9dbec" stroke-width="1.5"/>' +
    '<path d="M184 112.5 V125.5 M178.4 115.8 L189.6 122.2 M178.4 122.2 L189.6 115.8 M181.8 114 L184 115.9 L186.2 114 M181.8 124 L184 122.1 L186.2 124" fill="none" stroke="#2f6fa8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    // Le passage de roue, le marchepied, le pare-chocs et le phare.
    '<path d="M195.9 142 A27 27 0 0 1 232.1 142 Z" fill="#6e3d0c"/>' +
    '<rect x="163" y="141" width="22" height="12" rx="2" fill="#4a535e"/>' +
    '<path d="M166 147 H182" stroke="#2d333b" stroke-width="1.5" stroke-linecap="round"/>' +
    '<rect x="234" y="125" width="22" height="19" rx="3" fill="#4a535e" stroke="#2d333b" stroke-width="1.2"/>' +
    '<path d="M238 131 H252 M238 136 H252" stroke="#2d333b" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="246.5" cy="114" r="9" fill="#fff3b0" opacity=".45"/>' +
    '<rect x="242.5" y="110" width="8" height="8" rx="2" fill="#fff8d6" stroke="' + BORD + '" stroke-width="1.2"/>' +
    // Le rétroviseur.
    '<path d="M247 62 L257 60" stroke="' + SOMBRE + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="256" y="53" width="6" height="22" rx="2" fill="#2d333b"/>' +
    '<rect x="257.5" y="55.5" width="1.8" height="17" rx=".9" fill="#8a96a3" opacity=".7"/>' +
    // Le toit : un peu de neige entre les deux gyrophares.
    '<path d="M185 43 Q184 35 193 36 Q198 30 206 34 Q212 30 217 35 Q220 36 219 43 Z" ' + NEIGE + "/>" +
    gyrophare(176, "") + gyrophare(228, "deneigeuse__lueur--2") +
    // La lame : son bras et son vérin, la lame bombée, le couteau d'acier en bas,
    // et un fanion à chaque bout.
    '<rect x="252" y="131" width="14" height="9" rx="2" fill="' + ACIER + '"/>' +
    '<path d="M249 121 L265 129" stroke="#8a96a3" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M249 121 L256 124.5" stroke="' + ACIER + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M324 104 C316 126 314 160 326 186 L331 186 C319 160 321 127 329 106 Z" fill="#c96f0a" stroke="' + BORD + '" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="M262 120 Q292 108 324 104 C316 126 314 160 326 186 Q294 184 264 182 C258 160 258 138 262 120 Z" fill="url(#deneigeuse-lame)" stroke="' + BORD + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M264.5 123 Q292 112 320.5 108" fill="none" stroke="#ffe0a6" stroke-width="2" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M261 148 Q290 140 316.5 140" fill="none" stroke="#c96f0a" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>' +
    '<path d="M263.4 176.5 Q294 178.5 323.6 180.8 L326 187 Q294 185 264 183 Z" fill="' + SOMBRE + '"/>' +
    fanion(268, 117.7) + fanion(319, 105) +
    "</g>" +
    // Les roues, qui tournent pour de vrai (rouler()), et le garde-boue arrière.
    '<g class="deneigeuse__roue-ar">' + roue(ROUE_AR, 12, 6, 12) + "</g>" +
    '<g class="deneigeuse__roue-av">' + roue(ROUE_AV, 12, 6, 12) + "</g>" +
    '<g class="deneigeuse__caisse"><path d="M44.7 150 A28 28 0 0 1 95.3 150" fill="none" stroke="' + SOMBRE + '" stroke-width="5" stroke-linecap="round"/></g>' +
    // Le tas de neige que la lame pousse devant elle : sa taille suit la neige.
    '<g class="deneigeuse__tas">' +
    '<path d="M314 186 Q315 171 324 167 Q328 156 339 158.5 Q349 155 354 166 Q363 170.5 364 186 Z" ' + NEIGE + "/>" +
    '<path d="M330 162 q4 -2.6 8 -.6 M345 161 q3 -1 5 1.4" fill="none" stroke="#d6e4f1" stroke-width="1.4" stroke-linecap="round"/>' +
    "</g>" +
    "</svg>";

  /* L'icône du bouton : le même chasse-neige, en tout petit. */
  var ICONE =
    '<svg class="deneigeuse-icone" viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
    '<rect x="1.5" y="18" width="14.5" height="5" rx="1" fill="' + ORANGE + '" stroke="' + BORD + '" stroke-width=".9"/>' +
    '<rect x="2.5" y="10.5" width="12.5" height="7.5" rx="1" fill="' + CUVE + '" stroke="' + CUVE_BORD + '" stroke-width=".9"/>' +
    '<rect x="1.8" y="9" width="13.8" height="2.6" rx=".8" fill="' + COUVERCLE + '"/>' +
    '<path d="M15.5 23.5V9Q15.5 6.5 18 6.5H23Q25 6.5 25.4 8.5L26.4 16V23.5Z" fill="' + ORANGE + '" stroke="' + BORD + '" stroke-width="1"/>' +
    '<rect x="17" y="8.4" width="6.6" height="6" rx="1.2" fill="#cfe9fb"/>' +
    '<circle cx="20.2" cy="12" r="2.3" fill="' + PEAU + '"/>' +
    '<path d="M17.8 11.8Q17.6 9.2 20.2 9.2Q22.6 9.2 22.5 11Q20.4 10.2 17.8 11.8Z" fill="' + CHEVEUX + '"/>' +
    '<path d="M18.6 6.5a1.7 1.7 0 0 1 3.4 0z" fill="#ffb300"/>' +
    '<rect x="25.5" y="19.5" width="2.5" height="2" fill="' + ACIER + '"/>' +
    '<path d="M26.6 13.4Q29 12.6 31.4 14.2L31 27.6Q29 27 26.8 27.6Z" fill="' + ORANGE + '" stroke="' + BORD + '" stroke-width=".9" stroke-linejoin="round"/>' +
    '<circle cx="7" cy="25" r="3.9" fill="#2d333b"/><circle cx="7" cy="25" r="1.6" fill="#d5dce3"/>' +
    '<circle cx="21" cy="25" r="3.9" fill="#2d333b"/><circle cx="21" cy="25" r="1.6" fill="#d5dce3"/>' +
    "</svg>";

  /* ---------- Éléments ---------- */
  var engin = document.createElement("div");
  engin.className = "deneigeuse";
  engin.hidden = true;
  engin.setAttribute("aria-hidden", "true");
  engin.innerHTML = DESSIN;
  document.body.appendChild(engin); // après la neige : le chasse-neige passe devant elle

  var roueAr = engin.querySelector(".deneigeuse__roue-ar");
  var roueAv = engin.querySelector(".deneigeuse__roue-av");
  var tas = engin.querySelector(".deneigeuse__tas");

  var bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "deneigeuse-bouton";
  bouton.innerHTML = ICONE + "<span>Appeler le chasse-neige</span>";
  var libelle = bouton.querySelector("span");
  Neige.outils.insertBefore(bouton, Neige.outils.firstChild); // au-dessus de la pelle

  /* ---------- État ---------- */
  var enRoute = false;
  var duree = 0;          // secondes pour traverser l'écran
  var x = 0;              // bord gauche du chasse-neige (px)
  var largeur = 0;        // largeur du chasse-neige à l'écran (px)
  var xFin = 0;           // là où il a fini de sortir, à droite (px)
  var vitesse = 0;        // px/s
  var echelle = 1;        // px par unité du dessin
  var sol = 0;            // le bas de l'écran (px)
  var parcouru = 0;       // distance parcourue (px), pour faire tourner les roues
  var reserve = 0;        // neige poussée, pas encore projetée par-dessus la lame (px²)
  var tasTaille = 0;      // taille du tas devant la lame, de 0 à 1
  var jet = null;         // la neige qui gicle par-dessus la lame (Neige.projeter)
  var avant = 0, idImage = 0;

  /* La taille du chasse-neige suit celle de l'écran (hiver.css) : on la mesure au
     départ, et de nouveau si l'écran change de taille en route (il garde alors le
     même chemin parcouru, en proportion). */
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
    /* La neige gicle vers le haut et vers l'avant, puis retombe devant la lame. */
    jet = {
      max: 5, plafond: 240, etale: 10 * echelle,
      vx: [vitesse + 30 * echelle, vitesse + 130 * echelle],
      vy: [-250 * echelle, -120 * echelle],
      pesanteur: 560 * echelle,
      vie: [0.6, 1],
    };
  }

  function placer() {
    engin.style.transform = "translate3d(" + x.toFixed(1) + "px, 0, 0)";
    var tour = parcouru / echelle * 180 / Math.PI; // angle (degrés) pour un rayon de 1 unité
    roueAr.setAttribute("transform", "rotate(" + (tour / ROUE_AR.r).toFixed(1) + " " + ROUE_AR.x + " " + ROUE_AR.y + ")");
    roueAv.setAttribute("transform", "rotate(" + (tour / ROUE_AV.r).toFixed(1) + " " + ROUE_AV.x + " " + ROUE_AV.y + ")");
    tas.setAttribute("transform", "translate(" + TAS.x + " " + TAS.y + ") scale(" + tasTaille.toFixed(3) + ") translate(" + -TAS.x + " " + -TAS.y + ")");
  }

  function partir() {
    if (enRoute || !Theme.actif()) return;
    enRoute = true;
    duree = DUREE_MIN + (DUREE_MAX - DUREE_MIN) * Neige.niveau();
    Neige.occuper(true);
    engin.hidden = false;
    mesurer(false); // le chasse-neige attend juste derrière le bord gauche de l'écran
    parcouru = 0;
    reserve = 0;
    tasTaille = 0;
    placer();
    bouton.setAttribute("aria-disabled", "true");
    libelle.textContent = "Le chasse-neige passe…";
    Theme.annoncer("Le chasse-neige arrive, avec un petit conducteur au volant : il va déneiger tout l’écran.");
    avant = 0;
    idImage = requestAnimationFrame(rouler);
  }

  function rouler(t) {
    idImage = requestAnimationFrame(rouler);
    var dt = avant ? Math.min(0.1, (t - avant) / 1000) : 0;
    avant = t;
    x += vitesse * dt;
    parcouru += vitesse * dt;

    /* Toute la neige sous le camion disparaît, jusqu'au pied de la lame… */
    var poussee = Neige.deblayer(x + ARRIERE * echelle, x + AVANT * echelle);
    reserve += poussee;
    /* … le tas devant la lame suit la hauteur de la neige qu'elle rencontre… */
    var devant = 0; // hauteur de la neige devant la lame (unités du dessin)
    if (dt > 0) {
      devant = poussee / (vitesse * dt) / echelle;
      tasTaille += (Math.min(1, devant / 60) - tasTaille) * Math.min(1, dt * 3);
    }
    /* … et la neige gicle par-dessus, d'autant plus haut que le tas est gros. */
    var nb = Math.min(jet.max, Math.floor(reserve / 150));
    if (nb > 0) {
      reserve = Math.min(reserve - nb * 150, 1500);
      var haut = Math.max(14, Math.min(LAME.haut, tasTaille * 60 + 8));
      Neige.projeter(x + LAME.x * echelle, sol - (HAUTEUR - SOL + haut) * echelle, nb * 150, jet);
    }

    placer();
    if (x >= xFin) {
      finir();
      Theme.annoncer("Le chasse-neige est passé : tout l’écran est déneigé !");
    }
  }

  function finir() {
    cancelAnimationFrame(idImage);
    enRoute = false;
    engin.hidden = true;
    engin.style.transform = "";
    Neige.occuper(false);
    bouton.removeAttribute("aria-disabled");
    libelle.textContent = "Appeler le chasse-neige";
  }

  bouton.addEventListener("click", partir);
  window.addEventListener("resize", function () { if (enRoute) mesurer(true); });

  /* Thème éteint : le chasse-neige rentre au garage. */
  Theme.surBascule(function (allume) { if (!allume && enRoute) finir(); });
})();
