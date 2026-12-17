// Source for /portafolio/. Regenerated through build.js.

const caseOrder = [
  { id: 'transportes-huancas', theme: 'sky', index: '01', title: ['Transportes', 'Huancas'] },
  { id: 'tmarc', theme: 'blue', index: '02', title: ['TMARC', 'Académico'] },
  { id: 'ciard', theme: 'paper', index: '03', title: ['CIARD'] }
];

const solutions = [
  ['Aulas virtuales', 'Cursos, evaluaciones, videoclases y certificados con validación QR.', '../servicios/aulas-virtuales/'],
  ['Tiendas virtuales', 'Catálogo, carrito y cobros con Izipay, Yape y Plin.', '../servicios/tiendas-virtuales/'],
  ['Webs corporativas', 'Un sitio rápido que convierte visitas en cotizaciones.', '../servicios/desarrollo-web/'],
  ['Rediseño web', 'Nueva imagen y mejor velocidad, cuidando tu posicionamiento.', '../servicios/rediseno-web/']
];

const steps = [
  ['1', 'Conversamos', 'Entendemos tu necesidad, tu público y lo que debe lograr el proyecto.'],
  ['2', 'Proponemos', 'Alcance, plazo y precio por escrito antes de empezar.'],
  ['3', 'Construimos', 'Revisas avances reales antes de publicar.'],
  ['4', 'Acompañamos', 'Soporte y mantenimiento tras el lanzamiento.']
];

function renderCaseMedia(project) {
  const domain = new URL(project.url).hostname;
  const chips = project.features && project.features.length ? `
        <div class="pf-chips" aria-hidden="true">
          ${project.features.map(f => `<span>${f}</span>`).join('')}
        </div>` : '';
  const route = project.id === 'transportes-huancas' ? `
        <svg class="pf-route" viewBox="0 0 560 120" aria-hidden="true" focusable="false">
          <path class="pf-route-line" d="M28 88C120 12 232 132 320 62S470 24 532 52"/>
          <circle cx="28" cy="88" r="9"/><circle cx="320" cy="62" r="9"/><circle cx="532" cy="52" r="9"/>
          <text x="6" y="114">Chiclayo</text><text x="292" y="114">Piura</text><text x="468" y="98">Huarmaca</text>
        </svg>` : '';
  const mobile = project.mobilePreview ? `
        <div class="pf-phone" aria-hidden="true">
          <img src="..${project.mobilePreview.image}" width="${project.mobilePreview.width}" height="${project.mobilePreview.height}" alt="" loading="lazy" decoding="async">
        </div>` : '';

  return `<div class="pf-case-visual">${route}${chips}
        <div class="pf-browser">
          <div class="pf-browser-bar">
            <span class="pf-browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="pf-browser-url">${domain}</span>
          </div>
          <img src="..${project.image}" width="${project.imageWidth || 1440}" height="${project.imageHeight}" alt="${project.imageAlt}" loading="lazy" decoding="async">
        </div>${mobile}
      </div>`;
}

function renderPortfolioPage(data, renderHeader, renderFooter, renderHeadAnalytics) {
  const cases = caseOrder.map(item => {
    const project = data.portfolioClients.find(entry => entry.id === item.id);
    if (!project) return '';
    const features = project.features && project.features.length
      ? `<ul class="pf-case-features">${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul>`
      : '';

    return `
      <article class="pf-case pf-case--${item.theme}" id="${project.id}" aria-labelledby="pf-${project.id}-title">
        <div class="pf-case-copy">
          <p class="pf-case-kicker"><span>${item.index}</span> ${project.service}</p>
          <div class="pf-case-main">
            <h3 class="pf-case-title" id="pf-${project.id}-title">${item.title.join('<br>')}</h3>
            <p class="pf-case-desc">${project.description}</p>
            ${features}
          </div>
          <div class="pf-case-actions">
            <a class="pf-btn pf-btn--case" href="${project.url}">${project.linkLabel || 'Visitar sitio web'} <span aria-hidden="true">↗</span></a>
            <a class="pf-case-quote" href="../contacto/" data-whatsapp="${project.whatsappMsg}" data-cta="${project.quoteLabel}">${project.quoteLabel}</a>
          </div>
        </div>
        ${renderCaseMedia(project)}
      </article>`;
  }).filter(Boolean).join('');

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portafolio de proyectos web y sistemas | OdiseaCloud</title>
  <meta name="description" content="Conoce el sitio web de Transportes Huancas, el aula virtual de TMARC Académico y el servicio de hosting de CIARD en el portafolio de OdiseaCloud.">
  <meta name="keywords" content="portafolio desarrollo web, proyectos tiendas virtuales, casos de éxito aulas virtuales, odiseacloud">
  <link rel="canonical" href="https://odiseacloud.com/portafolio/">
  <link rel="icon" type="image/png" href="../assets/images/favicon.png">
  <meta name="theme-color" content="#06122b">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Instrument+Sans:wght@400;600&display=swap">
  <link rel="stylesheet" href="../assets/css/main.css">
  <link rel="stylesheet" href="../assets/css/portfolio.css">
  ${renderHeadAnalytics()}
</head>
<body class="portfolio-page">

  ${renderHeader('portafolio', '../')}

  <main>
    <section class="pf-hero" aria-labelledby="pf-hero-title">
      <div class="pf-container">
        <div class="pf-hero-head">
          <p class="pf-pill"><span class="pf-pill-dot" aria-hidden="true"></span> Portafolio · Hecho en Perú · Para Latam</p>
          <div class="pf-seal" aria-hidden="true">
            <svg viewBox="0 0 200 200" focusable="false">
              <defs><path id="pf-seal-path" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"></path></defs>
              <text><textPath href="#pf-seal-path" textLength="466" lengthAdjust="spacing">PORTAFOLIO · HECHO EN PERÚ · PARA LATAM ·</textPath></text>
              <circle cx="100" cy="100" r="24"></circle>
            </svg>
          </div>
          <h1 class="pf-hero-title" id="pf-hero-title">
            <span class="pf-line">Proyectos</span>
            <span class="pf-line pf-line--2 pf-outline">reales que</span>
            <span class="pf-line pf-line--3">puedes visitar<span class="pf-dot">.</span></span>
          </h1>
          <div class="pf-hero-foot">
            <p>Sitios web, aulas virtuales y hosting para organizaciones que ya trabajan en línea. Entra y compruébalo.</p>
            <a class="pf-btn pf-btn--light" href="#" data-whatsapp="${data.company.name}: Hola, vi su portafolio y quisiera un proyecto como los que muestran." data-cta="Quiero un proyecto así">Quiero un proyecto así →</a>
          </div>
        </div>
      </div>
    </section>

    <div class="pf-marquee-clip">
      <div class="pf-marquee" aria-hidden="true">
        <div class="pf-marquee-track">
          <span>Desarrollo web ✦ Aulas virtuales ✦ Tiendas virtuales ✦ Hosting ✦ Rediseño ✦ Sistemas a medida ✦ </span>
          <span>Desarrollo web ✦ Aulas virtuales ✦ Tiendas virtuales ✦ Hosting ✦ Rediseño ✦ Sistemas a medida ✦ </span>
        </div>
      </div>
    </div>

    <section class="pf-cases" aria-labelledby="pf-cases-title">
      <div class="pf-container">
        <header class="pf-section-head">
          <p class="pf-eyebrow">Casos reales · 01—03</p>
          <h2 class="pf-display" id="pf-cases-title">Casos de clientes</h2>
          <p class="pf-section-lead">Tres proyectos en producción que puedes abrir ahora mismo.</p>
        </header>
        <div class="pf-cases-list">${cases}
        </div>
      </div>
    </section>

    <section class="pf-solutions" aria-labelledby="pf-solutions-title">
      <div class="pf-container">
        <header class="pf-section-head">
          <p class="pf-eyebrow">Lo que podemos construir</p>
          <h2 class="pf-display" id="pf-solutions-title">Soluciones que construimos</h2>
          <p class="pf-section-lead">Ejemplos de lo que podemos desarrollar según tu negocio.</p>
        </header>
        <div class="pf-rows">
          ${solutions.map(([title, description, url]) => `<a class="pf-row" href="${url}">
            <h3>${title}</h3>
            <p>${description}</p>
            <span class="pf-row-link" aria-hidden="true">↗</span>
          </a>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="pf-process" aria-labelledby="pf-process-title">
      <div class="pf-container">
        <p class="pf-eyebrow">Así trabajamos</p>
        <h2 class="pf-display" id="pf-process-title">Cómo trabajamos</h2>
        <ol class="pf-steps">
          ${steps.map(([number, title, description]) => `<li class="pf-step">
            <span class="pf-step-num" aria-hidden="true">${number}</span>
            <span><strong>${title}</strong><p>${description}</p></span>
          </li>`).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="pf-cta" aria-labelledby="pf-cta-title">
      <div class="pf-container">
        <p class="pf-eyebrow">Siguiente paso</p>
        <h2 class="pf-cta-title" id="pf-cta-title">¿Tu proyecto es el siguiente?</h2>
        <div class="pf-cta-actions">
          <a class="pf-btn pf-btn--dark" href="#" data-whatsapp="${data.company.name}: Hola, vi su portafolio de proyectos y quisiera solicitar una propuesta para mi empresa." data-cta="Escribir por WhatsApp desde portafolio">Escribir por WhatsApp</a>
          <a class="pf-btn pf-btn--ghost" href="../contacto/">Enviar consulta</a>
        </div>
        <p class="pf-cta-note">Atención directa: <span class="display-whatsapp">${data.company.whatsappDisplay}</span> · <span class="display-email">${data.company.email}</span></p>
      </div>
    </section>
  </main>

  ${renderFooter('../', { autoOpenContact: false })}

</body>
</html>`;
}

module.exports = renderPortfolioPage;
