(() => {
  const hero = document.querySelector('[data-cloud-preview]');
  if (!hero) return;

  const input = hero.querySelector('#cloud-brand');
  const labels = hero.querySelectorAll('[data-cloud-name]');

  input.addEventListener('input', () => {
    const name = input.value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    labels.forEach(label => { label.textContent = name || 'tuempresa'; });
  });
})();
