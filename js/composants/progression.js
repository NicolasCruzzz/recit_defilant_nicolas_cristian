// FICHIER progression.js (FICHIER INDIVIDUEL - COMPOSANT):
// RESPONSABLE(S): Nicolas cruz

// Création du composant Vue pour la barre de progression.
export function createProgressBar() {
  return Vue.createApp({
    data() {
      return {
        // // La barre commence à 0 avant le premier calcul.
        progress: 0,
      };
    },

    // Méthodes du composant Vue.
    methods: {
      updateProgress() {
        // La distance maximale correspond à la hauteur de la page moins celle de l’écran.
        const max = document.documentElement.scrollHeight - window.innerHeight;
        // Calcule de la proportion parcourue. Elle vaut 0 si la page ne peut pas défiler.
        this.progress = max > 0 ? window.scrollY / max : 0;
        console.log(this.progress);
      },
    },

    // Montage du composant Vue.
    mounted() {
      // Recalcule de la progression à chaque défilement et une première fois au chargement.
      window.addEventListener('scroll', this.updateProgress);
      this.updateProgress();
    },
  }).mount('#barre-progression');
}
