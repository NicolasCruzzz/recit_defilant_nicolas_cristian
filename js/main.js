// Responsables du fichier main.js (commun): Christian Mendoza et Nicolas Cruz 

// Importer le composant des cartes.
import CarteModale from "./composants/carte_modale.js";

const { createApp } = Vue;

// Charger le JSON et afficher les chapitres avec Vue.
createApp({
  // Rendre le composant disponible dans le HTML.
  components: {
    CarteModale,
  },

  data() {
    return {
      chapitres: [],
    };
  },

  async mounted() {
    try {
      // Charger le fichier JSON.
      const reponse = await fetch("./data/data.json");

      if (!reponse.ok) {
        throw new Error("Impossible de charger le fichier JSON.");
      }

      // Donner les données à Vue.
      this.chapitres = await reponse.json();
    } catch (erreur) {
      console.error("Erreur de chargement :", erreur);
    }
  },
}).mount("#app");
