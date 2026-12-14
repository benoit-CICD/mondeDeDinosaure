# 💡 Idées pour les prochaines mises à jour

Une liste d'idées validées ou à creuser. Rien ici n'est encore développé.

---

## Mini-jeux

### ⛏️ La fouille — *réalisée : `jeux/la-fouille.html`*

Le joueur dégage un fossile enfoui, puis l'identifie. Le jeu existe désormais (des cases de terre, ou de neige
pendant le thème d'hiver, sur les illustrations plein cadre du puzzle). Il reste à faire :
- des squelettes simplifiés à la place des illustrations, pour une vraie fouille d'os ;
- la variante du plâtre, ci-dessous.

Les notes de départ :

- **Principe** : une grille de cases de terre recouvre un squelette. Chaque coup de pinceau dégage une case.
  Quand assez d'os apparaissent, on devine de quelle créature il s'agit.
- **Score** : moins on utilise de coups de pinceau, plus on marque de points.
- **Variante** : un outil « plâtre » pour protéger les os fragiles avant de les transporter.
- **Lien pédagogique** : prolonge le dossier *Le métier de paléontologue* (`comprendre/metier.html`), qui décrit déjà
  les étapes de la fouille.
- **Pistes techniques** :
  - une grille de boutons plutôt qu'un `<canvas>`, pour que le jeu reste jouable au clavier et au lecteur d'écran ;
  - réutiliser les illustrations plein cadre du puzzle (`assets/img/puzzle/`) ou dessiner des squelettes
    simplifiés dans `tools/svg.mjs`.

### 🥩 Herbivore ou carnivore ?

Un tri rapide pensé pour les plus jeunes (7–8 ans).

- Une créature s'affiche, deux gros boutons : « Il mange des plantes » / « Il mange de la viande ».
- Les données existent déjà (champ `regime` des fiches). Attention aux omnivores et aux piscivores :
  soit on les exclut, soit on ajoute un troisième bouton.
- Variante plus difficile : deviner le régime en regardant uniquement les dents.

### 🐾 Suivre une piste

Une suite au *Détective des empreintes* : une piste de plusieurs pas permet de deviner si l'animal marchait
ou courait, et s'il était seul ou en groupe.

---

## Contenus

- **Dossier « Les empreintes fossiles »** : le jeu *Détective des empreintes* n'a pas encore son dossier
  d'indices, contrairement à *Retrouve la maman*. Sites français à citer : Plagne (Ain),
  Crayssac (Lot), Saint-Laurent-de-Trèves (Lozère).
- **Fiche Leaellynasaura** : un dinosaure polaire d'Australie, déjà évoqué dans le dossier sur l'ère glaciaire.
- **Nouvelles fiches à ajouter** (faits à vérifier avant d'écrire, comme pour les autres) :
  - **Brontosaurus** : de nouveau reconnu comme un genre à part en 2015, après un siècle confondu avec
    l'Apatosaurus. À relier à la fiche Apatosaurus.
  - **Patagotitan** : titanosaure géant d'Argentine, décrit en 2017, parmi les plus grands animaux terrestres connus.
  - **Ouranosaurus** : herbivore du Niger aux longues épines sur le dos, décrit en 1976 par le paléontologue
    français Philippe Taquet.
