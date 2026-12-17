// Fichier chapitre3.js (fichier individuel).
// Chapitre 3 : La Ronde (Six Flags).
// Scènes : 7, 8 et 9.
// Responsable(s) : Nicolas Cruz.

// SVG inline avec 3 groupes nommés (id) pour que GSAP puisse les animer séparément.
const FEUX_ARTIFICE_SVG = `
  <svg class="feux-artifice" viewBox="0 0 600 300" aria-hidden="true">
    <!-- Groupe 1 : Feu d'artifice de gauche (doré) -->
    <g id="feu-gauche" stroke="#ffd166" stroke-width="3" stroke-linecap="round">
      <line x1="120" y1="110" x2="120" y2="65" />
      <line x1="120" y1="110" x2="120" y2="155" />
      <line x1="120" y1="110" x2="75" y2="110" />
      <line x1="120" y1="110" x2="165" y2="110" />
      <line x1="120" y1="110" x2="88" y2="78" />
      <line x1="120" y1="110" x2="152" y2="142" />
      <line x1="120" y1="110" x2="152" y2="78" />
      <line x1="120" y1="110" x2="88" y2="142" />
    </g>

    <!-- Groupe 2 : Feu d'artifice du centre (rouge/corail) -->
    <g id="feu-centre" stroke="#ef476f" stroke-width="3.5" stroke-linecap="round">
      <line x1="300" y1="90" x2="300" y2="35" />
      <line x1="300" y1="90" x2="300" y2="145" />
      <line x1="300" y1="90" x2="245" y2="90" />
      <line x1="300" y1="90" x2="355" y2="90" />
      <line x1="300" y1="90" x2="261" y2="51" />
      <line x1="300" y1="90" x2="339" y2="129" />
      <line x1="300" y1="90" x2="339" y2="51" />
      <line x1="300" y1="90" x2="261" y2="129" />
    </g>

    <!-- Groupe 3 : Feu d'artifice de droite (bleu cyan) -->
    <g id="feu-droite" stroke="#06d6a0" stroke-width="3" stroke-linecap="round">
      <line x1="480" y1="120" x2="480" y2="75" />
      <line x1="480" y1="120" x2="480" y2="165" />
      <line x1="480" y1="120" x2="435" y2="120" />
      <line x1="480" y1="120" x2="525" y2="120" />
      <line x1="480" y1="120" x2="448" y2="88" />
      <line x1="480" y1="120" x2="512" y2="152" />
      <line x1="480" y1="120" x2="512" y2="88" />
      <line x1="480" y1="120" x2="448" y2="152" />
    </g>
  </svg>
`;

// Appelée par main.js pendant la construction de la section.
export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join('');
  return `${paragraphs}`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
export function animate(section, chapter) {
  gsap.registerPlugin(ScrollTrigger);

  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Injecter le SVG de feux d'artifice dans la scène 9 une seule fois
  const scene9Initiale = section.querySelector('#contenu_scene_9');
  if (scene9Initiale && !scene9Initiale.querySelector('.feux-artifice')) {
    scene9Initiale.insertAdjacentHTML('beforeend', FEUX_ARTIFICE_SVG);
  }

  // Accessibilité : si le mouvement réduit est activé, on garde les cartes visibles sans animer.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(q('.carte-texte'), { opacity: 1 });
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const scene7 = section.querySelector('#contenu_scene_7');
    const scene8 = section.querySelector('#contenu_scene_8');
    const scene9 = section.querySelector('#contenu_scene_9');

    if (!scene7 || !scene8 || !scene9) return;

    const scenes = [scene7, scene8, scene9];

    // Conteneur qui superpose les 3 scènes (même principe que le chapitre 5)
    const conteneurLaRonde = document.createElement('div');
    conteneurLaRonde.className = 'conteneur-laronde-ch3';

    scene7.parentNode.insertBefore(conteneurLaRonde, scene7);
    scenes.forEach((scene) => conteneurLaRonde.appendChild(scene));

    gsap.set(conteneurLaRonde, {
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

    // Au départ : seule la scène 7 est visible, les scènes 8 et 9 sont cachées
    gsap.set(scene7, { zIndex: 1, opacity: 1 });
    gsap.set(scene8, { zIndex: 2, opacity: 0 });
    gsap.set(scene9, { zIndex: 3, opacity: 0 });

    // Sélection du train (scène 7) et du bateau pirate (scène 8)
    const train7 = scene7.querySelector('.wagons_train');
    const bateau8 = scene8.querySelector('.bateau_pirate');

    // Aligne exactement le pivot du bateau (50% 7%) sur le sommet de sa structure (left: 81.5%)
    if (bateau8) {
      gsap.set(bateau8, {
        xPercent: -50,
        yPercent: 0,
        scale: 0.85,
        rotation: 65,
        transformOrigin: '50% 7%',
      });
    }

    // Timeline principale épinglée pour enchaîner les 3 scènes en fondu d'opacité
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: conteneurLaRonde,
        start: 'top top',
        end: '+=1100%', // 11 écrans de scroll au total
        pin: true,
        scrub: 1,
        refreshPriority: 4,
      },
    });

    // --- SCÈNE 7 : Le train traverse les rails puis fondu vers la scène 8 ---
    if (train7) {
      tl.fromTo(
        train7,
        { xPercent: -50, x: '-110vw' },
        { xPercent: -50, x: '110vw', duration: 3 },
      );
    } else {
      tl.to({}, { duration: 2 });
    }

    tl.to(scene7, { opacity: 0, duration: 1.5 }).to(
      scene8,
      { opacity: 1, duration: 1.5 },
      '<',
    );

    // --- SCÈNE 8 : Balancement du bateau pirate au scroll puis fondu vers la scène 9 ---
    if (bateau8) {
      tl.to(bateau8, { rotation: -65, duration: 1.2, ease: 'sine.inOut' })
        .to(bateau8, { rotation: 65, duration: 1.2, ease: 'sine.inOut' })
        .to(bateau8, { rotation: -65, duration: 1.2, ease: 'sine.inOut' });
    } else {
      tl.to({}, { duration: 2 });
    }

    tl.to(scene8, { opacity: 0, duration: 1.5 })
      .to(scene9, { opacity: 1, duration: 1.5 }, '<')

      // --- SCÈNE 9 : Pause finale ---
      .to({}, { duration: 2 });

    // Animation des feux d'artifice dans la scène 9
    const feux = ['#feu-gauche', '#feu-centre', '#feu-droite'];
    feux.forEach((idFeu, index) => {
      gsap.fromTo(
        q(idFeu),
        {
          scale: 0.2,
          opacity: 0,
          transformOrigin: 'center center',
        },
        {
          scale: 1.15,
          opacity: 1,
          duration: 1.4,
          delay: index * 0.5,
          ease: 'power2.out',
          repeat: -1,
          repeatDelay: 0.8,
        },
      );
    });

    // Nettoyage propre si la taille d'écran change ou si prefers-reduced-motion est activé
    return () => {
      scenes.forEach((scene) => {
        if (conteneurLaRonde.parentNode) {
          conteneurLaRonde.parentNode.insertBefore(scene, conteneurLaRonde);
        }
      });
      conteneurLaRonde.remove();
    };
  });
}
