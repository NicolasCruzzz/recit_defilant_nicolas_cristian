// Fichier chapitre6.js (fichier individuel).
// Chapitre 6 : Le 1000 De La Gauchetière.
// Scènes : 16, 17 et 18.
// Responsable(s) : Nicolas Cruz.

export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join('');
  return `${paragraphs}`;
}

export function animate(section, chapter) {
  gsap.registerPlugin(ScrollTrigger);

  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Accessibilité : si le mouvement réduit est activé, on garde les cartes visibles sans animer.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(q('.carte-texte'), { opacity: 1 });
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const scene16 = section.querySelector('#contenu_scene_16');
    const scene17 = section.querySelector('#contenu_scene_17');
    const scene18 = section.querySelector('#contenu_scene_18');

    if (!scene16 || !scene17 || !scene18) return;

    const scenes = [scene16, scene17, scene18];

    // Conteneur qui superpose les 3 scènes (même principe que le chapitre 5)
    const conteneur1000 = document.createElement('div');
    conteneur1000.className = 'conteneur-le1000-ch6';

    scene16.parentNode.insertBefore(conteneur1000, scene16);
    scenes.forEach((scene) => conteneur1000.appendChild(scene));

    gsap.set(conteneur1000, {
      width: '100%',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
    });

    gsap.set(scenes, {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    });

    // Au départ : seule la scène 16 est visible
    gsap.set(scene16, { zIndex: 1, opacity: 1 });
    gsap.set(scene17, { zIndex: 2, opacity: 0 });
    gsap.set(scene18, { zIndex: 3, opacity: 0 });

    // Sélection des 3 versions du 1000 et du skyline
    const skyline16 = scene16.querySelector('.skyline_montreal_scene_16');
    const chantier16 = scene16.querySelector(
      '.chantier_le_1000_de_la_gauchetiere',
    );
    const inauguration16 = scene16.querySelector(
      '.inauguration_le_1000_de_la_gauchetiere',
    );

    const inauguration17 = scene17.querySelector(
      '.inauguration_le_1000_de_la_gauchetiere',
    );
    const actuel17 = scene17.querySelector('.actuel_le_1000_de_la_gauchetiere');

    // Cache les images d'arrivée au départ
    gsap.set([inauguration16, actuel17], { opacity: 0 });

    // Timeline principale épinglée pour les 3 scènes
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: conteneur1000,
        start: 'top top',
        end: '+=1100%', // 11 écrans de scroll au total
        pin: true,
        anticipatePin: 1, // Empêche le flash/saut au moment où la scène s'épingle
        scrub: 1,
        refreshPriority: 1,
      },
    });

    //  SCÈNE 16 : Skyline + Chantier à Inauguration
    tl.fromTo(
      skyline16,
      { x: 0, xPercent: -50, scale: 1.35, transformOrigin: '50% 80%' },
      { x: 0, xPercent: -50, scale: 1, duration: 2 },
      0,
    )
      .fromTo(
        chantier16,
        {
          x: 0,
          xPercent: -50,
          yPercent: 15,
          scale: 0.85,
          opacity: 0,
          transformOrigin: 'center bottom',
        },
        { x: 0, xPercent: -50, yPercent: 0, scale: 1, opacity: 1, duration: 2 },
        0,
      )
      // Pause de 2 écrans sur le chantier
      .to({}, { duration: 2 })
      // Transition d'opacité : Chantier à Inauguration
      .to(chantier16, { opacity: 0, duration: 1.5 })
      .to(inauguration16, { opacity: 1, duration: 1.5 }, '<')

      //  SCÈNE 17 : Fondu vers la scène 17 + Inauguration à Actuel
      .to(scene17, { opacity: 1, duration: 1 })
      // Pause sur l'édifice inauguré
      .to({}, { duration: 1.5 })
      // Transition d'opacité : Inauguration à Actuel
      .to(inauguration17, { opacity: 0, duration: 1.5 })
      .to(actuel17, { opacity: 1, duration: 1.5 }, '<')

      // SCÈNE 18 : Fondu vers la scène 18 (Actuel)
      .to(scene18, { opacity: 1, duration: 1 })
      // Pause finale sur l'édifice actuel
      .to({}, { duration: 1.5 });

    // Nettoyage propre si la taille d'écran change ou si prefers-reduced-motion est activé
    return () => {
      scenes.forEach((scene) => {
        if (conteneur1000.parentNode) {
          conteneur1000.parentNode.insertBefore(scene, conteneur1000);
        }
      });
      conteneur1000.remove();
    };
  });
}
