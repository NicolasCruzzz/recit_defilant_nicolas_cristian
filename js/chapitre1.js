window.addEventListener('DOMContentLoaded', () => {
  gsap.from('#ch-01 h2', {
    opacity: 0,
    y: -50,
    duration: 1,
    ease: 'power2.out',
  });
});
