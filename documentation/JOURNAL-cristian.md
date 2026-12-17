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

   J'ai refait les images des lieux de Montréal avec l'IA pour que tout le style visuel soit pareil. Aussi, j'ai amélioré les story-boards sur Figma (Touches finales et placements des images en desktop et mobile). J'ai rédigé la section « Crédits des médias » (l'inventaire des médias) dans le README.

2. **_Quelle a été ma principale difficulté et comment je l'ai surmontée?_**

   La grosse difficulté était en vrai la génération des images avec l'IA, c'était compliqué faire une sorte que par exemple tous les stades olympiques aient la même taille et formes, pareil pour les autres images. Mais c'est reussi avec plusieurs prompts qur je faissais sur ChatGpt. Sinon, l'autre difficulté était la création du fichier JSON, vu qu'on voulait que ça soit très organisé, ça a pris trop de lignes de codes, mais après une section, c'était juste copier, coller et modifier pour minimiser le temps de code. 

3. **_Qu'est-ce que j'ai appris que je ne savais pas avant?_**

   J'ai appris que Vue.js permet de gérer facilement la pagination. Sinon j'ai appris aussi à faire une bonne strcuture par section dans le fichier JSON pour chacun des chapitres et scènes de notre projet. 

4. **_Quelle est ma prochaine étape concrète?_**

   Je vais continuer à générer des images manquantes avec ChatGpt, puis commencer à coder ma partie des chapitres.

5. **_Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?_**

   J'ai rédigé les prompts pour que l'IA sorte un style vectoriel cartoon 2d uniforme, ce qui m'a pris beaucoup de temps, mais j'ai appris à bien uniformiser l'esthétique visuelle des images pour ce projet.


## **_5 questions du premier bloc du projet 3/4_**

1. **_Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)_**

J'ai modifié le html, car avant on chargeait les données depuis notre index.html. Donc on a décidé finalement de charger le tout depuis le JSON, alors j'ai adapté notre index par rapport à notre fichier JSON. J'ai aidé à faire les variables (couleurs) et les declarations pour la typographie qu'on utilisera dans le site. Pis j'ai aussi aidé à faire les composants d'arrière plan et le composant des cartes modales pour chaque scène.

2. **_Quelle a été ma principale difficulté et comment je l'ai surmontée?_**

C'était de modifier le html, ça a pris un peu de temps de le remodifier. Mais on a fait de recherches pour minimiser ce code là. 

3. **_Qu'est-ce que j'ai appris que je ne savais pas avant?_**



4. **_Quelle est ma prochaine étape concrète?_**

Continuer à coder chacun de mes chapitres, finir les placements et tailles de mes éléments et ensuite commencer avec les animations. 

5. **_Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?_**

L'IA je l'ai utilisé pour continuer à faire d'autres modifications dans certaines images. 


## **_5 questions du premier bloc du projet 4/4_**

1. **_Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)_**



2. **_Quelle a été ma principale difficulté et comment je l'ai surmontée?_**



3. **_Qu'est-ce que j'ai appris que je ne savais pas avant?_**



4. **_Quelle est ma prochaine étape concrète?_**



5. **_Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?_**


## Bilan final

1. **_Mon plus grand défi dans ce projet, et comment je l'ai surmonté._**

C'était la réalisation des animations des scènes 4, 5 et 6 du chapitre 2 (Le métro de Mtl) avec GSAP. Au départ, je ne savais pas vraiment comment structurer ce type d'animation au défilement. Je l'ai surmonté en découpant chaque scène étape par étape. J'ai appris à utiliser **ScrollTrigger** et les timelines GSAP, notamment pour la transition horizontale entre les scènes 4 et 5, puis j'ai testé et ajusté les paramètres jusqu'à obtenir un résultat fluide.

2. **_Ma plus grande fierté personnelle (un chapitre, une animation, un bout de code), et pourquoi._**

C'était la cohérence esthétique et technique que j'ai réussi à atteindre, particulièrement sur les animations du chapitre 2 ou sur les transitions jour/nuit (comme celle de l'Oratoire en CSS et du Stade olympique avec GSAP). Parce que ces animations demandaient beaucoup de précision technique pour rester fluides sur ordinateur comme sur mobile.

3. **_Notre collaboration : une chose qui a bien marché en équipe, et une chose que je ferais autrement._**

Communication et la coherence qu'on faisait et qu'on voulait pour le projet. Ce que je ferais autrement lors d'un prochain projet, c'est de mieux répartir les charges de travail dès le début afin d'éviter de prendre du retard.

4. **_Ce que j'ai appris dans ce projet et que je vais réutiliser._**

J'ai appris à créer des animations liées au défilement autant en CSS natif **animation-timeline** qu'en JavaScript avec GSAP **ScrollTrigger** et **gsap.matchMedia()**. Je vais certainement réutiliser ces techniques dans mes futurs projets web, en particulier l'adaptation responsive des animations entre desktop et mobile ainsi que la prise en compte de l'accessibilité **prefers-reduced-motion**.