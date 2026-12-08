(() => {
  const demo = document.querySelector('.service-intro-art .redesign-demo');
  if (!demo || !window.Motion?.animate || !('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const after = demo.querySelector('.redesign-after');
  const scan = demo.querySelector('.redesign-scan');
  const progress = demo.querySelector('.redesign-progress i');
  const headline = demo.querySelector('.redesign-new-hero b');
  const cards = [...demo.querySelectorAll('.redesign-new-cards span')];
  const animations = new Set();
  let playing = false;
  let version = 0;
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const current = id => playing && id === version && !document.hidden && !reduced.matches;
  const animate = (target, values, options) => {
    const control = Motion.animate(target, values, options);
    animations.add(control);
    control.then(() => animations.delete(control), () => animations.delete(control));
    return control;
  };

  function showFinal() {
    after.style.clipPath = 'inset(0 0% 0 0)';
    scan.style.left = '100%';
    progress.style.transform = 'scaleX(1)';
  }

  async function play(id) {
    while (current(id)) {
      after.style.clipPath = 'inset(0 100% 0 0)';
      scan.style.left = '0%';
      progress.style.transform = 'scaleX(0)';
      await wait(650);
      if (!current(id)) break;
      animate(after, { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'] }, { duration: 2.5, ease: [0.37, 0, 0.2, 1] });
      animate(scan, { left: ['0%', '100%'] }, { duration: 2.5, ease: [0.37, 0, 0.2, 1] });
      animate(progress, { scaleX: [0, 1] }, { duration: 2.5, ease: [0.37, 0, 0.2, 1] });
      await wait(2550);
      if (!current(id)) break;
      animate(headline, { opacity: [.7, 1], y: [5, 0] }, { duration: .45 });
      cards.forEach((card, index) => animate(card, { opacity: [.6, 1], y: [6, 0] }, { duration: .4, delay: index * .12 }));
      await wait(3300);
    }
  }

  function stop() {
    playing = false;
    version++;
    animations.forEach(animation => animation.cancel());
    animations.clear();
    showFinal();
  }

  if (reduced.matches) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !document.hidden && !reduced.matches) {
      if (!playing) { playing = true; play(++version); }
    } else if (playing) stop();
  }, { threshold: .25 });
  observer.observe(demo);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (demo.getBoundingClientRect().top < innerHeight && demo.getBoundingClientRect().bottom > 0 && !reduced.matches) {
      playing = true;
      play(++version);
    }
  });
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); });
  addEventListener('pagehide', stop);
})();
