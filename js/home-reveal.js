/* Reveal section wrappers so card transforms remain available for tilt. */
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || motion.matches) return;
  const sections = document.querySelectorAll(
    '.landing-placements, .journey-intro, .journey-steps, .journey-path'
  );
  if (!sections.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add('home-reveal-visible');
      observer.unobserve(target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  sections.forEach((section) => {
    // Leave the content already in view visible on initial load.
    if (section.getBoundingClientRect().top < window.innerHeight) return;
    section.classList.add('home-reveal-pending');
    observer.observe(section);
  });
  const showAll = () => {
    if (!motion.matches) return;
    observer.disconnect();
    sections.forEach((section) => section.classList.remove('home-reveal-pending', 'home-reveal-visible'));
  };
  if (motion.addEventListener) motion.addEventListener('change', showAll);
})();
