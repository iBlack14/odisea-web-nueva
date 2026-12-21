/**
 * ODISEACLOUD - Páginas institucionales bilingües: Nosotros / About,
 * Contacto / Contact y el catálogo de servicios en inglés.
 * Las versiones en español y en inglés comparten estructura y estilos
 * (assets/css/agency-pages.css) para que ambas evolucionen juntas.
 */

const { SERVICES_EN, CATEGORIES_EN, SERVICE_GROUPS, PORTFOLIO_EN } = require('./i18n');
const { offers } = require('./service-pricing');

const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const jsonLd = object => `<script type="application/ld+json">${JSON.stringify(object).replace(/</g, '\\u003c')}</script>`;

const UNIT_EN = { 'pago único': 'one-time', 'desde': '', 'desde · primer año': 'first year', 'por año': 'per year', 'por mes · desde': 'per month', 'pago único · desde': 'one-time' };

/** Precio publicado más bajo de un servicio (para "desde S/ X"). */
function startingPrice(slug) {
  const priced = offers.filter(offer => offer.slug === slug && offer.price);
  if (!priced.length) return null;
  const offer = priced.reduce((min, item) => (Number(item.price) < Number(min.price) ? item : min));
  return { amount: Number(offer.price).toLocaleString('en-US'), unit: offer.unit || '' };
}

function head({ lang, title, description, keywords, canonical, prefix, extra = '' }, renderHeadAnalytics) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="keywords" content="${esc(keywords)}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/png" href="${prefix}assets/images/favicon.png">
  <link rel="stylesheet" href="${prefix}assets/css/main.css">
  <link rel="stylesheet" href="${prefix}assets/css/agency-pages.css">
  ${extra}
  ${renderHeadAnalytics()}
</head>`;
}

// ---------------------------------------------------------------------------
// NOSOTROS / ABOUT
// ---------------------------------------------------------------------------
const ABOUT = {
  es: {
    title: 'Sobre Nosotros | Agencia web y cloud OdiseaCloud Perú',
    description: 'Conoce OdiseaCloud: equipo en Lima, Perú especializado en desarrollo web, software a medida e infraestructura cloud para empresas de Latinoamérica.',
    keywords: 'sobre odiseacloud, agencia desarrollo web perú, empresa tecnología lima, agencia digital lima, soluciones digitales',
    kicker: 'Sobre OdiseaCloud',
    h1: 'Diseñamos, desarrollamos y cuidamos la tecnología de tu empresa',
    lead: 'Somos un equipo de diseño, desarrollo e infraestructura cloud con sede en Lima. Creamos webs, tiendas, apps y sistemas, y nos quedamos contigo después del lanzamiento.',
    cta: 'Hablemos de tu proyecto', secondary: 'Cómo trabajamos',
    photoAlt: 'Infraestructura tecnológica como representación de nuestros servicios cloud', photoCaption: 'Diseño · Desarrollo · Cloud',
    facts: n => [[String(n.services), 'servicios de diseño, desarrollo e infraestructura'], [String(n.projects), 'proyectos web y móviles en nuestro portafolio'], ['30 días', 'de garantía técnica tras cada entrega'], ['Lima, Perú', 'atención remota en toda Latinoamérica']],
    storyKicker: 'Nuestra historia', storyTitle: 'Un solo equipo, de la primera idea al servidor',
    story: [
      'Muchas empresas terminan coordinando a un diseñador, un programador, un proveedor de hosting y alguien que “sabe de correos”. Cada cambio se vuelve una cadena de mensajes y nadie responde por el resultado completo.',
      'OdiseaCloud nació para resolver eso: reunimos diseño UI/UX, desarrollo de software e infraestructura cloud en un mismo equipo. Priorizamos arquitectura limpia, velocidad de carga, seguridad y adaptación a móviles, en lugar de plantillas pesadas o soluciones improvisadas.'
    ],
    mission: ['Nuestra misión', 'Construir herramientas digitales de calidad y alto rendimiento que permitan a las organizaciones competir con ventaja en la economía digital.'],
    vision: ['Nuestra visión', 'Ser el aliado tecnológico de confianza para empresas que buscan soluciones web, de software y cloud estables y preparadas para crecer.'],
    slogan: 'Tu proyecto, sin límites', sloganSub: 'Diseñamos para que tu plataforma pueda evolucionar tanto como lo demande tu negocio.',
    diffKicker: 'Por qué elegirnos', diffTitle: 'Lo que nos diferencia de una agencia tradicional',
    diff: [
      ['Un solo punto de contacto', 'Diseño, desarrollo, hosting, dominio y correo con el mismo equipo. No tienes que coordinar proveedores ni repetir tu historia.'],
      ['Precios claros por escrito', 'Publicamos precios de referencia en cada servicio y, antes de empezar, recibes alcance, plazo y costo por escrito.'],
      ['Tu proyecto es tuyo', 'Al cerrar el proyecto entregamos código fuente, accesos y dominios a nombre de tu empresa. Sin ataduras.'],
      ['Acompañamiento real', '30 días de garantía técnica tras la publicación y planes de mantenimiento para que todo siga funcionando.']
    ],
    capKicker: 'Qué hacemos', capTitle: 'Capacidades de punta a punta', capAll: 'Ver los servicios ↗',
    workKicker: 'Trabajo reciente', workTitle: 'Proyectos en producción', workAll: 'Ver portafolio ↗',
    valuesKicker: 'Cultura', valuesTitle: 'Valores que guían cada entrega',
    stackKicker: 'Stack tecnológico', stackTitle: 'Tecnologías con las que trabajamos a diario',
    processKicker: 'Metodología', processTitle: 'Cómo trabajamos contigo',
    policiesKicker: 'Compromiso y transparencia', policiesTitle: 'Políticas de servicio y garantías',
    policiesLead: 'Reglas claras desde el primer día: sin letras pequeñas, sin sorpresas técnicas ni sobrecostos imprevistos.',
    policies: [
      ['shield-check', 'Garantía asegurada', 'Garantía técnica post-entrega', 'Tras la publicación de tu web, tienda o sistema cuentas con <strong>30 días calendario de soporte técnico sin costo adicional</strong> para resolver ajustes o incidencias del alcance acordado.', ['Corrección de errores de código o diseño.', 'Pruebas de funcionamiento asistidas.', 'Acompañamiento en el lanzamiento.']],
      ['trending-up', 'Presupuesto cerrado', 'Pagos por hitos (50 / 50)', 'Dividimos el pago en dos momentos: <strong>50% de anticipo</strong> para iniciar y <strong>50% contra entrega y conformidad</strong> tras revisar tu proyecto en un entorno privado.', ['Transferencia bancaria (BCP, BBVA, Interbank).', 'Yape, Plin y tarjetas.', 'El precio acordado en la propuesta no cambia.']],
      ['lock', 'Cero ataduras', '100% titularidad del cliente', 'Al cancelar el saldo te entregamos <strong>credenciales maestras, archivos fuente y accesos administrativos</strong>. No encriptamos código ni retenemos dominios.', ['Código limpio y transferible.', 'Dominios a nombre de tu empresa.', 'Libertad para gestionar tu infraestructura.']],
      ['mail', 'Privacidad estricta', 'Confidencialidad y protección de datos', 'Tratamos contraseñas, bases de datos, catálogos y estrategias con reserva profesional. Nunca compartimos ni comercializamos información de clientes.', ['Canales seguros para compartir accesos.', 'Conforme a la Ley de Protección de Datos Personales.', 'Compromiso de no divulgación en cada propuesta.']]
    ],
    closeTitle: 'Hablemos sobre tu próximo proyecto', closeText: 'Cuéntanos qué necesitas y te proponemos el siguiente paso, sin compromiso.',
    closeWa: 'Escribir por WhatsApp', closeForm: 'Ir al formulario',
    waMsg: 'ODISEACLOUD: Hola, leí sobre su equipo en la página de Nosotros y quisiera hacer una consulta sobre un proyecto.'
  },
  en: {
    title: 'About OdiseaCloud | Web & Cloud Agency in Lima, Peru',
    description: 'Meet OdiseaCloud: a Lima-based team building websites, online stores, apps, custom software and cloud infrastructure for companies worldwide.',
    keywords: 'about odiseacloud, web development agency peru, software agency lima, nearshore web development, latin america web agency',
    kicker: 'About OdiseaCloud',
    h1: 'We design, build and care for your company’s technology',
    lead: 'We are a design, development and cloud infrastructure team based in Lima, Peru. We build websites, online stores, apps and systems, and we stay with you after launch.',
    cta: 'Tell us about your project', secondary: 'How we work',
    photoAlt: 'Technology infrastructure representing our cloud services', photoCaption: 'Design · Development · Cloud',
    facts: n => [[String(n.services), 'design, development and infrastructure services'], [String(n.projects), 'web and mobile projects in our portfolio'], ['30 days', 'of technical warranty after every delivery'], ['Lima, Peru', 'remote delivery in English and Spanish']],
    storyKicker: 'Our story', storyTitle: 'One team, from the first idea to the server',
    story: [
      'Many companies end up coordinating a designer, a developer, a hosting provider and someone who “knows about email”. Every change becomes a chain of messages and nobody owns the full result.',
      'OdiseaCloud was created to fix that: we bring UI/UX design, software development and cloud infrastructure into a single team. We favor clean architecture, fast load times, security and mobile-first design over heavy templates and quick fixes.'
    ],
    mission: ['Our mission', 'Build high-quality, high-performance digital tools that help organizations compete with an edge in the digital economy.'],
    vision: ['Our vision', 'To be the trusted technology partner for companies that want stable web, software and cloud solutions ready to grow.'],
    slogan: 'Your project, without limits', sloganSub: 'We design your platform so it can evolve as far as your business needs it to.',
    diffKicker: 'Why OdiseaCloud', diffTitle: 'What sets us apart from a traditional agency',
    diff: [
      ['One point of contact', 'Design, development, hosting, domains and email with the same team. No vendor juggling, no repeating your story.'],
      ['Clear pricing in writing', 'We publish reference prices for every service and, before we start, you get scope, timeline and cost in writing.'],
      ['You own your project', 'At handover you receive the source code, credentials and domains in your company’s name. No lock-in.'],
      ['Real support after launch', '30 days of technical warranty after go-live, plus maintenance plans to keep everything running.']
    ],
    capKicker: 'What we do', capTitle: 'End-to-end capabilities', capAll: 'See all services ↗',
    workKicker: 'Recent work', workTitle: 'Projects live in production', workAll: 'See more work ↗',
    valuesKicker: 'Culture', valuesTitle: 'Values behind every delivery',
    stackKicker: 'Tech stack', stackTitle: 'Technologies we work with every day',
    processKicker: 'Process', processTitle: 'How we work with you',
    policiesKicker: 'Commitment & transparency', policiesTitle: 'Service policies and guarantees',
    policiesLead: 'Clear rules from day one: no fine print, no technical surprises and no unexpected costs.',
    policies: [
      ['shield-check', 'Guaranteed', 'Post-launch technical warranty', 'After your website, store or system goes live you get <strong>30 calendar days of technical support at no extra cost</strong> to fix issues within the agreed scope.', ['Code and design bug fixes.', 'Assisted functional testing.', 'Launch support.']],
      ['trending-up', 'Fixed budget', 'Milestone payments (50 / 50)', 'Payment is split in two: <strong>50% upfront</strong> to start and <strong>50% on delivery and approval</strong> after you review the project in a private environment.', ['Bank transfer or card payment.', 'Currency and payment method confirmed in your proposal.', 'The agreed price does not change.']],
      ['lock', 'No lock-in', '100% client ownership', 'Once the balance is paid we hand over <strong>master credentials, source files and admin access</strong>. We never obfuscate code or hold domains hostage.', ['Clean, transferable code.', 'Domains registered to your company.', 'Full control of your infrastructure.']],
      ['mail', 'Strict privacy', 'Confidentiality and data protection', 'Passwords, databases, catalogs and strategy are handled with professional confidentiality. We never share or sell client information.', ['Secure channels for sharing credentials.', 'Compliant with Peru’s Personal Data Protection Law.', 'Non-disclosure commitment in every proposal.']]
    ],
    closeTitle: 'Let’s talk about your next project', closeText: 'Tell us what you need and we’ll propose the next step, with no commitment.',
    closeWa: 'Chat on WhatsApp', closeForm: 'Go to contact form',
    waMsg: 'Hi OdiseaCloud, I read about your team on the About page and I’d like to discuss a project.'
  }
};

const VALUES_EN = [
  ['Innovation', 'We use modern, proven technologies so your solution stays current over time.'],
  ['Commitment', 'We stay with your project from start to finish, with transparent communication and kept promises.'],
  ['Quality', 'Clean code, optimized performance and close attention to every visual and functional detail.'],
  ['Security', 'Data protection, SSL certificates and secure development practices in every line of code.'],
  ['Personalization', 'Every company is different. We build solutions tailored to your actual business needs.']
];
const WORKFLOW_EN = [
  ['01', 'Discover', 'We understand your business goals, audience and technical requirements in depth.'],
  ['02', 'Design', 'We define the information architecture, user experience and visual direction of your project.'],
  ['03', 'Build', 'We write clean code, implement features, configure the environment and connect integrations.'],
  ['04', 'Launch', 'We test thoroughly, deploy to production and go live with a technical warranty.']
];
const STACK = ['HTML5', 'JavaScript', 'PHP', 'Laravel', 'WordPress', 'WooCommerce', 'MySQL', 'PostgreSQL', 'Docker', 'Nginx', 'Linux', 'CDN Cloudflare'];

function renderAbout(ctx, lang) {
  const { data, icon, renderHeader, renderFooter, renderHeadAnalytics, renderTech } = ctx;
  const c = ABOUT[lang];
  const en = lang === 'en';
  const prefix = en ? '../../' : '../';
  const canonical = en ? 'https://odiseacloud.com/en/about/' : 'https://odiseacloud.com/nosotros/';
  const link = {
    contact: en ? '../contact/' : '../contacto/',
    services: en ? '../services/' : '../servicios/',
    service: slug => en ? `../services/#${slug}` : `../servicios/${slug}/`,
    work: en ? '../#work' : '../portafolio/',
    case: id => en ? '../#work' : `../portafolio/#${id}`
  };
  const facts = c.facts({ services: data.services.length, projects: data.portfolioClients.length + 2 });
  const values = en ? VALUES_EN : data.values.map(v => [v.name, v.desc]);
  const workflow = en ? WORKFLOW_EN : data.workflow.map(w => [w.step, w.title, w.desc]);
  const tech = STACK.map(name => {
    const badge = renderTech(name, prefix);
    return en ? badge.replace(/alt="[^"]*"/, `alt="${name} logo"`) : badge;
  }).join('');
  const schema = {
    '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${canonical}#about`, url: canonical, name: c.title,
    inLanguage: en ? 'en' : 'es-PE',
    about: { '@type': 'Organization', '@id': 'https://odiseacloud.com/#organization', name: 'OdiseaCloud', url: 'https://odiseacloud.com/',
      logo: 'https://odiseacloud.com/assets/images/logo.webp', slogan: c.slogan, email: data.company.email, telephone: `+${data.company.whatsappNumber}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressRegion: 'Lima', addressCountry: 'PE' },
      knowsLanguage: ['es', 'en'] }
  };

  return `${head({ lang, title: c.title, description: c.description, keywords: c.keywords, canonical, prefix, extra: jsonLd(schema) }, renderHeadAnalytics)}
<body class="agency-page about-page">

  ${renderHeader('nosotros', prefix, lang)}

  <main>
    <section class="ag-hero">
      <div class="container ag-hero-grid">
        <div class="ag-hero-copy">
          <span class="ag-kicker">${c.kicker}</span>
          <h1>${c.h1}</h1>
          <p>${c.lead}</p>
          <div class="ag-actions">
            <a class="ag-cta" href="${link.contact}">${c.cta} ${icon('arrowRight')}</a>
            <a class="ag-link" href="#${en ? 'approach' : 'nuestro-enfoque'}">${c.secondary}</a>
          </div>
        </div>
        <figure class="ag-hero-media">
          <img src="${prefix}assets/images/infra-datacenter.webp" alt="${c.photoAlt}" width="1024" height="1024" fetchpriority="high">
          <figcaption>${c.photoCaption}</figcaption>
        </figure>
      </div>
      <div class="container">
        <dl class="ag-facts">
          ${facts.map(([value, label]) => `<div><dt>${value}</dt><dd>${label}</dd></div>`).join('')}
        </dl>
      </div>
    </section>

    <section class="ag-section" id="${en ? 'approach' : 'nuestro-enfoque'}">
      <div class="container ag-story">
        <div>
          <span class="ag-eyebrow">${c.storyKicker}</span>
          <h2>${c.storyTitle}</h2>
          ${c.story.map(p => `<p>${p}</p>`).join('')}
          <div class="ag-mv">
            <article><h3>${c.mission[0]}</h3><p>${c.mission[1]}</p></article>
            <article><h3>${c.vision[0]}</h3><p>${c.vision[1]}</p></article>
          </div>
        </div>
        <aside class="ag-slogan-card">
          <img src="${prefix}assets/images/mascota-izquierda.webp" alt="" width="1213" height="1296" loading="lazy" decoding="async">
          <p class="ag-slogan">${c.slogan}</p>
          <p>${c.sloganSub}</p>
        </aside>
      </div>
    </section>

    <section class="ag-section ag-soft">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.diffKicker}</span><h2>${c.diffTitle}</h2></div></div>
        <ol class="ag-diff">
          ${c.diff.map(([title, text], i) => `<li><span class="ag-num">0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="ag-section">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.capKicker}</span><h2>${c.capTitle}</h2></div><a href="${link.services}">${c.capAll}</a></div>
        <div class="ag-capabilities">
          ${SERVICE_GROUPS.map(group => `<article><span class="ag-cap-icon" aria-hidden="true">${icon(group.icon)}</span><h3>${group[lang][0]}</h3><p>${group[lang][1]}</p>
            <ul>${group.slugs.map(slug => `<li><a href="${link.service(slug)}">${en ? SERVICES_EN[slug].short : data.services.find(s => s.slug === slug).shortName}</a></li>`).join('')}</ul></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="ag-section ag-soft">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.workKicker}</span><h2>${c.workTitle}</h2></div><a href="${link.work}">${c.workAll}</a></div>
        <div class="ag-work">
          ${data.portfolioClients.map(p => {
            const t = en ? PORTFOLIO_EN[p.id] : p;
            return `<a href="${link.case(p.id)}" class="ag-work-card"><img src="${prefix}${p.image.replace(/^\//, '')}" alt="${esc(t.imageAlt)}" width="${p.imageWidth || 1440}" height="${p.imageHeight}" loading="lazy" decoding="async"><span class="ag-tag">${t.service}</span><h3>${p.name} ↗</h3><p>${t.description}</p></a>`;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="ag-section">
      <div class="container ag-values-wrap">
        <div>
          <span class="ag-eyebrow">${c.valuesKicker}</span>
          <h2>${c.valuesTitle}</h2>
          <dl class="ag-values">
            ${values.map(([name, desc]) => `<div><dt>${icon('check')} ${name}</dt><dd>${desc}</dd></div>`).join('')}
          </dl>
        </div>
        <div>
          <span class="ag-eyebrow">${c.stackKicker}</span>
          <h2>${c.stackTitle}</h2>
          <div class="tech-cloud ag-stack">${tech}</div>
        </div>
      </div>
    </section>

    <section class="ag-section ag-dark">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.processKicker}</span><h2>${c.processTitle}</h2></div></div>
        <ol class="ag-steps">
          ${workflow.map(([step, title, desc]) => `<li><span class="ag-num">${step}</span><h3>${title}</h3><p>${desc}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="ag-section" id="${en ? 'policies' : 'politicas-servicio'}">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.policiesKicker}</span><h2>${c.policiesTitle}</h2><p>${c.policiesLead}</p></div></div>
        <div class="ag-policies">
          ${c.policies.map(([symbol, tag, title, text, items]) => `<article><div class="ag-policy-head"><span class="ag-cap-icon" aria-hidden="true">${icon(symbol)}</span><span class="ag-tag">${tag}</span></div><h3>${title}</h3><p>${text}</p><ul>${items.map(item => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="ag-close">
      <div class="container ag-close-inner">
        <div><h2>${c.closeTitle}</h2><p>${c.closeText}</p></div>
        <div class="ag-actions">
          <a class="ag-cta" href="#" data-whatsapp="${esc(c.waMsg)}" data-cta="${c.closeWa}">${icon('whatsapp')} ${c.closeWa}</a>
          <a class="ag-link" href="${link.contact}">${c.closeForm} ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(prefix, { lang })}

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// CONTACTO / CONTACT
// ---------------------------------------------------------------------------
const CONTACT = {
  es: {
    title: 'Contacto y cotización web en Perú | OdiseaCloud',
    description: 'Cotiza tu página web, tienda virtual o sistema a medida con OdiseaCloud. Atención remota en español e inglés desde Lima, Perú para toda Latinoamérica.',
    keywords: 'contacto odiseacloud, cotizar página web perú, presupuesto tienda virtual, agencia web lima contacto, asesoría desarrollo web',
    kicker: 'Contacto', h1: 'Cuéntanos tu proyecto. Te respondemos con un plan claro.',
    lead: 'Escríbenos por WhatsApp, correo o el formulario. Revisamos tu caso y te proponemos alcance, plazo y precio por escrito antes de empezar.',
    chips: ['Propuesta sin costo', 'Alcance, plazo y precio por escrito', 'Atención en español e inglés'],
    channelsTitle: 'Canales directos', channelsLead: 'Elige el canal que te resulte más cómodo. Atendemos a empresas, emprendedores e instituciones.',
    wa: ['WhatsApp comercial', 'La vía más rápida para resolver dudas.', 'Iniciar chat'],
    mail: ['Correo electrónico', 'Para propuestas formales y requerimientos técnicos.', 'Escribir correo'],
    hours: 'Horario de atención', location: ['Ubicación', 'Lima, Perú · Atención remota en Latinoamérica y otros países.'],
    privacyNote: '<strong>Confidencialidad:</strong> tu información se trata con reserva y no se comparte con terceros.',
    formTitle: 'Solicita tu propuesta', formLead: 'Completa los datos y te contactamos en horario laboral. Los campos con * son obligatorios.',
    name: 'Nombre completo *', namePh: 'Ej. Carlos Mendoza', company: 'Empresa u organización', companyPh: 'Ej. Empresa SAC',
    email: 'Correo electrónico *', emailPh: 'correo@empresa.com', phone: 'Teléfono / WhatsApp', phonePh: '+51 900 000 000',
    service: 'Servicio de interés *', general: 'Consulta general',
    budget: 'Presupuesto estimado', budgetOptions: ['Aún no lo sé', 'Menos de S/ 1,000', 'S/ 1,000 – S/ 3,000', 'S/ 3,000 – S/ 8,000', 'Más de S/ 8,000'],
    timeline: '¿Para cuándo lo necesitas?', timelineOptions: ['Sin fecha definida', 'Lo antes posible', 'En el próximo mes', 'En 1 a 3 meses'],
    message: 'Cuéntanos sobre tu proyecto *', messagePh: 'Tu empresa, qué necesitas lograr, referencias que te gusten y cualquier fecha importante...',
    consent: 'Acepto que OdiseaCloud use mis datos para responder esta consulta, según la <a href="__PRIVACY__">Política de privacidad</a>.',
    submit: 'Enviar solicitud', waAlt: 'Prefiero escribir por WhatsApp', orLabel: 'o',
    nextKicker: 'Después de escribirnos', nextTitle: 'Qué pasa a continuación',
    next: [
      ['Revisamos tu mensaje', 'Leemos tu solicitud y, si hace falta, te pedimos algún dato adicional por el canal que prefieras.'],
      ['Conversamos', 'Una llamada o chat breve para entender objetivos, usuarios, referencias y fechas importantes.'],
      ['Recibes la propuesta', 'Te enviamos por escrito el alcance, el plazo estimado y el precio. Sin costo ni compromiso.'],
      ['Empezamos', 'Con tu aprobación y el anticipo del 50%, iniciamos y te mostramos avances durante el desarrollo.']
    ],
    faqKicker: 'Preguntas frecuentes', faqTitle: 'Antes de cotizar',
    faq: price => [
      ['¿Cuánto cuesta una página web o una tienda virtual?', `Publicamos precios de referencia: landing page desde S/ ${price('desarrollo-web')}, tienda virtual desde S/ ${price('tiendas-virtuales')} y sistemas a medida desde S/ ${price('sistemas-web')}. El precio final depende del alcance y se confirma por escrito en tu propuesta.`],
      ['¿Cuánto tiempo toma el desarrollo?', 'Depende del alcance. En la propuesta indicamos el plazo estimado y desde cuándo corre: normalmente, desde que recibimos el anticipo y el contenido necesario para empezar.'],
      ['¿Trabajan con empresas fuera de Perú?', 'Sí. Trabajamos de forma remota con clientes de Latinoamérica y otros países, en español o inglés. Nuestros precios están en soles (PEN); si nos escribes desde otro país, confirmamos la moneda y la forma de pago en la propuesta.'],
      ['¿Cómo son los pagos?', 'Trabajamos con pagos por hitos: 50% de anticipo para iniciar y 50% contra entrega y conformidad. Aceptamos transferencia bancaria, Yape, Plin y tarjetas.'],
      ['¿El código y el dominio quedan a mi nombre?', 'Sí. Al finalizar y cancelar el saldo te entregamos código fuente, accesos administrativos y los dominios a nombre de tu empresa.'],
      ['¿Qué pasa después del lanzamiento?', 'Tienes 30 días calendario de garantía técnica sin costo. Después puedes contratar un plan de mantenimiento o solicitarnos mejoras puntuales.']
    ],
    closeTitle: '¿Prefieres conversarlo ahora?', closeText: 'Escríbenos por WhatsApp y te orientamos en minutos durante el horario de atención.', closeWa: 'Escribir por WhatsApp',
    waMsg: 'ODISEACLOUD: Hola, quisiera solicitar una cotización comercial para mi empresa.',
    mailMsg: 'ODISEACLOUD: Hola, deseo consultar formalmente sobre sus servicios para mi empresa.',
    serviceMsg: name => `Hola, OdiseaCloud. Quisiera información y una cotización sobre ${name.toLowerCase()}.`,
    generalMsg: 'Hola, equipo de OdiseaCloud. Estoy interesado en sus servicios y quisiera recibir más información.'
  },
  en: {
    title: 'Contact Us & Request a Quote | OdiseaCloud',
    description: 'Request a quote for your website, online store, app or custom software. OdiseaCloud works remotely in English and Spanish from Lima, Peru.',
    keywords: 'contact odiseacloud, website quote, web development quote, hire web developers peru, nearshore software agency',
    kicker: 'Contact', h1: 'Tell us about your project. We’ll reply with a clear plan.',
    lead: 'Reach us on WhatsApp, by email or through the form. We review your case and send scope, timeline and price in writing before any work starts.',
    chips: ['Free proposal', 'Scope, timeline and price in writing', 'English & Spanish'],
    channelsTitle: 'Direct channels', channelsLead: 'Pick whichever channel suits you best. We work with companies, founders and institutions.',
    wa: ['WhatsApp', 'The fastest way to get answers.', 'Start chat'],
    mail: ['Email', 'For formal proposals and technical requirements.', 'Send an email'],
    hours: 'Business hours (Lima, GMT-5)', location: ['Location', 'Lima, Peru · Remote delivery for clients worldwide.'],
    privacyNote: '<strong>Confidentiality:</strong> your information is handled privately and never shared with third parties.',
    formTitle: 'Request your proposal', formLead: 'Fill in the details and we’ll get back to you during business hours. Fields marked * are required.',
    name: 'Full name *', namePh: 'e.g. Jane Smith', company: 'Company or organization', companyPh: 'e.g. Acme Inc.',
    email: 'Email *', emailPh: 'you@company.com', phone: 'Phone / WhatsApp', phonePh: '+1 555 000 0000',
    service: 'Service you need *', general: 'General inquiry',
    budget: 'Estimated budget', budgetOptions: ['Not sure yet', 'Small (landing page or simple site)', 'Medium (online store or multi-page site)', 'Large (custom software or app)'],
    timeline: 'When do you need it?', timelineOptions: ['No fixed date', 'As soon as possible', 'Within a month', 'In 1–3 months'],
    message: 'Tell us about your project *', messagePh: 'Your company, what you want to achieve, references you like and any key dates...',
    consent: 'I agree that OdiseaCloud may use my details to reply to this inquiry, as described in the <a href="__PRIVACY__" hreflang="es">Privacy policy (Spanish)</a>.',
    submit: 'Send request', waAlt: 'I’d rather chat on WhatsApp', orLabel: 'or',
    nextKicker: 'After you write to us', nextTitle: 'What happens next',
    next: [
      ['We review your message', 'We read your request and, if needed, ask for any missing details on your preferred channel.'],
      ['We talk', 'A short call or chat to understand your goals, users, references and key dates.'],
      ['You get a proposal', 'We send scope, estimated timeline and price in writing. Free and with no commitment.'],
      ['We get started', 'With your approval and the 50% deposit we begin, sharing progress throughout development.']
    ],
    faqKicker: 'FAQ', faqTitle: 'Before you request a quote',
    faq: price => [
      ['How much does a website or online store cost?', `We publish reference prices in Peruvian soles (PEN): landing pages from S/ ${price('desarrollo-web')}, online stores from S/ ${price('tiendas-virtuales')} and custom systems from S/ ${price('sistemas-web')}. The final price depends on scope and is confirmed in writing in your proposal.`],
      ['How long does a project take?', 'It depends on scope. Your proposal states the estimated timeline and when it starts, usually once we receive the deposit and the content needed to begin.'],
      ['Do you work with clients outside Peru?', 'Yes. We work remotely with clients in Latin America, North America and Europe, in English or Spanish. We confirm currency and payment method in your proposal.'],
      ['How do payments work?', 'We use milestone payments: 50% upfront to start and 50% on delivery and approval, by bank transfer or card.'],
      ['Will I own the code and the domain?', 'Yes. Once the balance is paid you receive the source code, admin access and domains registered to your company.'],
      ['What happens after launch?', 'You get 30 calendar days of technical warranty at no cost. After that you can choose a maintenance plan or request specific improvements.']
    ],
    closeTitle: 'Prefer to talk right now?', closeText: 'Message us on WhatsApp and we’ll point you in the right direction during business hours.', closeWa: 'Chat on WhatsApp',
    waMsg: 'Hi OdiseaCloud, I’d like to request a quote for my company.',
    mailMsg: 'Hi OdiseaCloud, I’d like to formally inquire about your services for my company.',
    serviceMsg: name => `Hi OdiseaCloud, I’d like information and a quote for ${name}.`,
    generalMsg: 'Hi OdiseaCloud, I’m interested in your services and would like more information.'
  }
};
const SCHEDULE_EN = 'Monday to Friday: 9:00 am – 7:00 pm | Saturday: 9:00 am – 1:00 pm';

function renderContact(ctx, lang) {
  const { data, icon, renderHeader, renderFooter, renderHeadAnalytics } = ctx;
  const c = CONTACT[lang];
  const en = lang === 'en';
  const prefix = en ? '../../' : '../';
  const canonical = en ? 'https://odiseacloud.com/en/contact/' : 'https://odiseacloud.com/contacto/';
  const price = slug => (startingPrice(slug) || { amount: '—' }).amount;
  const faq = c.faq(price);
  const services = data.categories.flatMap(category => data.services.filter(s => s.category === category.id));
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${canonical}#faq`, inLanguage: en ? 'en' : 'es-PE',
    mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return `${head({ lang, title: c.title, description: c.description, keywords: c.keywords, canonical, prefix, extra: jsonLd(schema) }, renderHeadAnalytics)}
<body class="agency-page contact-page">

  ${renderHeader('contacto', prefix, lang)}

  <main>
    <section class="ag-hero ag-hero-compact">
      <div class="container">
        <span class="ag-kicker">${c.kicker}</span>
        <h1>${c.h1}</h1>
        <p>${c.lead}</p>
        <ul class="ag-chips">${c.chips.map(chip => `<li>${icon('check')} ${chip}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="ag-section ag-contact" id="${en ? 'form' : 'formulario'}">
      <div class="container ag-contact-grid">
        <aside class="ag-channels">
          <h2>${c.channelsTitle}</h2>
          <p>${c.channelsLead}</p>
          <a href="#" class="ag-channel" data-whatsapp="${esc(c.waMsg)}" data-cta="${c.wa[2]}">
            <span class="ag-channel-icon is-wa" aria-hidden="true">${icon('whatsapp')}</span>
            <span><strong>${c.wa[0]}</strong><small>${c.wa[1]}</small><em class="display-whatsapp">${data.company.whatsappDisplay}</em></span>
          </a>
          <a href="#" class="ag-channel" data-mailto="${esc(c.mailMsg)}">
            <span class="ag-channel-icon" aria-hidden="true">${icon('mail')}</span>
            <span><strong>${c.mail[0]}</strong><small>${c.mail[1]}</small><em class="display-email">${data.company.email}</em></span>
          </a>
          <div class="ag-channel">
            <span class="ag-channel-icon" aria-hidden="true">${icon('clock')}</span>
            <span><strong>${c.hours}</strong><small>${en ? SCHEDULE_EN : data.company.schedule}</small></span>
          </div>
          <div class="ag-channel">
            <span class="ag-channel-icon" aria-hidden="true">${icon('mapPin')}</span>
            <span><strong>${c.location[0]}</strong><small>${c.location[1]}</small></span>
          </div>
          <p class="ag-privacy">${icon('lock')} <span>${c.privacyNote}</span></p>
        </aside>

        <div class="ag-form-card">
          <h2>${c.formTitle}</h2>
          <p>${c.formLead}</p>
          <form id="contact-form" action="${prefix}contact.php" method="POST">
            <input type="hidden" name="lang" value="${lang}">
            <!-- Trampas honeypot anti-spam (invisibles para humanos) -->
            <div hidden aria-hidden="true"><input type="text" name="website_hp" tabindex="-1" autocomplete="off"></div>
            <div class="form-antispam-trap" aria-hidden="true">
              <label for="business_fax">${en ? 'If you are human, leave this field empty' : 'Si eres humano, deja este campo vacío'}</label>
              <input type="text" id="business_fax" name="business_fax" tabindex="-1" autocomplete="new-password">
            </div>
            <input type="hidden" name="form_timestamp" id="form_timestamp" value="">
            <input type="hidden" name="form_security_token" id="form_security_token" value="">

            <div class="ag-fields">
              <div class="form-group"><label for="nombre" class="form-label">${c.name}</label><input type="text" id="nombre" name="nombre" class="form-input" placeholder="${c.namePh}" autocomplete="name" minlength="2" maxlength="200" required></div>
              <div class="form-group"><label for="empresa" class="form-label">${c.company}</label><input type="text" id="empresa" name="empresa" class="form-input" placeholder="${c.companyPh}" autocomplete="organization" maxlength="200"></div>
              <div class="form-group"><label for="email" class="form-label">${c.email}</label><input type="email" id="email" name="email" class="form-input" placeholder="${c.emailPh}" autocomplete="email" maxlength="254" required></div>
              <div class="form-group"><label for="telefono" class="form-label">${c.phone}</label><input type="tel" id="telefono" name="telefono" class="form-input" placeholder="${c.phonePh}" autocomplete="tel" maxlength="60"></div>
              <div class="form-group ag-field-wide"><label for="contact-service-select" class="form-label">${c.service}</label>
                <select id="contact-service-select" name="servicio" class="form-select">
                  <option value="${c.general}" data-msg="${esc(c.generalMsg)}">${c.general}</option>
                  ${data.categories.map(category => `<optgroup label="${en ? CATEGORIES_EN[category.id] : category.name}">${services.filter(s => s.category === category.id).map(s => {
                    const name = en ? SERVICES_EN[s.slug].short : s.shortName;
                    return `<option value="${esc(name)}" data-slug="${s.slug}" data-msg="${esc(c.serviceMsg(name))}">${name}</option>`;
                  }).join('')}</optgroup>`).join('')}
                </select>
              </div>
              <div class="form-group"><label for="presupuesto" class="form-label">${c.budget}</label><select id="presupuesto" name="presupuesto" class="form-select">${c.budgetOptions.map(o => `<option>${o}</option>`).join('')}</select></div>
              <div class="form-group"><label for="plazo" class="form-label">${c.timeline}</label><select id="plazo" name="plazo" class="form-select">${c.timelineOptions.map(o => `<option>${o}</option>`).join('')}</select></div>
              <div class="form-group ag-field-wide"><label for="mensaje" class="form-label">${c.message}</label><textarea id="mensaje" name="mensaje" class="form-textarea" placeholder="${c.messagePh}" minlength="10" maxlength="20000" required></textarea></div>
            </div>
            <label class="ag-consent"><input type="checkbox" name="consentimiento" value="si" required> <span>${c.consent.replace('__PRIVACY__', `${prefix}privacidad/`)}</span></label>
            <div class="ag-form-actions">
              <button type="submit" class="btn btn-primary">${icon('mail')}<span>${c.submit}</span></button>
              <span class="ag-or">${c.orLabel}</span>
              <a href="#" id="contact-dynamic-whatsapp" class="btn btn-whatsapp">${icon('whatsapp')}<span>${c.waAlt}</span></a>
            </div>
            <div id="form-feedback" class="ag-feedback" role="status" aria-live="polite" hidden></div>
          </form>
        </div>
      </div>
    </section>

    <section class="ag-section ag-soft">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">${c.nextKicker}</span><h2>${c.nextTitle}</h2></div></div>
        <ol class="ag-steps ag-steps-light">
          ${c.next.map(([title, text], i) => `<li><span class="ag-num">0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="ag-section">
      <div class="container ag-faq-wrap">
        <div><span class="ag-eyebrow">${c.faqKicker}</span><h2>${c.faqTitle}</h2></div>
        <div class="faq-list">
          ${faq.map(([q, a], i) => `<div class="faq-item"><button class="faq-question" type="button" aria-expanded="false" id="contact-faq-q-${i}" aria-controls="contact-faq-a-${i}"><span>${q}</span><span class="faq-icon">${icon('chevronDown')}</span></button><div class="faq-answer" id="contact-faq-a-${i}" aria-labelledby="contact-faq-q-${i}"><p>${a}</p></div></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="ag-close">
      <div class="container ag-close-inner">
        <div><h2>${c.closeTitle}</h2><p>${c.closeText}</p></div>
        <div class="ag-actions"><a class="ag-cta" href="#" data-whatsapp="${esc(c.waMsg)}" data-cta="${c.closeWa}">${icon('whatsapp')} ${c.closeWa}</a></div>
      </div>
    </section>
  </main>

  ${renderFooter(prefix, { lang, autoOpenContact: false })}

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// SERVICES (EN) — catálogo en inglés con anclas por servicio
// ---------------------------------------------------------------------------
function renderServicesEn(ctx) {
  const { data, icon, renderHeader, renderFooter, renderHeadAnalytics, serviceMenuIcons } = ctx;
  const prefix = '../../';
  const canonical = 'https://odiseacloud.com/en/services/';
  const title = 'Web, Software & Cloud Services | OdiseaCloud';
  const description = 'Websites, online stores, mobile apps, custom software, hosting, business email and technical SEO, delivered remotely from Lima, Peru.';
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', '@id': `${canonical}#services`, name: 'OdiseaCloud services',
    itemListElement: data.services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: SERVICES_EN[s.slug].name, description: SERVICES_EN[s.slug].desc, url: `${canonical}${s.slug}/`, provider: { '@id': 'https://odiseacloud.com/#organization' } } })) };

  return `${head({ lang: 'en', title, description, keywords: 'web development services, ecommerce development, custom software development, web hosting, technical seo, odiseacloud', canonical, prefix, extra: jsonLd(schema) }, renderHeadAnalytics)}
<body class="agency-page services-en-page">

  ${renderHeader('servicios', prefix, 'en')}

  <main>
    <section class="ag-hero ag-hero-compact">
      <div class="container">
        <span class="ag-kicker">Services</span>
        <h1>Web, software and cloud services under one roof</h1>
        <p>${data.services.length} services covering design, development, infrastructure and ongoing care. Pick one, or let us combine them into a single plan for your business.</p>
        <nav class="ag-chips ag-chips-nav" aria-label="Service areas">${data.categories.map(category => `<a href="#area-${category.id}">${CATEGORIES_EN[category.id]}</a>`).join('')}</nav>
      </div>
    </section>

    ${data.categories.map((category, index) => `<section class="ag-section${index % 2 ? ' ag-soft' : ''}" id="area-${category.id}">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">0${index + 1}</span><h2>${CATEGORIES_EN[category.id]}</h2></div></div>
        <div class="ag-service-grid">
          ${data.services.filter(s => s.category === category.id).map(s => {
            const t = SERVICES_EN[s.slug];
            const from = startingPrice(s.slug);
            const unit = from ? UNIT_EN[from.unit] : '';
            return `<article class="ag-service" id="${s.slug}">
            <span class="ag-service-icon" aria-hidden="true">${serviceMenuIcons[s.slug]}</span>
            <h3><a href="${s.slug}/">${t.name}</a></h3>
            <p>${t.desc}</p>
            <ul>${t.points.map(point => `<li>${icon('check')}<span>${point}</span></li>`).join('')}</ul>
            ${from ? `<p class="ag-price">From <strong>S/ ${from.amount}</strong>${unit ? ` <small>${unit}</small>` : ''} <small>(PEN)</small></p>` : '<p class="ag-price"><small>Priced per project</small></p>'}
            <div class="ag-service-links"><a class="ag-cta ag-cta-sm" href="../contact/?service=${s.slug}#form">Request a quote</a><a href="${s.slug}/">Plans and details ↗</a></div>
          </article>`;
          }).join('')}
        </div>
      </div>
    </section>`).join('')}

    <section class="ag-close">
      <div class="container ag-close-inner">
        <div><h2>Not sure which service you need?</h2><p>Tell us what you want to achieve and we’ll recommend the right combination, with scope and price in writing.</p></div>
        <div class="ag-actions"><a class="ag-cta" href="../contact/">Get a free proposal ${icon('arrowRight')}</a></div>
      </div>
    </section>
  </main>

  ${renderFooter(prefix, { lang: 'en' })}

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// SOLUCIONES POR SECTOR (/soluciones/)
// ---------------------------------------------------------------------------
// Servicios recomendados, resultados y caso real (si existe) para cada sector.
const SECTOR_PLANS = {
  empresas: { visual: 'sistemas-web', slugs: ['desarrollo-web', 'correo-corporativo', 'sistemas-web', 'servidores-vps'], caseId: 'ciard',
    outcomes: ['Web corporativa rápida que transmite confianza', 'Correo con tu dominio y entrega segura (SPF/DKIM)', 'Sistemas internos para ordenar tus procesos'] },
  emprendedores: { visual: 'desarrollo-web', slugs: ['desarrollo-web', 'dominios', 'hosting-web', 'tiendas-virtuales'], caseId: 'transportes-huancas',
    outcomes: ['Landing page lista para recibir consultas', 'Botón de WhatsApp para vender desde el primer día', 'Dominio y hosting que crecen contigo'] },
  tiendas: { visual: 'tiendas-virtuales', slugs: ['tiendas-virtuales', 'integraciones-automatizaciones', 'optimizacion-velocidad', 'seo-tecnico'],
    outcomes: ['Catálogo, carrito y pedidos en un solo lugar', 'Pagos con Izipay, Yape, Plin y transferencias', 'Tienda rápida y preparada para Google'] },
  educativas: { visual: 'aulas-virtuales', slugs: ['aulas-virtuales', 'desarrollo-aplicaciones-moviles', 'hosting-web', 'correo-corporativo'], caseId: 'tmarc',
    outcomes: ['Aula virtual con cursos, tareas y evaluaciones', 'Clases en vivo por Zoom o Google Meet', 'Certificados digitales con validación'] },
  capacitacion: { visual: 'integraciones-automatizaciones', slugs: ['aulas-virtuales', 'tiendas-virtuales', 'integraciones-automatizaciones'], caseId: 'tmarc',
    outcomes: ['Venta de cursos con acceso tras el pago', 'Seguimiento del progreso de cada alumno', 'Inscripciones y avisos automatizados'] },
  profesionales: { visual: 'seo-tecnico', slugs: ['desarrollo-web', 'dominios', 'correo-corporativo', 'seo-tecnico'],
    outcomes: ['Web personal con tu trayectoria y servicios', 'Formulario y agenda por WhatsApp', 'Presencia profesional en Google'] }
};

function renderSolutions(ctx) {
  const { data, icon, renderHeader, renderFooter, renderHeadAnalytics, serviceMenuIcons } = ctx;
  const { details, mockup } = require('./service-mockups');
  const prefix = '../';
  const canonical = 'https://odiseacloud.com/soluciones/';
  const title = 'Soluciones digitales por sector | OdiseaCloud Perú';
  const description = 'Soluciones web y software a medida para pymes, emprendedores, comercios, institutos educativos y profesionales en Perú y Latinoamérica.';
  const service = slug => data.services.find(s => s.slug === slug);
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', '@id': `${canonical}#sectores`, name: 'Soluciones por sector',
    itemListElement: data.sectors.map((sec, i) => ({ '@type': 'ListItem', position: i + 1, name: sec.title, url: `${canonical}#${sec.id}` })) };
  const extra = `<link rel="stylesheet" href="${prefix}assets/css/service-mockups.css">\n  <link rel="stylesheet" href="${prefix}assets/css/card-motion.css">\n  ${jsonLd(schema)}`;

  return `${head({ lang: 'es', title, description, keywords: 'soluciones digitales empresas, software por sector, páginas web pymes, plataformas educativas perú, tienda virtual para negocios', canonical, prefix, extra }, renderHeadAnalytics)}
<body class="agency-page solutions-page">

  ${renderHeader('soluciones', prefix)}

  <main>
    <section class="ag-hero ag-hero-compact">
      <div class="container">
        <span class="ag-kicker">Soluciones por sector</span>
        <h1>Tecnología pensada para tu tipo de negocio</h1>
        <p>Cada industria tiene retos distintos. Combinamos diseño, desarrollo e infraestructura en una solución concreta para el tuyo, con alcance y precio por escrito.</p>
        <nav class="ag-chips ag-chips-nav" aria-label="Sectores">${data.sectors.map(sec => `<a href="#${sec.id}">${sec.title}</a>`).join('')}</nav>
      </div>
    </section>

    ${data.sectors.map((sec, index) => {
      const plan = SECTOR_PLANS[sec.id] || { slugs: [], outcomes: [] };
      const primary = plan.slugs[0];
      const caseStudy = plan.caseId && data.portfolioClients.find(p => p.id === plan.caseId);
      const from = primary && startingPrice(primary);
      return `<section class="ag-section ag-sector${index % 2 ? ' ag-soft is-flipped' : ''}" id="${sec.id}">
      <div class="container ag-sector-grid">
        <div class="ag-sector-copy">
          <div class="ag-sector-head"><span class="ag-service-icon" aria-hidden="true">${primary ? serviceMenuIcons[primary] : icon('globe')}</span><span class="ag-num">0${index + 1}</span></div>
          <h2>${sec.title}</h2>
          <p class="ag-sector-need"><strong>El reto:</strong> ${sec.need}</p>
          <p>${sec.solution}</p>
          <ul class="ag-outcomes">${plan.outcomes.map(item => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>
          <div class="ag-sector-services"><span>Servicios recomendados</span><div>${plan.slugs.map(slug => `<a href="../servicios/${slug}/">${service(slug).shortName}</a>`).join('')}</div></div>
          <div class="ag-actions">
            <a class="ag-cta" href="../contacto/?servicio=${primary}#formulario">Cotizar para mi sector ${icon('arrowRight')}</a>
            <a class="ag-link" href="#" data-whatsapp="${esc(`${data.company.name}: Hola, pertenezco al sector de ${sec.title} y quisiera asesoría sobre soluciones para mi negocio.`)}" data-cta="WhatsApp sector ${sec.title}">${icon('whatsapp')} Consultar por WhatsApp</a>
          </div>
        </div>
        <div class="ag-sector-visual">
          <a class="ag-sector-mock" href="../servicios/${plan.visual}/" aria-label="Ver ${service(plan.visual).shortName}">${mockup(details[plan.visual][1], icon)}</a>
          ${from ? `<span class="ag-sector-price">${service(primary).shortName} desde <b>S/ ${from.amount}</b></span>` : ''}
          ${caseStudy ? `<a class="ag-sector-case" href="../portafolio/#${caseStudy.id}"><img src="${prefix}${caseStudy.image.replace(/^\//, '')}" alt="${esc(caseStudy.imageAlt)}" width="${caseStudy.imageWidth || 1440}" height="${caseStudy.imageHeight}" loading="lazy" decoding="async"><span><small>Caso real</small><b>${caseStudy.name} ↗</b></span></a>` : ''}
        </div>
      </div>
    </section>`;
    }).join('')}

    <section class="ag-section ag-dark">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">Cómo lo resolvemos</span><h2>De tu reto a una solución en marcha</h2></div><a href="../nosotros/">Conoce al equipo ↗</a></div>
        <ol class="ag-steps">
          ${[['Diagnóstico', 'Conversamos sobre tu negocio, tus clientes y lo que hoy te quita tiempo o ventas.'], ['Propuesta', 'Te recomendamos la combinación de servicios adecuada, con alcance, plazo y precio por escrito.'], ['Construcción', 'Diseñamos y desarrollamos mostrándote avances reales antes de publicar.'], ['Acompañamiento', 'Publicamos, te capacitamos y seguimos contigo con soporte y mantenimiento.']]
            .map(([t, d], i) => `<li><span class="ag-num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="ag-close">
      <div class="container ag-close-inner">
        <div><h2>¿No encuentras tu sector?</h2><p>Estudiamos tu modelo de negocio y diseñamos una solución a medida de tus procesos y tu presupuesto.</p></div>
        <div class="ag-actions">
          <a class="ag-cta" href="#" data-whatsapp="${esc(`${data.company.name}: Hola, quisiera conversar sobre una solución digital especializada para mi empresa.`)}" data-cta="WhatsApp soluciones">${icon('whatsapp')} Conversar por WhatsApp</a>
          <a class="ag-link" href="../contacto/">Ir al formulario ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(prefix)}

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// PÁGINA DE SERVICIO EN INGLÉS (/en/services/<slug>/)
// ---------------------------------------------------------------------------
function renderServicePageEn(ctx, service) {
  const { data, icon, renderHeader, renderFooter, renderHeadAnalytics, serviceMenuIcons } = ctx;
  const { SERVICE_PAGES_EN, OFFERS_EN, UNIT_EN: UNITS } = require('./en-content');
  const { details, mockup } = require('./service-mockups');
  const slug = service.slug;
  const page = SERVICE_PAGES_EN[slug];
  const t = SERVICES_EN[slug];
  const prefix = '../../../';
  const canonical = `https://odiseacloud.com/en/services/${slug}/`;
  const from = startingPrice(slug);
  const plans = offers.filter(offer => offer.slug === slug).map(offer => {
    const [name, scope, note] = OFFERS_EN[`${slug}|${offer.name}`] || [offer.name, offer.scope, offer.note || ''];
    return { name, scope, note, price: offer.price ? Number(offer.price).toLocaleString('en-US') : null, unit: UNITS[offer.unit] || '' };
  });
  const related = data.services.filter(s => s.category === service.category && s.slug !== slug).slice(0, 3);
  const waMsg = `OdiseaCloud: Hi, I'm interested in ${t.name.toLowerCase()} and would like a quote.`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': `${canonical}#service`, name: t.name, serviceType: t.short, description: page.description, url: canonical, inLanguage: 'en',
      provider: { '@id': 'https://odiseacloud.com/#organization' }, areaServed: [{ '@type': 'Country', name: 'Peru' }, { '@type': 'Place', name: 'Latin America' }, { '@type': 'Place', name: 'Worldwide (remote)' }],
      ...(plans.some(p => p.price) ? { offers: plans.filter(p => p.price).map(p => ({ '@type': 'Offer', name: p.name, description: p.scope, price: p.price.replace(/,/g, ''), priceCurrency: 'PEN', url: canonical, availability: 'https://schema.org/InStock' })) } : {}) },
    { '@type': 'FAQPage', '@id': `${canonical}#faq`, mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ] };
  const extra = `<link rel="stylesheet" href="${prefix}assets/css/service-mockups.css">\n  <link rel="stylesheet" href="${prefix}assets/css/card-motion.css">\n  ${jsonLd(schema)}`;

  return `${head({ lang: 'en', title: page.title, description: page.description, keywords: `${t.short.toLowerCase()}, ${t.name.toLowerCase()}, ${t.short.toLowerCase()} peru, odiseacloud`, canonical, prefix, extra }, renderHeadAnalytics)}
<body class="agency-page service-en-page">

  ${renderHeader('servicios', prefix, 'en')}

  <main>
    <section class="ag-hero ag-svc-hero">
      <div class="container ag-hero-grid">
        <div>
          <nav class="ag-crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span>/</span><a href="../">Services</a><span>/</span><span aria-current="page">${t.short}</span></nav>
          <span class="ag-kicker">${CATEGORIES_EN[service.category]}</span>
          <h1>${page.h1}</h1>
          <p>${page.intro}</p>
          ${from ? `<p class="ag-svc-from">From <strong>S/ ${from.amount}</strong> <small>${UNITS[from.unit] || ''} · PEN</small></p>` : '<p class="ag-svc-from"><small>Quoted per project — free proposal in 24 business hours</small></p>'}
          <div class="ag-actions">
            <a class="ag-cta" href="../../contact/?service=${slug}#form" data-cta="EN quote ${slug}">Get a free quote ${icon('arrowRight')}</a>
            <a class="ag-link" href="#" data-whatsapp="${esc(waMsg)}" data-cta="EN WhatsApp ${slug}">${icon('whatsapp')} Chat on WhatsApp</a>
          </div>
          <ul class="ag-svc-trust"><li>${icon('check')}<span>Scope and price in writing</span></li><li>${icon('check')}<span>English &amp; Spanish</span></li><li>${icon('check')}<span>Remote delivery from Lima, Peru</span></li></ul>
        </div>
        <div class="ag-svc-visual" aria-hidden="true">${mockup(details[slug][1], icon)}</div>
      </div>
    </section>

    <section class="ag-section">
      <div class="container ag-svc-split">
        <div><span class="ag-eyebrow">What’s included</span><h2>Everything you need, delivered end to end</h2><p class="ag-svc-lead">${t.desc}</p></div>
        <ul class="ag-outcomes ag-svc-included">${page.included.map(item => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>
      </div>
    </section>

    ${plans.length ? `<section class="ag-section ag-soft" id="pricing">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">Pricing</span><h2>Transparent starting prices</h2></div><p class="ag-svc-note">Prices in Peruvian soles (PEN). International clients: we confirm currency and payment method in your proposal.</p></div>
        <div class="ag-plans">${plans.map((p, i) => `<article class="ag-plan${plans.length > 1 && i === plans.length - 1 && p.price ? ' is-featured' : ''}">
          <h3>${p.name}</h3>
          <p class="ag-plan-price">${p.price ? `<span>From</span> <strong>S/ ${p.price}</strong> <small>${p.unit}</small>` : '<strong>Custom quote</strong>'}</p>
          <p>${p.scope}</p>
          ${p.note ? `<p class="ag-plan-note">${p.note}</p>` : ''}
          <a class="ag-cta ag-cta-sm" href="../../contact/?service=${slug}#form" data-cta="EN plan ${slug} ${esc(p.name)}">Request this plan</a>
        </article>`).join('')}</div>
      </div>
    </section>` : ''}

    <section class="ag-section">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">Who it’s for</span><h2>Built for businesses like yours</h2></div></div>
        <div class="ag-service-grid">${page.audience.map(([title, text], i) => `<article class="ag-service"><span class="ag-num">0${i + 1}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="ag-section ag-dark">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">How we work</span><h2>From first call to launch</h2></div></div>
        <ol class="ag-steps">${[['Discovery', 'A short call to understand your goals, audience and deadline.'], ['Proposal', 'Scope, timeline and price in writing before you commit.'], ['Build', 'We design and develop, sharing real progress along the way.'], ['Launch & care', 'We publish, train your team and stay available for support.']].map(([title, text], i) => `<li><span class="ag-num">0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
      </div>
    </section>

    <section class="ag-section">
      <div class="container ag-faq-wrap">
        <div><span class="ag-eyebrow">FAQ</span><h2>Common questions</h2></div>
        <div class="faq-list">
          ${page.faqs.map(([q, a], i) => `<div class="faq-item"><button class="faq-question" type="button" aria-expanded="false" id="svc-faq-q-${i}" aria-controls="svc-faq-a-${i}"><span>${q}</span><span class="faq-icon">${icon('chevronDown')}</span></button><div class="faq-answer" id="svc-faq-a-${i}" aria-labelledby="svc-faq-q-${i}"><p>${a}</p></div></div>`).join('')}
        </div>
      </div>
    </section>

    ${related.length ? `<section class="ag-section ag-soft">
      <div class="container">
        <div class="ag-heading"><div><span class="ag-eyebrow">Related services</span><h2>Often combined with</h2></div><a href="../">All services ↗</a></div>
        <div class="ag-service-grid">${related.map(r => `<article class="ag-service"><span class="ag-service-icon" aria-hidden="true">${serviceMenuIcons[r.slug]}</span><h3><a href="../${r.slug}/">${SERVICES_EN[r.slug].name}</a></h3><p>${SERVICES_EN[r.slug].desc}</p></article>`).join('')}</div>
      </div>
    </section>` : ''}

    <section class="ag-close">
      <div class="container ag-close-inner">
        <div><h2>Ready to get started?</h2><p>Tell us about your project and receive a proposal with scope, timeline and price — no commitment.</p></div>
        <div class="ag-actions">
          <a class="ag-cta" href="../../contact/?service=${slug}#form" data-cta="EN close ${slug}">Get a free quote ${icon('arrowRight')}</a>
          <a class="ag-link" href="#" data-whatsapp="${esc(waMsg)}" data-cta="EN close WhatsApp ${slug}">${icon('whatsapp')} WhatsApp</a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(prefix, { lang: 'en' })}

</body>
</html>`;
}

module.exports = { renderAbout, renderContact, renderServicesEn, renderServicePageEn, renderSolutions, startingPrice };
