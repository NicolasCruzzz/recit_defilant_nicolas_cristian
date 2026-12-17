// Fichier chapitre4.js (fichier individuel).
// Chapitre 4 : La Biosphère de Montréal.
// Scènes : 10, 11 et 12.
// Responsable(s) : Nicolas Cruz.

const METEO_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=45.514&longitude=-73.5315&hourly=temperature_2m&models=cmc_gem_seamless&forecast_days=7&timezone=auto';

// Appelée par main.js pendant la construction de la section.
export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join('');
  return `${paragraphs}`;
}

// Va chercher les températures horaires (7 jours) sur l'API Open-Meteo.
async function chargerMeteo() {
  const reponse = await fetch(METEO_URL);

  if (!reponse.ok) {
    throw new Error(`Météo introuvable (${reponse.status})`);
  }

  const data = await reponse.json();
  return data.hourly.temperature_2m;
}

// Construit et affiche le bloc dataviz dans la scène 12.
async function afficherDataviz(scene12) {
  if (scene12.querySelector('.dataviz-biosphere')) return;

  let temperatures;
  let horsLigne = false;

  try {
    temperatures = await chargerMeteo();
  } catch (erreur) {
    console.error(erreur);
    // Valeurs de secours si l'API ne répond pas
    temperatures = [-5, -4, -3, -6, -8, -7, -2];
    horsLigne = true;
  }

  const actuelle = Math.round(temperatures[0]);
  const min = Math.round(Math.min(...temperatures));
  const max = Math.round(Math.max(...temperatures));

  const bloc = document.createElement('div');
  bloc.className = 'dataviz-biosphere';
  bloc.innerHTML = `
    <p class="dataviz-label">En direct de l'île Sainte-Hélène</p>
    <p class="dataviz-chiffre">${actuelle}°C</p>
    <p class="dataviz-chute">Prévision 7 jours : entre ${min}°C et ${max}°C autour du dôme.</p>
    <p class="dataviz-source">${
      horsLigne
        ? 'Données hors ligne : relevé de secours'
        : 'Source : Open-Meteo (modèle canadien CMC GEM)'
    }</p>
  `;

  scene12.appendChild(bloc);
}

// Appelée par main.js, une fois tout le HTML dans la page.
export function animate(section, chapter) {
  gsap.registerPlugin(ScrollTrigger);

  const scene12Initiale = section.querySelector('#contenu_scene_12');

  // Déclencher le fetch une seule fois quand le visiteur approche du chapitre 4.
  if (scene12Initiale) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          afficherDataviz(scene12Initiale);
          observer.unobserve(section);
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(section);
  }

  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  // Accessibilité : si le mouvement réduit est activé, on garde les cartes visibles sans animer.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.set(q('.carte-texte'), { opacity: 1 });
  });

  mm.add(
    {
      desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { mobile } = context.conditions;

      const scene10 = section.querySelector('#contenu_scene_10');
      const scene11 = section.querySelector('#contenu_scene_11');
      const scene12 = section.querySelector('#contenu_scene_12');

      if (!scene10 || !scene11 || !scene12) return;

      const scenes = [scene10, scene11, scene12];

      // Conteneur qui superpose les 3 scènes pour les transitions en fondu (opacity)
      const conteneurBiosphere = document.createElement('div');
      conteneurBiosphere.className = 'conteneur-biosphere-ch4';

      scene10.parentNode.insertBefore(conteneurBiosphere, scene10);
      scenes.forEach((scene) => conteneurBiosphere.appendChild(scene));

      gsap.set(conteneurBiosphere, {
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

      // Au départ : seule la scène 10 est visible
      gsap.set(scene10, { zIndex: 1, opacity: 1 });
      gsap.set(scene11, { zIndex: 2, opacity: 0 });
      gsap.set(scene12, { zIndex: 3, opacity: 0 });

      // Enveloppe les images de chaque scène dans .decor-biosphere pour zoomer sans toucher la carte-texte ni la dataviz
      const decors = scenes.map((scene) => {
        const decor = document.createElement('div');
        decor.className = 'decor-biosphere';
        const images = Array.from(scene.querySelectorAll(':scope > img'));
        images.forEach((img) => {
          decor.appendChild(img);
          gsap.set(img, { position: 'absolute' });
        });
        scene.prepend(decor);

        gsap.set(decor, {
          position: 'relative',
          width: '100%',
          height: '100%',
          transformOrigin: mobile ? '50% 60%' : '50% 55%',
        });

        return decor;
      });

      const [decor10, decor11, decor12] = decors;

      // Fond nocturne caché derrière le décor de la scène 12 pour le passage à la nuit
      const fondNocturne12 = document.createElement('div');
      fondNocturne12.className = 'fond-nocturne-scene-12';
      scene12.prepend(fondNocturne12);

      gsap.set(fondNocturne12, {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'var(--fond-ciel-nocturne)',
        opacity: 0,
        zIndex: 0,
      });

      // Deux versions de la Biosphère dans la scène 12 (jour et illuminée)
      const biosphereNormale12 = scene12.querySelector('.actuelle_biosphere');
      const biosphereIlluminee12 = scene12.querySelector(
        '.actuelle_biosphere_illuminee',
      );

      const zoomDepart = mobile ? 1.35 : 1.18;
      const foretHauteY = mobile ? '-8vh' : '-19vh';

      const configNuages = mobile
        ? [
            { x: '17.5vw', y: '21.8vh', scale: 2.35 },
            { x: '4vw', y: '16.6vh', scale: 2.35 },
            { x: '4vw', y: '23.6vh', scale: 2.45 },
            { x: '-5.8vw', y: '20.1vh', scale: 2.35 },
          ]
        : [
            { x: '28vw', y: '11vh', scale: 2.3 },
            { x: '17vw', y: '12vh', scale: 2.25 },
            { x: '-8vw', y: '15vh', scale: 2.35 },
            { x: '-20vw', y: '19vh', scale: 2.35 },
          ];

      function getElementsScene(scene, numero) {
        return {
          nuages: [
            scene.querySelector(`.nuage_1_scene_${numero}`),
            scene.querySelector(`.nuage_2_scene_${numero}`),
            scene.querySelector(`.nuage_3_scene_${numero}`),
            scene.querySelector(`.nuage_4_scene_${numero}`),
          ],
          foret: scene.querySelector(
            `.grand_panorama_foret_automne_scene_${numero}`,
          ),
          carte: scene.querySelector('.carte-texte'),
        };
      }

      const el10 = getElementsScene(scene10, 10);
      const el11 = getElementsScene(scene11, 11);
      const el12 = getElementsScene(scene12, 12);

      function preparerEtatZoome(decor, el, carteX) {
        gsap.set(decor, { scale: zoomDepart });
        gsap.set(el.foret, { xPercent: -50, y: foretHauteY });
        el.nuages.forEach((nuage, i) => {
          gsap.set(nuage, configNuages[i]);
        });
        gsap.set(el.carte, { x: carteX, opacity: 0 });
      }

      preparerEtatZoome(decor10, el10, '-120vw');
      preparerEtatZoome(decor11, el11, '120vw');
      preparerEtatZoome(decor12, el12, '-120vw');

      // Timeline principale qui enchaîne les scènes 10, 11 et 12 au défilement
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: conteneurBiosphere,
          start: 'top top',
          end: '+=1300%',
          pin: true,
          scrub: 1,
          refreshPriority: 3,
        },
      });

      // --- SCÈNE 10 : L'assemblage de la structure ---
      tl.to(decor10, { scale: 1, duration: 3 })
        .to(el10.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el10.foret, { y: 0, duration: 3 }, '<')
        .to(el10.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 2 })
        .to(el10.carte, { x: '-120vw', opacity: 0, duration: 1.5 })
        .to(decor10, { scale: zoomDepart, duration: 2.5 })
        .to(el10.foret, { y: foretHauteY, duration: 2.5 }, '<');

      el10.nuages.forEach((nuage, i) => {
        tl.to(nuage, { ...configNuages[i], duration: 2.5 }, '<');
      });

      // Transition en fondu (opacity) vers la scène 11
      tl.to(scene11, { opacity: 1, duration: 1.5 })

        // --- SCÈNE 11 : L'incendie de la structure ---
        .to(decor11, { scale: 1, duration: 3 })
        .to(el11.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el11.foret, { y: 0, duration: 3 }, '<')
        .to(el11.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 2 })
        .to(el11.carte, { x: '120vw', opacity: 0, duration: 1.5 })
        .to(decor11, { scale: zoomDepart, duration: 2.5 })
        .to(el11.foret, { y: foretHauteY, duration: 2.5 }, '<');

      el11.nuages.forEach((nuage, i) => {
        tl.to(nuage, { ...configNuages[i], duration: 2.5 }, '<');
      });

      // Transition en fondu (opacity) vers la scène 12
      tl.to(scene12, { opacity: 1, duration: 1.5 })

        // --- SCÈNE 12 : La Biosphère d'aujourd'hui (jour -> nuit illuminée) ---
        .to(decor12, { scale: 1, duration: 3 })
        .to(el12.nuages, { x: 0, y: 0, scale: 1, duration: 3 }, '<')
        .to(el12.foret, { y: 0, duration: 3 }, '<')
        .to(el12.carte, { x: 0, opacity: 1, duration: 1.5 })
        .to({}, { duration: 2 })

        // Passage à la nuit : ciel nocturne + Biosphère illuminée
        .to(fondNocturne12, { opacity: 1, duration: 2 })
        .to(biosphereNormale12, { opacity: 0, duration: 2 }, '<')
        .to(biosphereIlluminee12, { opacity: 1, duration: 2 }, '<')
        .to({}, { duration: 2 })
        .to(el12.carte, { x: '-120vw', opacity: 0, duration: 1.5 });

      // Nettoyage propre si la taille d'écran change ou si prefers-reduced-motion est activé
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
          if (conteneurBiosphere.parentNode) {
            conteneurBiosphere.parentNode.insertBefore(
              scene,
              conteneurBiosphere,
            );
          }
        });
        fondNocturne12.remove();
        conteneurBiosphere.remove();
      };
    },
  );
}
