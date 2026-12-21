const { SERVICE_GROUPS, SERVICES_EN, PORTFOLIO_EN } = require('./i18n');

const COPY = {
  es: {
    h1: 'Diseño web, apps y software a medida',
    lead: 'Desde Perú, creamos tiendas virtuales, sistemas y aulas digitales para empresas de Latinoamérica. También nos encargamos del hosting y el soporte.',
    cta: 'Cotizar mi proyecto', seeWork: 'Ver proyectos',
    laptopAlt: 'Diseño de sitio web corporativo', phoneAlt: 'Panel de ventas de Kora', sceneAria: 'Explorar nuestros proyectos web y móviles', areasAria: 'Áreas de servicio',
    workTitle: 'Proyectos destacados', workAll: 'Ver portafolio ↗',
    apps: [['kora', 'Kora Vendedor', 'Control de inventario, ventas y pedidos.'], ['odiseaedu', 'OdiseaEdu', 'Clases, tareas y seguimiento académico.']],
    servicesTitle: 'Servicios', servicesAll: 'Ver catálogo ↗',
    domainLabel: 'Busca tu dominio', domainCta: 'Buscar dominio',
    processTitle: 'Cómo trabajamos contigo', processAll: 'Conoce al equipo ↗',
    process: [
      ['Definimos el alcance', 'Nos cuentas qué necesitas y quién lo va a usar. Te proponemos qué incluir, cuánto costará y cuándo lo entregaremos.'],
      ['Revisamos los avances', 'Te mostramos las pantallas y los recorridos principales para que puedas probarlos y pedir ajustes durante el desarrollo.'],
      ['Preparamos el lanzamiento', 'Probamos las funciones contigo, coordinamos la publicación y te enseñamos a administrar tu web o aplicación.']
    ],
    closeTitle: '¿Qué quieres crear?', closeCta: 'Hablar por WhatsApp', closeMsg: 'Hola, OdiseaCloud. Quisiera cotizar un proyecto.'
  },
  en: {
    h1: 'Web design, apps and custom software',
    lead: 'From Lima, Peru, we build websites, online stores, business systems and e-learning platforms for companies worldwide, and we take care of hosting and support too.',
    cta: 'Get a quote', seeWork: 'See our work',
    laptopAlt: 'Corporate website design', phoneAlt: 'Kora sales dashboard', sceneAria: 'Explore our web and mobile projects', areasAria: 'Service areas',
    workTitle: 'Selected work', workAll: 'Discuss a similar project ↗',
    apps: [['kora', 'Kora Seller', 'Inventory, sales and order management.'], ['odiseaedu', 'OdiseaEdu', 'Classes, homework and academic tracking.']],
    servicesTitle: 'Services', servicesAll: 'All services ↗',
    domainLabel: 'Find your domain', domainCta: 'Search domain',
    processTitle: 'How we work with you', processAll: 'Meet the team ↗',
    process: [
      ['We define the scope', 'You tell us what you need and who will use it. We propose what to include, what it will cost and when we will deliver.'],
      ['You review progress', 'We share screens and key user flows so you can try them and request changes during development.'],
      ['We launch together', 'We test features with you, coordinate the release and show you how to manage your website or app.']
    ],
    closeTitle: 'What do you want to build?', closeCta: 'Chat on WhatsApp', closeMsg: 'Hi OdiseaCloud, I’d like to get a quote for a project.'
  }
};

/**
 * Portada estilo estudio. `lang` = 'es' (raíz) o 'en' (/en/).
 * En inglés las rutas de recursos llevan el prefijo '../'.
 */
module.exports = function homeAgency({ services, portfolioClients }, icon, lang = 'es') {
  const en = lang === 'en';
  const c = COPY[lang];
  const p = en ? '../' : '';
  const link = {
    contact: en ? 'contact/' : 'contacto/',
    services: en ? 'services/' : 'servicios/',
    service: slug => en ? `services/#${slug}` : `servicios/${slug}/`,
    app: id => en ? 'services/#desarrollo-aplicaciones-moviles' : `servicios/desarrollo-aplicaciones-moviles/#app-project-${id}`,
    portfolio: en ? 'contact/' : 'portafolio/',
    about: en ? 'about/' : 'nosotros/',
    domains: `${p}servicios/dominios/`
  };
  const serviceName = slug => en ? SERVICES_EN[slug].short : services.find(s => s.slug === slug).shortName;
  const shots = { kora: ['01-resumen-vendedor', '02-resumen-tienda'], odiseaedu: ['07-progreso-academico', '04-panel-colegio'] };
  const workId = en ? 'work' : 'portafolio-destacado';

  return `<section class="studio-intro">
      <div class="container">
        <div class="studio-pitch">
          <div>
            <h1>${c.h1}</h1>
            <p>${c.lead}</p>
            <div class="studio-actions">
              <a class="studio-cta" href="${link.contact}">${c.cta} ${icon('arrowRight')}</a>
              <a href="#${workId}">${c.seeWork}</a>
            </div>
          </div>
          <a class="studio-scene" href="#aplicaciones" aria-label="${c.sceneAria}">
            <span class="studio-laptop"><img src="${p}assets/images/portfolio-corporativa-ui.webp" alt="${c.laptopAlt}" width="1536" height="1024" fetchpriority="high"></span>
            <img class="studio-phone" src="${p}assets/images/aplicaciones/kora/kora-02-resumen-tienda.jpg" alt="${c.phoneAlt}" width="360" height="800">
          </a>
        </div>
        <nav class="studio-nav" aria-label="${c.areasAria}">
          ${SERVICE_GROUPS.map(group => `<a href="#area-${group.slugs[0]}">${icon(group.icon)}${group[lang][0]}</a>`).join('')}
        </nav>
      </div>
    </section>
    <section class="container studio-work" id="${workId}">
      <div class="studio-heading"><h2>${c.workTitle}</h2><a href="${link.portfolio}">${c.workAll}</a></div>
      <div class="studio-pair" id="aplicaciones">
        ${c.apps.map(([id, name, desc]) => `<a href="${link.app(id)}">
          <div class="studio-shots">${shots[id].map(file => `<img src="${p}assets/images/aplicaciones/${id}/${id}-${file}.jpg" width="360" height="800" alt="" loading="lazy">`).join('')}</div>
          <h3>${name} ↗</h3><p>${desc}</p>
        </a>`).join('')}
      </div>
      <div class="studio-clients">
        ${portfolioClients.map(client => {
          const t = en ? PORTFOLIO_EN[client.id] : client;
          const href = en ? `${client.url}" target="_blank" rel="noopener` : `portafolio/#${client.id}`;
          return `<a href="${href}"><img src="${p}${client.image.replace(/^\//, '')}" alt="${t.imageAlt}" width="${client.imageWidth || 1440}" height="${client.imageHeight}" loading="lazy"><h3>${client.name} ↗</h3><p>${t.service}</p></a>`;
        }).join('')}
      </div>
    </section>
    <section class="studio-services" id="${en ? 'services' : 'servicios'}">
      <div class="container">
        <div class="studio-heading"><h2>${c.servicesTitle}</h2><a href="${link.services}">${c.servicesAll}</a></div>
        ${SERVICE_GROUPS.map(group => `<div class="studio-row" id="area-${group.slugs[0]}"><header><h3>${group[lang][0]}</h3><p>${group[lang][1]}</p></header>
          <div>${group.slugs.map(slug => `<a href="${link.service(slug)}">${serviceName(slug)}</a>`).join('')}</div>
        </div>`).join('')}
        <form class="studio-domain" action="${link.domains}">
          <label for="home-domain-name">${c.domainLabel}</label>
          <input id="home-domain-name" name="q" placeholder="${en ? 'yourcompany.com' : 'tuempresa.com'}" required maxlength="245" autocapitalize="none" spellcheck="false">
          <button class="studio-cta">${c.domainCta}</button>
        </form>
      </div>
    </section>
    <section class="container studio-process" aria-labelledby="studio-process-title">
      <div class="studio-heading"><h2 id="studio-process-title">${c.processTitle}</h2><a href="${link.about}">${c.processAll}</a></div>
      <ol>
        ${c.process.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('\n        ')}
      </ol>
    </section>
    <section class="studio-close" id="contacto-home"><div class="container studio-heading">
      <h2>${c.closeTitle}</h2>
      <a class="studio-cta" href="${link.contact}" data-whatsapp="${c.closeMsg}">${icon('whatsapp')} ${c.closeCta}</a>
    </div></section>`;
};
