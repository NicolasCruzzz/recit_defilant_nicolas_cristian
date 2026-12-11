// Fichier chapitre4.js (fichier individuel):
// Chapitre 4 : La Biosphère de Montréal
// Responsable(s) : Nicolas Cruz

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
  const scene12 = section.querySelector('#contenu_scene_12');
  if (!scene12) return;

  // Déclencher le fetch une seule fois quand le visiteur approche de la scène 12.
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        afficherDataviz(scene12);
        observer.unobserve(scene12);
      }
    },
    { rootMargin: '200px' },
  );

  observer.observe(scene12);
}
