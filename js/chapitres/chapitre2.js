// Fichier chapitre2.js (fichier individuel).
// Chapitre 2 : Le métro de mtl.
// Scènes : 4, 5 et 6.
// Responsable(s) : Christian Mendoza.

// Appelée par main.js pendant que je crée la section.
// Cette fonction transforme chaque texte du chapitre 2 en paragraphe HTML.
export function createMedia(chapter) {
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");
  return `${paragraphs}`;
}

// Appelée par main.js une fois que le HTML est chargé dans la page.
// section : l'élément <section> du chapitre 2.
export function animate(section, chapter) {
  // Active le plugin ScrollTrigger de GSAP pour les animations liées au défilement.
  gsap.registerPlugin(ScrollTrigger);

  // Permet de chercher uniquement les éléments à l'intérieur de la section du chapitre 2.
  const q = gsap.utils.selector(section);
  // Permet de gérer les préférences d'accessibilité pour les animations (préférences de mouvement réduit).
  const mm = gsap.matchMedia();

  // Accessibilité : si l'utilisateur a activé le mouvement réduit, on ne joue pas les animations et on s'assure que les cartes de texte restent visibles (notamment sur mobile où le CSS les met à opacity: 0).
  mm.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set(q(".carte-texte"), { opacity: 1 });
  });

  // Toutes les animations GSAP sont créées uniquement si le visiteur accepte le mouvement.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Je sélectionne les scènes 4, 5 et 6 dans la section du chapitre 2.
    const scene4 = section.querySelector("#contenu_scene_4");
    const scene5 = section.querySelector("#contenu_scene_5");
    const scene6 = section.querySelector("#contenu_scene_6");

    // Sécurité : si une scène est manquante dans le HTML, on arrête la fonction et on ne lance pas les animations.
    if (!scene4 || !scene5 || !scene6) return;

    // MISE EN PLACE DE LA RANGÉE HORIZONTALE (SCÈNE 4 vers SCÈNE 5)
    // Je place la scène 5 à droite de la scène 4 sans modifier le HTML/CSS.

    // Créer un conteneur horizontal pour les scènes 4 et 5.
    const conteneurHorizontal = document.createElement("div");
    conteneurHorizontal.className = "conteneur-horizontal-ch2";

    // Création de la rangée horizontale pour faire défiler les scènes 4 et 5.
    const pisteHorizontale = document.createElement("div");
    pisteHorizontale.className = "piste-horizontale-ch2";

    // J'insère le conteneur avant la scène 4, puis je glisse les scènes 4 et 5 à l'intérieur du conteneur horizontal.
    scene4.parentNode.insertBefore(conteneurHorizontal, scene4);
    conteneurHorizontal.appendChild(pisteHorizontale);
    pisteHorizontale.appendChild(scene4);
    pisteHorizontale.appendChild(scene5);

    // Fenêtre fixe de la taille de l'écran qui masque ce qui dépasse.
    gsap.set(conteneurHorizontal, {
      width: "100%",
      height: "100vh",
      overflow: "hidden",
      position: "relative",
    });

    // La rangée horizontale de 200% de largeur pour aligner les scènes 4 et 5 côte à côte.
    gsap.set(pisteHorizontale, {
      display: "flex",
      width: "200%",
      height: "100%",
    });

    // Chaque scène prend la moitié (50%) de la largeur de la rangée horizontale (donc 100% de la largeur de la scène ou de l'écran).
    gsap.set([scene4, scene5], {
      width: "50%",
      height: "100%",
      flexShrink: 0,
      position: "relative",
      overflow: "hidden",
    });

    // SÉLECTION DES ÉLÉMENTS OU IMAGES (DANS CHAQUE SCÈNE)

    // SCÈNE 4 : tunnel, rails, machine, disque, 14 roues et carte de texte.
    const tunnel4 = scene4.querySelector(".tunnel_metro_construction_scene_4");
    const rails4 = scene4.querySelectorAll('[class*="rails_metro_"]');
    const machine4 = scene4.querySelector(".machine_tunnel");
    const disque4 = scene4.querySelector(".disque_machine");
    const roues4 = scene4.querySelectorAll('[class*="roue_machine_"]');
    const carte4 = scene4.querySelector(".carte-texte");

    // Je crée des tableaux pour déplacer plusieurs éléments pour chaque scène en même temps.
    const ensembleTunnel4 = [tunnel4, ...rails4];
    const ensembleMachine4 = [machine4, disque4, ...roues4];

    // SCÈNE 5 : Le wagon MR-63, ses 4 roues et la carte de texte.
    const wagon5 = scene5.querySelector(".wagon_mr_63");
    const roues5 = scene5.querySelectorAll('[class*="roue_wagon_mr_63_"]');
    const carte5 = scene5.querySelector(".carte-texte");
    const ensembleWagon5 = [wagon5, ...roues5];

    // SCÈNE 6 : Le wagon AZUR, ses 4 roues et la carte de texte.
    const wagon6 = scene6.querySelector(".wagon_azur");
    const roues6 = scene6.querySelectorAll('[class*="roue_wagon_azur_"]');
    const carte6 = scene6.querySelector(".carte-texte");
    const ensembleWagon6 = [wagon6, ...roues6];

    // ÉTATS INITIAUX (AVANT LE DÉFILEMENT/SCROLL).

    // SCÈNE 4 : L'image du Tunnel, les images de rails et l'image de la machine cachées complètement à gauche.
    gsap.set([...ensembleTunnel4, ...ensembleMachine4], { x: "-160vw" });

    // Là, je rétablis les décalages CSS (translate) de la machine, du disque et des roues pour GSAP
    gsap.set(machine4, { xPercent: -50 });
    gsap.set(disque4, { xPercent: -50, yPercent: 0 });
    gsap.set(
      scene4.querySelectorAll(
        ".roue_machine_1_scene_4, .roue_machine_2_scene_4, .roue_machine_3_scene_4"
      ),
      { xPercent: -51, yPercent: 60 }
    );
    gsap.set(
      scene4.querySelectorAll(
        ".roue_machine_4_scene_4, .roue_machine_5_scene_4, .roue_machine_6_scene_4, .roue_machine_7_scene_4, .roue_machine_8_scene_4, .roue_machine_9_scene_4"
      ),
      { xPercent: -50, yPercent: 50 }
    );
    gsap.set(
      scene4.querySelectorAll(
        ".roue_machine_10_scene_4, .roue_machine_11_scene_4, .roue_machine_12_scene_4, .roue_machine_13_scene_4, .roue_machine_14_scene_4"
      ),
      { xPercent: -50, yPercent: 55 }
    );

    // Je cache la carte de texte de la scène 4 à droite au départ
    gsap.set(carte4, { x: "120vw", opacity: 0 });

    // SCÈNE 5 : Le wagon MR-63 et la carte de texte complètement cachés à gauche
    gsap.set(ensembleWagon5, { x: "-150vw" });
    gsap.set(wagon5, { xPercent: -50 });
    gsap.set(roues5, { xPercent: -50, yPercent: 50 });
    gsap.set(carte5, { x: "-120vw", opacity: 0 });

    // SCÈNE 6 : Le wagon AZUR et la carte de texte complètement cachés à droite
    gsap.set(ensembleWagon6, { x: "150vw" });
    gsap.set(wagon6, { xPercent: -50 });
    gsap.set(roues6, { xPercent: -50, yPercent: 50 });
    gsap.set(carte6, { x: "120vw", opacity: 0 });

    // TIMELINE 1 : SCÈNE 4 + TRANSITION HORIZONTALE + SCÈNE 5.

    // Je crée une timeline pour les scènes 4 et 5 avec ScrollTrigger.
    const tl45 = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: conteneurHorizontal,
        start: "top top",
        // Espace de défilement total pour les scènes 4 et 5.
        end: "+=1000%",
        pin: true,
        scrub: 1,
        // Je mets "markers" en commentaire au cas où je voudrais déboguer le ScrollTrigger.
        // markers: true, 
      },
    });

    // SCÈNE 4.

    // Tremblement souterrain des roches (début de la scène 4).
    tl45
      .to(scene4, {
        backgroundPositionX: "6px",
        duration: 0.12,
        repeat: 7,
        yoyo: true,
      })

      // Arrivée du tunnel, des rails et de la machine depuis la gauche de la scène 4 (la machine avance dans le tunnel).
      .to(
        [...ensembleTunnel4, ...ensembleMachine4],
        {
          x: 0,
          duration: 3,
        },
        ">"
      )

      // Les roches continuent de trembler pendant le creusage de la machine dans le tunnel (tremblement plus rapide et plus intense).
      .to(
        scene4,
        {
          backgroundPositionX: "6px",
          duration: 0.15,
          repeat: 35,
          yoyo: true,
        },
        "<"
      )

      // Roues de la machine en rotation horaire pendant l'avancée dans le tunnel. 
      .to(
        roues4,
        {
          rotation: "+=720",
          duration: 3,
        },
        "<"
      )

      // Je fais une légère pulsation (scale) du disque ovale de la machine à creuser pendant l'avancée dans le tunnel.
      .to(
        disque4,
        {
          scale: 1.06,
          duration: 0.3,
          repeat: 9,
          yoyo: true,
        },
        "<"
      )

      // Le tunnel et les rails restent en place et la machine sort complètement à droite de la scène 4 (la machine disparaît à droite).
      .to(ensembleMachine4, {
        x: "120vw",
        duration: 2.5,
      })
      .to(
        roues4,
        {
          rotation: "+=720",
          duration: 2.5,
        },
        "<"
      )
      .to(
        disque4,
        {
          scale: 1.06,
          duration: 0.25,
          repeat: 9,
          yoyo: true,
        },
        "<"
      )

      // Dès que la machine est cachée à droite, la carte de texte apparaît depuis la droite (la machine est cachée et la carte est fixe).
      .to(carte4, {
        x: 0,
        opacity: 1,
        duration: 1.5,
      })

      // La machine réapparaît depuis la gauche jusqu'au centre de la scène 4 (la carte reste fixe).
      .fromTo(
        ensembleMachine4,
        { x: "-120vw" },
        { x: 0, duration: 2.5 }
      )
      .to(
        roues4,
        {
          rotation: "+=720",
          duration: 2.5,
        },
        "<"
      )
      .to(
        disque4,
        {
          scale: 1.06,
          duration: 0.25,
          repeat: 9,
          yoyo: true,
        },
        "<"
      )

      // Là je fais une petite pause de lecture (~2 secondes de défilement) pendant que la machine et la carte sont fixes
      .to({}, { duration: 2.5 })

      // Disparition de la carte de texte de la scène 4 vers la droite. 
      .to(carte4, {
        x: "120vw",
        opacity: 0,
        duration: 1.5,
      })

      // TRANSITION HORIZONTALE VERS LA SCÈNE 5
      .to(pisteHorizontale, {
        xPercent: -50,
        duration: 2.5,
      })

      // SCÈNE 5 (ROCHES ET TUNNEL STATIQUES).

      // Le wagon MR-63 se déplace de gauche à droite (sort complètement).
      .to(ensembleWagon5, {
        x: "150vw",
        duration: 3,
      })
      .to(
        roues5,
        {
          rotation: "+=1080",
          duration: 3,
        },
        "<"
      )

      // Dès que le wagon MR-63 est caché à droite, la carte de texte de la scène 5 apparaît depuis la gauche (la carte est fixe et le wagon est caché).
      .to(carte5, {
        x: 0,
        opacity: 1,
        duration: 1.5,
      })

      // Le wagon MR-63 réapparaît depuis la gauche jusqu'au centre (la carte reste fixe).
      .fromTo(
        ensembleWagon5,
        { x: "-150vw" },
        { x: 0, duration: 2.5 }
      )
      .to(
        roues5,
        {
          rotation: "+=720",
          duration: 2.5,
        },
        "<"
      )

      // Pause de lecture (~2 secondes de défilement) pendant que le wagon MR-63 et la carte sont fixes.
      .to({}, { duration: 2.5 })

      // Disparition de la carte de texte vers la gauche (le wagon MR-63 reste fixe au centre de la scène 5).
      .to(carte5, {
        x: "-120vw",
        opacity: 0,
        duration: 1.5,
      });

    // TIMELINE 2 : SCÈNE 6 (DÉFILEMENT VERTICAL VERS LE BAS DE LA SCÈNE 5 VERS LA SCÈNE 6, LES ROCHES ET TUNNEL STATIQUES).

    const tl6 = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scene6,
        start: "top top",
        // Espace de défilement dédié à la scène 6.
        end: "+=500%",
        pin: true,
        scrub: 1,
        // Je mets "markers" en commentaire au cas où je voudrais déboguer le ScrollTrigger.
        // markers: true, 
      },
    });

    // Premier passage du wagon AZUR de droite à gauche (le wagon AZUR sort complètement à gauche de la scène 6).
    tl6
      .to(ensembleWagon6, {
        x: "-150vw",
        duration: 3,
      })
      .to(
        roues6,
        {
          // Sens anti-horaire vers la gauche
          rotation: "-=1080",
          duration: 3,
        },
        "<"
      )

      // Dès que le wagon AZUR est caché à gauche, la carte de texte apparaît depuis la droite (la carte est fixe et le wagon est caché).
      .to(carte6, {
        x: 0,
        opacity: 1,
        duration: 1.5,
      })

      // Le wagon AZUR réapparaît depuis la droite jusqu'au centre (la carte de texte de la scène 6 reste fixe).
      .fromTo(
        ensembleWagon6,
        { x: "150vw" },
        { x: 0, duration: 2.5 }
      )
      .to(
        roues6,
        {
          rotation: "-=720",
          duration: 2.5,
        },
        "<"
      )

      // Pause de lecture (~2 secondes de défilement) pendant que le wagon AZUR et la carte de texte de la scène 6 sont fixes.
      .to({}, { duration: 2.5 })

      // Disparition de la carte de texte de la scène 6 vers la droite (le wagon AZUR reste fixe au centre de la scène 6).
      .to(carte6, {
        x: "120vw",
        opacity: 0,
        duration: 1.5,
      });

    // Remet les scènes 4 et 5 à leur place si les animations sont désactivées.
    return () => {
      if (conteneurHorizontal.parentNode) {
        conteneurHorizontal.parentNode.insertBefore(scene4, conteneurHorizontal);
        conteneurHorizontal.parentNode.insertBefore(scene5, conteneurHorizontal);
        conteneurHorizontal.remove();
      }
    };
  });
}