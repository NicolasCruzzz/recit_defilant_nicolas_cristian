// Responsables du fichier main.js (commun): Christian Mendoza et Nicolas Cruz 

// Importation de la carte modale.
import CarteModale from "./composants/carte_modale.js";

// Importation des quatre fonds.
import {
  FondChaleureux,
  FondDoux,
  FondLumineux,
  FondSouterrain,
} from "./composants/fonds.js";

const { createApp } = Vue;

// Création de l’application Vue.
createApp({
  components: {
    CarteModale,
    FondChaleureux,
    FondDoux,
    FondLumineux,
    FondSouterrain,
  },

  // Données du fichier JSON.
  data() {
    return {
      chapitres: [],
    };
  },

  // Chargement du fichier JSON.
  async mounted() {
    try {
        // Charger le fichier JSON.
      const reponse = await fetch("./data/data.json");

      // Vérifier si la réponse est correcte.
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
