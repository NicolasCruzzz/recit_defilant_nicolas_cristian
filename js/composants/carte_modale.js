/* Responsables du fichier carte_modale.js (commun): Christian Mendoza et Nicolas Cruz */

// Carte réutilisable qui reçoit les textes d’une scène.
export default {
  props: {
    contenu: {
      type: Object,
      required: true,
    },

    idTitre: {
      type: String,
      required: true,
    },
  },

  template: `
    <article class="carte-texte">
      <h2 class="carte-titre">
        {{ contenu.titre }}
      </h2>

      <h3
        :id="idTitre"
        class="carte-sous-titre"
      >
        {{ contenu.sousTitre }}
      </h3>

      <p class="carte-description">
        {{ contenu.description }}
      </p>
    </article>
  `,
};