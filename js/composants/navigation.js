// FICHIER navigation.js (FICHIER INDIVIDUEL - COMPOSANT): 
// RESPONSABLE(S): Christian Mendoza

// Création du composant Vue pour la navigation.
export function createNavigation(chapters) {
    return Vue.createApp({
        data() {
            return {
                chapters: chapters,
                // Le premier chapitre de la liste est actif au départ.
                activeChapterIndex: 0,
            };
        },

        // Méthodes du composant Vue.
        methods: {
            goTo(id) {
                // Verification si l’utilisateur préfère réduire les mouvements.
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

                // Faire défiler la page jusqu’au chapitre choisi.
                document.getElementById(id).scrollIntoView({
                    behavior: reduced ? "auto" : "smooth",
                });
            },

            // Cette méthode est appelée à chaque défilement de la page.
            updateActive() {
                // Le milieu de l’écran sert de point de référence pour changer le chapitre actif.
                const middle = window.innerHeight / 2;

                this.chapters.forEach((chapter, index) => {
                    const section = document.getElementById(chapter.id);

                    // Le dernier chapitre dont le haut a atteint ce point de référence devient actif.
                    if (section.getBoundingClientRect().top <= middle) {
                        this.activeChapterIndex = index;
                    }
                });
            },
        },

        mounted() {
            // Pendant le défilement, le navigateur appelle UpdateActive, qui va mettre à jour activeChapterIndex.
            window.addEventListener("scroll", this.updateActive);
            // Et une première fois tout de suite : Sinon ActiveChapterIndex est toujours 0 au début.
            this.updateActive();
        },
    }).mount("#navigation");
}