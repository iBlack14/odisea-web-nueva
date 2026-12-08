(() => {
  const visual = document.querySelector('.mail-hero-visual');
  const panel = visual?.querySelector('.mail-compose');
  const row = visual?.querySelector('.inbox-row.unread');
  if (!panel || !row || !window.Motion?.animate || !('IntersectionObserver' in window)) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  const fields = {
    to: panel.querySelector('[data-type="to"]'),
    subject: panel.querySelector('[data-type="subject"]'),
    body: panel.querySelector('[data-type="body"]')
  };
  let active = false;
  let cycle = 0;
  let panelAnimation;
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const current = id => active && id === cycle && !reduced.matches && !document.hidden;

  async function type(element, value, id) {
    for (const character of value) {
      if (!current(id)) return;
      element.textContent += character;
      await pause(character === ' ' ? 45 : 68);
    }
  }

  async function play(id) {
    while (current(id)) {
      Object.values(fields).forEach(field => { field.textContent = ''; });
      panel.hidden = false;
      panelAnimation = Motion.animate(panel, { opacity: [0, 1], y: [12, 0] }, { duration: .35, ease: 'easeOut' });
      await pause(450);
      await type(fields.to, 'cliente@empresa.com', id);
      await pause(260);
      await type(fields.subject, 'Tu propuesta está lista', id);
      await pause(350);
      await type(fields.body, 'Hola, te compartimos la propuesta para tu proyecto.', id);
      if (!current(id)) break;
      await pause(650);
      panelAnimation = Motion.animate(panel, { opacity: [1, 0], y: [0, -8] }, { duration: .32, ease: 'easeIn' });
      await pause(350);
      if (!current(id)) break;
      panel.hidden = true;
      Motion.animate(row, { backgroundColor: ['#dff5e9', '#f7faff'] }, { duration: 1.3 });
      Motion.animate(row.querySelector('.status'), { scale: [1.12, 1] }, { type: 'spring', stiffness: 260, damping: 20 });
      visual.querySelectorAll('.dmarc-card .item').forEach((item, index) => {
        Motion.animate(item, { opacity: [.55, 1], scale: [.94, 1] }, { duration: .45, delay: index * .14 });
      });
      await pause(4400);
    }
  }

  function stop() {
    active = false;
    cycle++;
    panelAnimation?.cancel();
    panel.hidden = true;
    panel.style.opacity = '';
    panel.style.transform = '';
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !document.hidden && !reduced.matches) {
      if (!active) { active = true; play(++cycle); }
    } else stop();
  }, { threshold: .3 });
  observer.observe(visual);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (visual.getBoundingClientRect().top < innerHeight && visual.getBoundingClientRect().bottom > 0 && !reduced.matches) {
      active = true;
      play(++cycle);
    }
  });
  reduced.addEventListener('change', () => { if (reduced.matches) stop(); });
})();
