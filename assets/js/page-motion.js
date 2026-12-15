// Progressive enhancement: content stays visible if animations are unavailable.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window) || !window.Motion?.animate) return;
  const running = new Set();
  const reveal = (element, delay = 0) => {
    if (reduced.matches || !element.getClientRects().length) return;
    // Preserve transforms used by device mockups and floating illustrations.
    const transform = getComputedStyle(element).transform;
    const base = transform === 'none' ? '' : transform;
    const animation = Motion.animate(element, {
      opacity: [0, 1],
      transform: [`translateY(36px) ${base}`, `translateY(0) ${base}`]
    }, { duration: .9, delay: delay / 1000, ease: [.22, 1, .36, 1] });
    running.add(animation);
    animation.then(() => running.delete(animation), () => running.delete(animation));
  };
  const hero = document.querySelector('main > section:first-of-type') || document.querySelector('main > :first-child');
  // These pages already have dedicated hero entrance effects.
  const hasHeroMotion = document.body.matches('.home-page, .web-motion-page, .shop-page, .portfolio-page');
  if (hero && !hasHeroMotion) {
    const container = hero.querySelector('.container');
    const targets = [...hero.querySelectorAll('.service-intro-copy > *, .cat-hero-copy > *, .cat-hero-visual')];
    (targets.length ? targets : container ? [...container.children] : [...hero.children]).forEach((target, index) => reveal(target, Math.min(index, 5) * 110));
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const siblings = [...entry.target.parentElement.children];
      reveal(entry.target, Math.min(siblings.indexOf(entry.target), 3) * 65);
    });
  }, { threshold: .08 });
  // Avoid duplicating the dedicated animations on web, shop, and campus pages.
  if (!document.body.matches('.web-motion-page, .shop-page, .av-page')) {
    document.querySelectorAll('main > section:not(:first-of-type)').forEach(section => {
      const cards = [...section.querySelectorAll('.service-card, .feature-card, .workflow-card, .service-related-card, .service-price-card, .sector-card, .portfolio-card, .company-policy-card, .cat-journey-steps > li, .latam-project, .latam-steps > li')];
      if (cards.length) {
        const heading = section.querySelector('.section-header, .cat-section-heading, .cat-journey-heading, .latam-heading');
        if (heading) observer.observe(heading);
        cards.filter(card => !card.querySelector('[data-service-demo]')).forEach(card => observer.observe(card));
      } else {
        const content = section.querySelector('.container');
        if (content) observer.observe(content);
      }
    });
  }
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observer.disconnect();
    running.forEach(animation => animation.cancel());
    running.clear();
  });
  // Restoring browser history should never replay or leave an interrupted fade.
  addEventListener('pagehide', () => running.forEach(animation => animation.cancel()));
})();

(() => {
  const demos = [...document.querySelectorAll('[data-service-demo]')];
  if (!demos.length || !('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      target.classList.toggle('motion-in-view', isIntersecting && !document.hidden && !reduced.matches);
    });
  }, { threshold: .2 });

  document.querySelectorAll('.catalog-page .services-grid, .service-related-grid').forEach(grid => {
    if (!grid.querySelector('[data-service-demo]')) return;

    const section = grid.closest('section');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-motion-control';
    button.textContent = 'Pausar animaciones';
    button.addEventListener('click', () => {
      const paused = section.classList.toggle('cards-motion-paused');
      button.textContent = paused ? 'Reanudar animaciones' : 'Pausar animaciones';
    });
    grid.before(button);
  });

  function updateObservation() {
    observer.disconnect();
    demos.forEach(demo => {
      demo.classList.remove('motion-in-view');
      if (!document.hidden && !reduced.matches) observer.observe(demo);
    });
  }

  document.addEventListener('visibilitychange', updateObservation);
  reduced.addEventListener('change', updateObservation);
  updateObservation();
})();
