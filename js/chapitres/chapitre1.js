// FICHIER chapitre1.js (FICHIER INDIVIDUEL): 
// CHAPITRE 1 : L'ORATOIRE SAINT-JOSEPH
// RESPONSABLE(S) : CHRISTIAN MENDOZA

// Fonction appelée par main.js lors de la création de la section du chapitre.
export function createMedia(chapter) {
  // Transforme chaque texte du chapitre en paragraphe HTML (vide s'il n'y en a pas).
  const paragraphs = chapter.texte.map((p) => `<p>${p}</p>`).join("");
  // Retourne le HTML des paragraphes du chapitre.
  return `${paragraphs}`;
}

// Fonction appelée par main.js une fois le HTML inséré dans la page.
// Prépare la structure des scènes pour les animations CSS (animation-timeline) sans modifier le fichier main.js.
export function animate(section, chapter) {
  // Récupère les 3 scènes du chapitre 1 (l'Oratoire Saint-Joseph).
  const scenes = section.querySelectorAll(".scene");

  scenes.forEach((scene) => {
    // Crée un conteneur qui permettra de zoomer toutes les images en même temps en CSS.
    const illustration = document.createElement("div");
    illustration.className = "scene-illustration";

    // Sélectionne uniquement les images directes de la scène et les déplace dans le conteneur.
    const images = scene.querySelectorAll(":scope > img");
    // Déplace chaque image dans le conteneur de la scène.
    images.forEach((img) => {
      illustration.appendChild(img);
    });

    // Insère le conteneur au début de la scène, avant la carte de texte.
    scene.prepend(illustration);
  });
}