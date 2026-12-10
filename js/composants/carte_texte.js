// FICHIER carte_texte.js (FICHIER COMMUN - COMPOSANT): 
// RESPONSABLE(S): Christian Mendoza


// main.js appelle cette fonction avec les données de la carte et l’identifiant de la scène.
export function creerCarteTexte(carte, idScene) {
  // Créer le titre de la carte à partir du champ titre dans le JSON.
  const titre = document.createElement("h3");
  titre.textContent = carte.titre;

  // Créer le sous-titre et lui donner un identifiant propre à sa scène.
  // Par exemple, contenu_scene_1 devient contenu_scene_1-titre.
  const sousTitre = document.createElement("h4");
  sousTitre.id = `${idScene}-titre`;
  sousTitre.textContent = carte.sousTitre;

  // Mettre la description du JSON dans un paragraphe.
  const description = document.createElement("p");
  description.textContent = carte.description;

  // outerHTML récupère chaque balise avec son texte et ses attributs.
  // La classe carte-texte permet au CSS de cibler la carte et son contenu.
  // La fonction retourne le HTML complet, que main.js insère dans la scène.
  return `
    <div class="carte-texte">
      ${titre.outerHTML}
      ${sousTitre.outerHTML}
      ${description.outerHTML}
    </div>
  `;
}