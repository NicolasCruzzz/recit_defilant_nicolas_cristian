// Responsable du chapitre 1 (js): Christian Mendoza
/* Je garde ce code pour référence, mais je ne l'appelle plus pour l'instant dans main.js. J'essaie de faire le même résultat avec CSS au défilement.
export async function animerChapitre1() {
  // Je cherche la scène 1 et je vérifie que GSAP est chargé.
  const scene = document.querySelector(".scene-1");

  if (!scene || !window.gsap || !window.ScrollTrigger) return;

  // Je récupère le décor, la chapelle et la carte de cette scène.
  const { gsap } = window;
  const illustration = scene.querySelector(".scene-illustration");
  const chapelle = scene.querySelector(".petite_chapelle");
  const carte = scene.querySelector(".carte-texte");

  // Je garde les quatre nuages dans l'ordre pour les placer un par un.
  const nuages = [
    scene.querySelector(".nuage_1_scene_1"),
    scene.querySelector(".nuage_2_scene_1"),
    scene.querySelector(".nuage_3_scene_1"),
    scene.querySelector(".nuage_4_scene_1"),
  ];

  // Si un élément manque, j'arrête ici.
  if (!illustration || !chapelle || !carte || nuages.some((nuage) => !nuage)) {
    return;
  }

  // J'attends les images avant de mesurer leur taille.
  const images = Array.from(illustration.querySelectorAll("img"));
  await Promise.allSettled(images.map((image) => image.decode()));

  // Je lance l'animation selon la préférence de mouvement.
  const mouvement = gsap.matchMedia();

  mouvement.add("(prefers-reduced-motion: no-preference)", () => {
    // En X, le CSS centre déjà la chapelle sur son point d'ancrage.
    const centreChapelleX = () => chapelle.offsetLeft;
    // En Y, j'ajoute la moitié de sa hauteur pour trouver son centre.
    const centreChapelleY = () => chapelle.offsetTop + chapelle.offsetHeight / 2;

    // Ces décalages placent les nuages autour de la chapelle au début.
    const decalagesNuages = [
      { x: -0.22, y: -0.22 },
      { x: -0.15, y: 0.22 },
      { x: 0.22, y: -0.14 },
      { x: 0.15, y: 0.22 },
    ];

    // Toute la séquence avance à la vitesse du défilement.
    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        // Deux hauteurs d'écran de défilement.
        end: "+=200%",
        // La scène reste en place.
        pin: true,
        // L'animation suit le défilement.
        scrub: true,
        // Recalcule les valeurs au rafraîchissement.
        invalidateOnRefresh: true,
      },
    });

    // Je zoome le décor entier pour garder la chapelle sur la montagne.
    timeline.from(
      illustration,
      {
        scale: () => (scene.clientWidth <= 440 ? 2.8 : 2.2),
        transformOrigin: () => `${centreChapelleX()}px ${centreChapelleY()}px`,
        duration: 3,
      },
      0
    );

    // Le 0 fait partir les nuages en même temps que le dézoom.
    timeline.from(
      nuages,
      {
        // Je calcule la distance horizontale entre le départ et la place CSS.
        x: (index, nuage) => {
          const depart =
            centreChapelleX() + chapelle.offsetWidth * decalagesNuages[index].x;
          return depart - (nuage.offsetLeft + nuage.offsetWidth / 2);
        },

        // Je fais le même calcul pour la hauteur.
        y: (index, nuage) => {
          const depart =
            centreChapelleY() + chapelle.offsetHeight * decalagesNuages[index].y;
          return depart - (nuage.offsetTop + nuage.offsetHeight / 2);
        },

        // Je choisis le plus grand facteur pour couvrir la chapelle.
        scale: (index, nuage) => {
          const taille = Math.max(
            1.8,
            (chapelle.offsetWidth * 0.85) / Math.max(nuage.offsetWidth, 1),
            (chapelle.offsetHeight * 0.65) / Math.max(nuage.offsetHeight, 1)
          );

          // J'agrandis le nuage 4 pour couvrir l'espace devant la chapelle.
          return index === 3 ? taille * 1.25 : taille;
        },
        duration: 3,
      },
      0
    );

    // Après le dézoom, la carte arrive de la gauche.
    timeline.from(
      carte,
      {
        x: () => -scene.clientWidth,
        opacity: 0,
        duration: 1,
        // La carte est cachée dès le début.
        immediateRender: true,
      },
      // Je laisse un court moment pour voir le décor seul.
      "+=0.35"
    );
  });
} */