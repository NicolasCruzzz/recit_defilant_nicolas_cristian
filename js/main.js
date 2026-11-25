// Responsables du fichier main.js (commun): Christian Mendoza et Nicolas Cruz 

// Importation de la carte modale.
import CarteModale from "./composants/carte_modale.js";
// Importation de la fonction d'animation du chapitre 1.
import { animerChapitre1 } from "./chapitres/chapitre1.js";

// On importe les quatre fonds des scènes.
import {
  FondChaleureux,
  FondDoux,
  FondLumineux,
  FondSouterrain,
} from "./composants/fonds.js";

const { createApp } = Vue;

// Création de l’application Vue. Je déclare les composants utilisés dans le HTML.
createApp({
  components: {
    CarteModale,
    FondChaleureux,
    FondDoux,
    FondLumineux,
    FondSouterrain,
  },

  // Données du fichier JSON. La liste des chapitres est vide avant de charger le JSON.
  data() {
    return {
      chapitres: [],
    };
  },

  // Chargement du fichier JSON. On charge les données après le montage de Vue.
  async mounted() {
    try {
      // Charger le fichier JSON.
      const reponse = await fetch("./data/data.json");

      // On vérifie que le fichier a bien été trouvé.
      if (!reponse.ok) {
        throw new Error("Impossible de charger le fichier JSON.");
      }

      // Vue utilise ces données pour afficher les scènes.
      this.chapitres = await reponse.json();
    } catch (erreur) {
      console.error("Erreur de chargement :", erreur);
    }

    // On attend que Vue ait ajouté les scènes à la page.
    await this.$nextTick();

    // On enregistre ScrollTrigger avant de lancer le chapitre 1.
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      await animerChapitre1();
    }
  },
}).mount("#app");
