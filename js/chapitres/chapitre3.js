// Fichier chapitre3.js (fichier individuel):
// Chapitre 3 : La Ronde (Six Flags)
// Responsable(s) : Nicolas Cruz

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
  const q = gsap.utils.selector(section);

  // 1. ANIMATION SIGNATURE : Fondu + glissement des 3 époques avec IntersectionObserver
  const scenes = section.querySelectorAll('.scene');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('est-visible');
          observer.unobserve(entry.target); // Ne joue qu'une seule fois
        }
      });
    },
    { threshold: 0.25 }, // Déclenche quand 25 % de la scène est visible
  );

  scenes.forEach((scene) => observer.observe(scene));

  // 2. MÉDIA ANIMABLE : Injecter le SVG de feux d'artifice dans la scène 9
  const scene9 = section.querySelector('#contenu_scene_9');
  if (!scene9) return;

  scene9.insertAdjacentHTML('beforeend', FEUX_ARTIFICE_SVG);

  // Animer les 3 groupes du SVG séparément avec GSAP (uniquement transform et opacity)
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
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
          delay: index * 0.5, // Décalage entre chaque explosion
          ease: 'power2.out',
          repeat: -1,
          repeatDelay: 0.8,
        },
      );
    });
  });
}
