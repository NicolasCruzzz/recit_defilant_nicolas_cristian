// Responsables du fichier main.js (commun): Christian Mendoza et Nicolas Cruz 

// Charger les données du fichier JSON et les afficher dans le HTML avec Vue.
const { createApp } = Vue;

createApp({
  data() {
    return {
      chapitres: [],
    };
  },

  async mounted() {
    try {
      // Charger le fichier JSON
      const reponse = await fetch("./data/data.json");

      if (!reponse.ok) {
        throw new Error("Impossible de charger le fichier JSON.");
      }

      // Donner les données à Vue
      this.chapitres = await reponse.json();
    } catch (erreur) {
      console.error("Erreur de chargement :", erreur);
    }
  },
}).mount("#app");
