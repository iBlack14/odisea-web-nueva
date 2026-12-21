(() => {
  const root = document.querySelector('[data-floating-contact]');
  if (!root || root.dataset.contactReady === 'true') return;
  const init = () => {
    if (root.dataset.contactReady === 'true') return;
    const toggle = root.querySelector('[data-floating-toggle]');
    const closeButton = root.querySelector('[data-floating-close]');
    const panel = root.querySelector('.floating-contact-panel');
    if (!toggle || !panel) return;
    root.dataset.contactReady = 'true';

    const english = (document.documentElement.lang || '').startsWith('en');
    const openLabel = toggle.getAttribute('aria-label');
    const closeLabel = english ? 'Close contact window' : 'Cerrar ventana de contacto';
    // moveFocus = false en la apertura automática: no debe robar el foco
    // (cerraba el menú de Servicios o interrumpía a quien escribe en un formulario).
    const setOpen = (open, moveFocus = false) => {
      root.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? closeLabel : openLabel);
      panel.setAttribute('aria-hidden', String(!open));
      panel.inert = !open;
      if (moveFocus) toggle.focus({ preventScroll: true });
    };

    toggle.addEventListener('click', () => setOpen(!root.classList.contains('is-open'), true));
    closeButton?.addEventListener('click', () => {
      root.dataset.contactDismissed = 'true';
      setOpen(false, true);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && root.classList.contains('is-open')) setOpen(false, true);
    });
    document.addEventListener('click', (event) => {
      if (root.classList.contains('is-open') && !root.contains(event.target)) setOpen(false);
    });
    if (!root.hasAttribute('data-contact-manual') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setTimeout(() => {
        const busy = document.querySelector('.services-mega.is-open, .mobile-menu.open')
          || (document.activeElement && document.activeElement.matches('input, textarea, select'));
        if (!busy && !root.dataset.contactDismissed && !root.classList.contains('is-open')) setOpen(true, false);
      }, 2000);
    }
    toggle.addEventListener('click', () => {
      if (root.classList.contains('is-open')) root.dataset.contactDismissed = 'true';
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
