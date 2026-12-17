// Fichier chapitre5.js (fichier individuel).
// Chapitre 5 : Le Stade olympique.
// Scènes : 13, 14 et 15.
// Responsable(s) : Christian Mendoza.

// Appelée par main.js pendant que je crée la section.
// Cette fonction transforme chaque texte du chapitre 5 en paragraphe HTML.
export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join('');
  return `${paragraphs}`;
}

// Appelée par main.js une fois que le HTML est chargé dans la page.
// section : l'élément <section> du chapitre 5.
export function animate(section, chapter) {
  // Active le plugin ScrollTrigger de GSAP pour les animations liées au défilement.
  gsap.registerPlugin(ScrollTrigger);

  // Permet de chercher uniquement les éléments à l'intérieur de la section du chapitre 5.
  const q = gsap.utils.selector(section);
  // Permet de gérer les préférences d'accessibilité pour les animations (préférences de mouvement réduit).
  const mm = gsap.matchMedia();

  // Accessibilité : si l'utilisateur a activé le mouvement réduit, on ne joue pas les animations et on s'assure que les cartes de texte restent visibles (notamment sur mobile où le CSS les met à opacity: 0).
  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(q('.carte-texte'), { opacity: 1 });
  });

  // Je lance les animations seulement si le visiteur accepte le mouvement et je sépare le format desktop et le format mobile pour ajuster le zoom, les nuages et la forêt.
  mm.add(
    {
      desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { mobile } = context.conditions;

      // Je sélectionne les 3 scènes du chapitre 5 pour les manipuler ensemble.
      const scene13 = section.querySelector('#contenu_scene_13');
      const scene14 = section.querySelector('#contenu_scene_14');
      const scene15 = section.querySelector('#contenu_scene_15');

      // Sécurité : si une scène manque, on arrête la fonction
      if (!scene13 || !scene14 || !scene15) return;

      // Je crée un tableau avec les 3 scènes pour les manipuler plus facilement.
      const scenes = [scene13, scene14, scene15];

      // Je crée un conteneur pour superposer les 3 scènes l'une par-dessus l'autre. Comme ça je peux faire un fondu (opacity) entre les scènes pendant que le stade est caché.
      const conteneurStade = document.createElement('div');
      conteneurStade.className = 'conteneur-stade-ch5';

      // Je place le conteneur juste avant la scène 13 et je mets les 3 scènes à l'intérieur du conteneur.
      scene13.parentNode.insertBefore(conteneurStade, scene13);
      scenes.forEach((scene) => conteneurStade.appendChild(scene));

      // Le conteneur prend toute la taille de l'écran et cache ce qui dépasse (overflow: hidden). Les scènes sont positionnées en absolute pour se superposer.
      gsap.set(conteneurStade, {
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
      });

      // Je superpose les 3 scènes au même endroit et je les mets toutes à opacity: 0 sauf la scène 13 qui est visible au départ.
      gsap.set(scenes, {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      });

      // Au départ, seule la scène 13 est visible, les autres sont cachées (opacity: 0).
      gsap.set(scene13, { zIndex: 1, opacity: 1 });
      gsap.set(scene14, { zIndex: 2, opacity: 0 });
      gsap.set(scene15, { zIndex: 3, opacity: 0 });

      // Je mets toutes les images de chaque scène dans un div (.decor-stade) pour pouvoir zoomer le décor sans zoomer la carte de texte de chaque scène.
      const decors = scenes.map((scene) => {
        const decor = document.createElement('div');
        decor.className = 'decor-stade';
        const images = Array.from(scene.querySelectorAll(':scope > img'));
        images.forEach((img) => {
          decor.appendChild(img);
          // Je remets "position: absolute" sur chaque image pour garder leur placement CSS
          gsap.set(img, { position: 'absolute' });
        });
        scene.prepend(decor);

        // Je mets le décor en position relative pour pouvoir zoomer le décor sans zoomer la carte de texte. Je garde le transform-origin au centre du décor, mais je l'ajuste un peu vers le bas pour que le zoom se fasse autour du stade et non du centre de l'écran.
        gsap.set(decor, {
          position: 'relative',
          width: '100%',
          height: '100%',
          transformOrigin: mobile ? '50% 60%' : '50% 55%',
        });

        return decor;
      });

      // Je sélectionne chaque décor pour pouvoir les manipuler plus facilement.
      const [decor13, decor14, decor15] = decors;

      // Je crée un fond nocturne caché derrière le décor de la scène 15 pour faire un fondu fluide du ciel.
      const fondNocturne15 = document.createElement('div');
      fondNocturne15.className = 'fond-nocturne-scene-15';
      scene15.prepend(fondNocturne15);

      gsap.set(fondNocturne15, {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'var(--fond-ciel-nocturne)',
        opacity: 0,
        zIndex: 0,
      });

      // Je sélectionne les deux versions du stade de la scène 13 (grise et couleur).
      const stadeGris13 = scene13.querySelector(
        '.construction_grise_stade_olympique',
      );
      const stadeCouleur13 = scene13.querySelector(
        '.construction_couleur_stade_olympique',
      );

      // Je sélectionne les deux versions du stade de la scène 15 (jour et nuit).
      const stadeNormal15 = scene15.querySelector('.actuel_stade_olympique');
      const stadeIllumine15 = scene15.querySelector(
        '.actuel_stade_olympique_illumine',
      );

      // Valeurs de départ quand la scène est zoomée (différentes sur mobile et desktop)
      const zoomDepart = mobile ? 1.35 : 1.18;

      // Hauteur de la forêt quand elle monte pour cacher le bas du stade olympique (différente sur mobile et desktop).
      const foretHauteY = mobile ? '-8vh' : '-19vh';

      // Position et taille des 4 nuages quand ils sont regroupés devant le stade olympique (différentes sur mobile et desktop).
      const configNuages = mobile
        ? [
            // Tableau qui contient les tailles et positions des nuages pour mobile.

            // Nuage 1 (haut gauche)
            { x: '17.5vw', y: '21.8vh', scale: 2.35 },
            // Nuage 2 (bas gauche)
            { x: '4vw', y: '16.6vh', scale: 2.35 },
            // Nuage 3 (haut droit)
            { x: '4vw', y: '23.6vh', scale: 2.45 },
            // Nuage 4 (bas droit)
            { x: '-5.8vw', y: '20.1vh', scale: 2.35 },
          ]
        : [
            // Tableau qui contient les tailles et positions des nuages pour desktop.

            // Nuage 1 (haut gauche)
            { x: '28vw', y: '11vh', scale: 2.3 },
            // Nuage 2 (bas gauche)
            { x: '17vw', y: '12vh', scale: 2.25 },
            // Nuage 3 (haut droit)
            { x: '-8vw', y: '15vh', scale: 2.35 },
            // Nuage 4 (bas droit)
            { x: '-20vw', y: '19vh', scale: 2.35 },
          ];

      // Petite fonction pour sélectionner les nuages, la forêt et la carte de texte d'une scène
      function getElementsScene(scene, numero) {
        return {
          nuages: [
            scene.querySelector(`.nuage_1_scene_${numero}`),
            scene.querySelector(`.nuage_2_scene_${numero}`),
            scene.querySelector(`.nuage_3_scene_${numero}`),
            scene.querySelector(`.nuage_4_scene_${numero}`),
          ],
          foret: scene.querySelector(`.grand_panorama_foret_scene_${numero}`),
          carte: scene.querySelector('.carte-texte'),
        };
      }

      // Je sélectionne les nuages, la forêt et la carte de texte de chaque scène pour les manipuler plus facilement.
      const el13 = getElementsScene(scene13, 13);
      const el14 = getElementsScene(scene14, 14);
      const el15 = getElementsScene(scene15, 15);

      // Je place chaque scène en mode zoomé au départ (forêt montée, nuages devant, carte cachée)
      function preparerEtatZoome(decor, el, carteX) {
        gsap.set(decor, { scale: zoomDepart });
        // xPercent: -50 garde le centrage CSS de la forêt
        gsap.set(el.foret, { xPercent: -50, y: foretHauteY });
        el.nuages.forEach((nuage, i) => {
          gsap.set(nuage, configNuages[i]);
        });
        gsap.set(el.carte, { x: carteX, opacity: 0 });
      }

      // Je prépare l'état zoomé de chaque scène au départ (forêt montée, nuages devant, carte cachée)
      preparerEtatZoome(decor13, el13, '-120vw');
      preparerEtatZoome(decor14, el14, '120vw');
      preparerEtatZoome(decor15, el15, '-120vw');

      // Timeline principale qui enchaîne les scènes 13, 14 et 15 au défilement
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: conteneurStade,
          start: 'top top',
          // Distance totale de scroll pour les 3 scènes.
          end: '+=1400%',
          // Garde le chapitre fixé à l'écran pendant l'animation.
          pin: true,
          // L'animation suit le scroll avec un petit lissage.
          scrub: 1,
          refreshPriority: 2,
        },
      });

      // SCÈNE 13 : La construction du stade.

      // Je dézoome, les nuages retournent à leur place et la forêt descend.
      tl.to(decor13, { scale: 1, duration: 3 })
        .to(el13.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el13.foret, { y: 0, duration: 3 }, '<')

        // La carte de texte entre par la gauche et reste fixe pendant le changement de couleur.
        .to(el13.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 1.5 })

        // Le stade en construction passe de la version grise à la version couleur.
        .to(stadeGris13, { opacity: 0, duration: 2 })
        .to(stadeCouleur13, { opacity: 1, duration: 2 }, '<')

        // Petite pause avant de faire sortir la carte de texte de la scène 13 vers la gauche.
        .to({}, { duration: 1.5 })
        .to(el13.carte, { x: '-120vw', opacity: 0, duration: 1.5 })

        // Je rezoome, la forêt remonte et les nuages reviennent cacher le stade.
        .to(decor13, { scale: zoomDepart, duration: 2.5 })
        .to(el13.foret, { y: foretHauteY, duration: 2.5 }, '<');

      el13.nuages.forEach((nuage, i) => {
        tl.to(nuage, { ...configNuages[i], duration: 2.5 }, '<');
      });

      // Transition en fondu vers la scène 14 pendant que le stade est caché.
      tl.to(scene14, { opacity: 1, duration: 1.5 })

        // SCÈNE 14 : L'inauguration du stade.

        // Je dézoome, les nuages s'écartent et la forêt descend.
        .to(decor14, { scale: 1, duration: 3 })
        .to(el14.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el14.foret, { y: 0, duration: 3 }, '<')

        // La carte de texte entre par la droite, reste un moment, puis repart à droite.
        .to(el14.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 2 })
        .to(el14.carte, { x: '120vw', opacity: 0, duration: 1.5 })

        // Je rezoome, la forêt remonte et les nuages reviennent cacher le stade.
        .to(decor14, { scale: zoomDepart, duration: 2.5 })
        .to(el14.foret, { y: foretHauteY, duration: 2.5 }, '<');

      el14.nuages.forEach((nuage, i) => {
        tl.to(nuage, { ...configNuages[i], duration: 2.5 }, '<');
      });

      // Transition en fondu vers la scène 15.
      tl.to(scene15, { opacity: 1, duration: 1.5 })

        // SCÈNE 15 : Le stade d'aujourd'hui (dernière scène du chapitre 5).

        // Je dézoome, les nuages s'écartent et la forêt descend.
        .to(decor15, { scale: 1, duration: 3 })
        .to(el15.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el15.foret, { y: 0, duration: 3 }, '<')

        // La carte de texte entre par la gauche et reste affichée pendant la lecture.
        .to(el15.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 2 })

        // Passage à la nuit : le ciel devient nocturne et le stade illuminé remplace le stade normal.
        .to(fondNocturne15, { opacity: 1, duration: 2 })
        .to(stadeNormal15, { opacity: 0, duration: 2 }, '<')
        .to(stadeIllumine15, { opacity: 1, duration: 2 }, '<')

        // Petite pause pour admirer le stade illuminé.
        .to({}, { duration: 2 })

        // La carte de texte de la scène 15 repart vers la gauche avant de passer au chapitre 6.
        .to(el15.carte, { x: '-120vw', opacity: 0, duration: 1.5 });

      // Je remets les scènes et les images à leur place d'origine si la taille d'écran change ou si le mouvement réduit est activé.
      return () => {
        scenes.forEach((scene, index) => {
          const decor = decors[index];
          if (decor && decor.parentNode === scene) {
            Array.from(decor.children).forEach((child) => {
              gsap.set(child, { clearProps: 'position' });
              scene.insertBefore(child, decor);
            });
            decor.remove();
          }
          if (conteneurStade.parentNode) {
            conteneurStade.parentNode.insertBefore(scene, conteneurStade);
          }
        });
        fondNocturne15.remove();
        conteneurStade.remove();
      };
    },
  );
}
