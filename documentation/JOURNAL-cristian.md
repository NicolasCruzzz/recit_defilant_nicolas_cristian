# **_Inspirations - Cristian_**

## **_Animations_**

### **_1._ Apparition dynamique des cartes modales au défilement**

- Source lien : [The pudding](https://pudding.cool/2026/07/essential-words/)

#### Regard de développeur

- Des cartes textuelles apparaissent et disparaissent de façon fluide selon la position exacte du défilement.

#### Techniques du projet

- Un calque supérieur géré par « ScrollTrigger » ou « IntersectionObserver » anime l'apparition de la modale en fondu.

#### Emprunt et application au projet

- Je vais emprunter ce système pour afficher les textes d'histoire dans mes chapitres sur l'Oratoire, le Métro de Montréal et le Stade Olympique. 

### **_2._ Parallaxe multi-calques en profondeur**

- Source lien : [Firewatch](https://www.firewatchgame.com)

#### Regard de développeur

- Les différents calques du paysage se déplacent à des différentes vitesses quand on fait le défilement, ça crée un effet d'immersion et de profondeur 3D.

#### Techniques du projet

- Découpage en calques d'images transparentes (z-index) animées en vertical via « GSAP » + « ScrollTrigger » ou « CSS » au défilement (ex. transform: translateY).

#### Emprunt et application au projet

- Je prendrai cet effet pour faire monter le calque du premier plan (les arbres) par-dessus le Stade Olympique et la Biosphère au défilement pour la transition entre les scènes.

### **_3._**

- Source lien : [Pixel Space](https://www.joshworth.com/dev/pixelspace/pixelspace_solarsystem.html)

#### Regard de développeur

- Le défilement vertical de la page contrôle un déplacement horizontal fluide des éléments et d'une ligne temporelle interactive.

#### Techniques du projet

- Utilisation de « GSAP » + « ScrollTrigger » pour lier la position du scroll vertical à une translation horizontale (transform: translateX) des médias.

#### Emprunt et application au projet

- Je vais prendre cette animation pour faire traverser dynamiquement de gauche à droite la machine à creuser et les wagons de métro dans le chapitre 2 qui appartient au Métro de Montréal.

# Questions des blocs du projet

## ***5 questions du premier bloc du projet 1/4***

1. ***Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)***

    J'ai créé les images des lieux de Montréal avec l'IA. Aussi, j'ai amélioré les story-boards sur Figma (Touches finales et placements des images en desktop et mobile). J'ai rédigé la section 7 de cachier de charges (l'inventaire des médias) et j'ai rempli les sections du cahier de charges avec mon coéquipier Nicolas.

2. ***Quelle a été ma principale difficulté et comment je l'ai surmontée?***

    La grosse difficulté était de trouver le bon sujet, alors on a remplacé l'histoire fictive qu'on avait, par un mini-documentaire sur des lieux réels et iconiques de Montréal.

3. ***Qu'est-ce que j'ai appris que je ne savais pas avant?***

    J'ai appris que la dataviz sert à intégrer de vraies données chiffrées, et que Vue.js permet de gérer facilement la pagination.

4. ***Quelle est ma prochaine étape concrète?***

    Je vais continuer à générer des images avec Gemini et optimiser les images WebP et SVG, puis commencer à coder ma partie des chapitres.

5. ***Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?***

    J'ai rédigé les prompts pour que l'IA sorte un style cartoon 2d uniforme, ce qui m'a pris beaucoup de temps, mais j'ai appris à bien uniformiser l'esthétique visuelle des images pour ce projet.



## **_5 questions du premier bloc du projet 2/4_**

1. **_Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)_**

   J'ai créé les images des lieux de Montréal avec l'IA. Aussi, j'ai amélioré les story-boards sur Figma (Touches finales et placements des images en desktop et mobile). J'ai rédigé la section 7 de cachier de charges (l'inventaire des médias) et j'ai rempli les sections du cahier de charges avec mon coéquipier Nicolas. De plus, j'ai généré, au moins le tiers, des images de ses chapitres avec l'IA. 

2. **_Quelle a été ma principale difficulté et comment je l'ai surmontée?_**

   La grosse difficulté était de trouver le bon sujet, alors on a remplacé l'histoire fictive qu'on avait, par un mini-documentaire sur des lieux réels et iconiques de Montréal.

3. **_Qu'est-ce que j'ai appris que je ne savais pas avant?_**

   J'ai appris que la dataviz sert à intégrer de vraies données chiffrées, et que Vue.js permet de gérer facilement la pagination.

4. **_Quelle est ma prochaine étape concrète?_**

   Je vais continuer à générer des images avec Gemini et optimiser les images WebP et SVG, puis commencer à coder ma partie des chapitres.

5. **_Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?_**

   J'ai rédigé les prompts pour que l'IA sorte un style cartoon 2d uniforme, ce qui m'a pris beaucoup de temps, mais j'ai appris à bien uniformiser l'esthétique visuelle des images pour ce projet.
