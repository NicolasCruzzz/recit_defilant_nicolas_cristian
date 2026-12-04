// Fichier main.js (fichier commun):
// Responsable(s): Christian Mendoza et Nicolas Cruz

// Le fichier main.js est le point d’entrée du récit défilant.

// Chaque module donne accès aux fonctions createMedia() et animate() du chapitre.
import * as chapitre1 from './chapitres/chapitre1.js';
import * as chapitre2 from './chapitres/chapitre2.js';
import * as chapitre3 from './chapitres/chapitre3.js';
import * as chapitre4 from './chapitres/chapitre4.js';
import * as chapitre5 from './chapitres/chapitre5.js';
import * as chapitre6 from './chapitres/chapitre6.js';

// La fonction createNavigation() est utilisée pour créer la navigation du récit.
import { createNavigation } from './composants/navigation.js';

// La fonction createProgressBar() est utilisée pour créer la barre de progression du récit.
import { createProgressBar } from './composants/progression.js';

// La fonction creerCarteTexte() est utilisée par les modules pour créer des cartes de texte.
import { creerCarteTexte } from './composants/carte_texte.js';

// Les modules suivent le même ordre que les chapitres dans data.json.
// On utilise leur indice pour associer chaque chapitre à son module.
const modulesChapitres = [
  chapitre1,
  chapitre2,
  chapitre3,
  chapitre4,
  chapitre5,
  chapitre6,
];

// Étape 1 — Charger les données du récit.
async function loadChapters() {
  const reponse = await fetch('./data/data.json');

  // fetch() peut recevoir une réponse d’erreur, comme un 404.
  // Si ça arrive, on arrête le chargement et on indique le code HTTP.
  if (!reponse.ok) {
    throw new Error(
      `Impossible de charger data/data.json (${reponse.status}).`,
    );
  }

  // Convertir le JSON reçu en tableau JavaScript.
  const chapitres = await reponse.json();
  return chapitres;
}

// Étapes 3 et 5 — Préparer le HTML d’un chapitre avec son titre et son contenu.
function createChapter(chapitre, moduleChapitre) {
  // Le premier map() parcourt les scènes du chapitre.
  const scenes = chapitre.scenes
    .map((scene) => {
      // Le deuxième map() crée une balise <img> pour chaque image de la scène.
      const images = scene.images
        .map((image) => {
          const balise = document.createElement('img');
          balise.src = image.src;
          balise.alt = image.alt;

          // L’identifiant de l’image devient une classe pour la cibler en CSS.
          // Par exemple : #contenu_scene_1 .petite_chapelle
          balise.className = image.id;

          // outerHTML récupère le HTML de la balise qu’on vient de créer.
          return balise.outerHTML;
        })
        .join(''); // Regrouper les balises <img> dans une seule chaîne.

      // Créer une carte pour chaque scène du chapitre 1.
      const carte =
        chapitre.numero === 1 ||
        chapitre.numero === 2 ||
        chapitre.numero === 3 ||
        chapitre.numero === 4 ||
        chapitre.numero === 5 ||
        chapitre.numero === 6
          ? creerCarteTexte(scene.carte_texte, scene.id)
          : '';

      // Placer les images et la carte à l’intérieur de la même scène.
      return `
            <section class="scene" id="${scene.id}">
                ${images}
                ${carte}
            </section>
        `;
    })
    .join(''); // Regrouper toutes les sections de scène du chapitre.
  // La copie garde les données du chapitre et fournit un tableau vide
  // si texte est absent. Le map() du gabarit peut donc s’exécuter.
  const contenuDuChapitre = moduleChapitre.createMedia({
    ...chapitre,
    texte: chapitre.texte ?? [],
  });

  return `
        <section class="chapitre" id="${chapitre.id}">
            <h2>${chapitre.titre}</h2>
            ${contenuDuChapitre}
            ${scenes}
        </section>
    `;
}

async function init() {
  // Attendre le chargement du JSON avant de construire la page.
  const chapitres = await loadChapters();
  console.table(chapitres);

  // Étape 2 — Vérifier le numéro et le titre des chapitres dans la console.
  chapitres.forEach((chapitre) => {
    console.log(`Chapitre ${chapitre.numero} — ${chapitre.titre}`);
  });

  // Étape 4 — Créer le HTML de chaque chapitre avec son module.
  // join("") assemble le résultat et innerHTML l’insère dans <main id="recit">.
  const recit = document.querySelector('#recit');
  recit.innerHTML = chapitres
    .map((chapitre, indice) =>
      createChapter(chapitre, modulesChapitres[indice]),
    )
    .join('');

  // Étape 6 — Retrouver chaque section maintenant qu’elle existe dans la page.
  // animate() reçoit la section HTML et les données du chapitre correspondant.
  chapitres.forEach((chapitre, indice) => {
    const section = document.getElementById(chapitre.id);
    modulesChapitres[indice].animate(section, chapitre);
  });

  // Recalculer les repères de défilement une fois le récit inséré.
  ScrollTrigger.refresh();

  // on recupère les sections des chapitres après leur insertion dans le récit.
  const chaptersNodeList = recit.querySelectorAll('.chapitre');
  // On affiche la liste des sections dans la console.
  console.log(chaptersNodeList);

  // On met en place les données du menu avec l’identifiant et le titre de chaque chapitre.
  const chaptersArr = Array.from(chaptersNodeList).map((section) => ({
    id: section.id,
    titre: section.querySelector('h2').textContent,
  }));
  // On affiche les données du menu dans la console.
  console.log(chaptersArr);

  // On démarre les deux composants Vue et je les rends accessibles dans la console.
  window.nav = createNavigation(chaptersArr);
  window.progress = createProgressBar(chaptersArr);
}

// Lancer le chargement et la construction du récit.
init();
