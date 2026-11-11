// Responsable du chapitre 4 (js): Nicolas Cruz

window.addEventListener('DOMContentLoaded', () => {
  gsap.from('#ch-04 h2', {
    opacity: 0,
    x: -100,
    duration: 1.2,
    ease: 'power3.out',
  });
});
