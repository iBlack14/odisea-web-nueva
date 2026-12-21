// Source for /servicios/. Regenerated through build.js.
const { details, mockup } = require('./service-mockups');
const { startingPrice } = require('./agency-pages');

const priceLine = slug => {
  const from = startingPrice(slug);
  if (!from) return '';
  const unit = from.unit.replace(/·?\s*desde\s*·?/g, '').replace(/^desde$/, '').trim();
  return `<p class="cat-card-price">Desde <b>S/ ${from.amount}</b>${unit ? ` ${unit}` : ''}</p>`;
};

module.exports = function renderCatalog(data, icon) {
  return `<main>
    <section class="cat-hero"><div class="container cat-hero-grid">
      <div class="cat-hero-copy"><span class="cat-eyebrow"><i></i> TECNOLOGÍA QUE IMPULSA TU NEGOCIO</span><h1>Tu siguiente paso<br>digital empieza <em>aquí.</em></h1><p>Diseñamos experiencias web, conectamos tus procesos y construimos la infraestructura que tu negocio necesita para crecer.</p><div class="cat-hero-actions"><a class="btn btn-primary" href="#catalogo">Explorar servicios ${icon('arrowRight')}</a><a class="cat-text-link" href="../contacto/">Conversemos sobre tu idea ↗</a></div><div class="cat-hero-note"><span>${icon('code')} Diseño y desarrollo</span><span>${icon('layers')} Plataformas</span><span>${icon('globe')} Cloud</span></div></div>
      <div class="cat-hero-visual">${mockup('overview', icon)}<span class="cat-preview-note">Vista ilustrativa</span></div>
    </div></section>
    <div class="cat-summary"><div class="container"><span><b>${data.services.length}</b> servicios especializados</span><span><b>${data.categories.length}</b> áreas de experiencia</span><span>${icon('layers')} Soluciones que trabajan juntas</span><span>${icon('globe')} Perú y Latinoamérica</span></div></div>
    <section class="cat-catalog section" id="catalogo"><div class="container">
      <div class="cat-section-heading"><div><span class="cat-eyebrow">ENCUENTRA TU SOLUCIÓN</span><h2>Una necesidad. Muchas posibilidades.</h2></div><p>Empieza por lo que necesitas hoy.<br>Nosotros te ayudamos a conectar lo que sigue.</p></div>
      <div class="cat-filter-panel"><div class="filter-tabs" role="group" aria-label="Filtrar servicios por área"><button type="button" class="filter-btn active" data-filter="all" aria-pressed="true">Todos <span>${data.services.length}</span></button>${data.categories.map(c => `<button type="button" class="filter-btn" data-filter="${c.id}" aria-pressed="false">${c.name} <span>${data.services.filter(s => s.category === c.id).length}</span></button>`).join('')}</div><p class="cat-result-count" aria-live="polite">Mostrando los ${data.services.length} servicios</p></div>
      <div class="services-grid" id="services-grid-container">${data.services.map(s => {
        const d = details[s.slug] || [s.name, 'dashboard', 'Solución a medida', 'Asesoría técnica'];
        return `<article class="service-card cat-card" data-category="${s.category}">
          <a href="./${s.slug}/" class="cat-card-preview" aria-label="Conocer ${d[0]}">${mockup(d[1], icon)}<span class="cat-preview-arrow" aria-hidden="true">↗</span></a>
          <div class="cat-card-content"><div class="cat-card-meta"><span>${s.categoryName}</span></div><h3><a href="./${s.slug}/">${d[0]}</a></h3><p>${s.shortDesc}</p>${priceLine(s.slug)}<div class="cat-card-tags"><span>${d[2]}</span><span>${d[3]}</span></div><a href="./${s.slug}/" class="cat-card-link">Explorar servicio ${icon('arrowRight')}</a></div>
        </article>`;
      }).join('')}</div>
    </div></section>
    <section class="cat-journey"><div class="container"><div class="cat-journey-heading"><span class="cat-eyebrow">ASÍ EMPEZAMOS</span><h2>De tu idea a una solución en marcha.</h2><p>Un camino claro, con acompañamiento en cada paso.</p></div><ol class="cat-journey-steps"><li><span class="cat-step-number">01</span><div><small>PRIMER CONTACTO</small><h3>Cuéntanos tu proyecto</h3><p>Conversamos sobre lo que necesitas, tus objetivos y las herramientas que ya utilizas.</p><span class="cat-step-output">Punto de partida definido</span></div></li><li><span class="cat-step-number">02</span><div><small>PROPUESTA A TU MEDIDA</small><h3>Definimos el plan contigo</h3><p>Recibes una propuesta con el alcance, las etapas y la inversión para tomar una decisión informada.</p><span class="cat-step-output">Alcance y propuesta claros</span></div></li><li><span class="cat-step-number">03</span><div><small>IMPLEMENTACIÓN Y ENTREGA</small><h3>Hacemos realidad tu solución</h3><p>Desarrollamos, probamos y te orientamos para que puedas utilizar tu nueva herramienta.</p><span class="cat-step-output">Tu proyecto listo para usar</span></div></li></ol></div></section>
    <section class="cat-next-step"><div class="container"><div><span class="cat-eyebrow">EL SIGUIENTE PASO ES CONVERSAR</span><h2>¿Qué quieres construir?</h2><p>Si aún no sabes qué servicio elegir, te ayudamos a encontrar el punto de partida.</p></div><div class="cat-next-actions"><a class="btn btn-whatsapp" href="#" data-whatsapp="Hola, OdiseaCloud. Quiero conversar sobre mi proyecto y elegir los servicios adecuados.">${icon('whatsapp')} Conversar por WhatsApp</a><a href="../contacto/">Prefiero enviar los detalles de mi proyecto →</a></div></div></section>
  </main>`;
};
