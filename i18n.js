/**
 * ODISEACLOUD - Idiomas del sitio (es por defecto, en bajo /en/).
 * Textos compartidos (cabecera, pie, chat flotante), equivalencias de URL
 * para hreflang y el selector de idioma, y nombres de servicios en inglés.
 */

const SITE = 'https://odiseacloud.com';

// Páginas con traducción equivalente: se enlazan entre sí con hreflang.
const PAIRS = [
  ['/', '/en/'],
  ['/nosotros/', '/en/about/'],
  ['/servicios/', '/en/services/'],
  ['/contacto/', '/en/contact/']
];

/** Devuelve las rutas equivalentes de una página y si existe traducción real. */
function alternatesFor(pathname) {
  const isEn = pathname === '/en/' || pathname.startsWith('/en/');
  const pair = PAIRS.find(([es, en]) => (isEn ? en : es) === pathname);
  if (pair) return { es: pair[0], en: pair[1], paired: true, lang: isEn ? 'en' : 'es' };
  // Cada servicio tiene su página en ambos idiomas: /servicios/<slug>/ <-> /en/services/<slug>/
  const service = pathname.match(isEn ? /^\/en\/services\/([^/]+)\/$/ : /^\/servicios\/([^/]+)\/$/);
  if (service && SERVICES_EN[service[1]]) return { es: `/servicios/${service[1]}/`, en: `/en/services/${service[1]}/`, paired: true, lang: isEn ? 'en' : 'es' };
  if (isEn) return { es: '/', en: pathname, paired: false, lang: 'en' };
  return { es: pathname, en: '/en/', paired: false, lang: 'es' };
}

/** Sustituye los marcadores del selector de idioma por las URL reales. */
function resolveLangLinks(html, pathname) {
  const alt = alternatesFor(pathname);
  return html.replace(/__ALT_ES__/g, alt.es).replace(/__ALT_EN__/g, alt.en);
}

const UI = {
  es: {
    htmlLang: 'es', locale: 'es_PE', inLanguage: 'es-PE',
    home: 'Inicio', about: 'Nosotros', services: 'Servicios', work: 'Portafolio', sectors: 'Soluciones', contact: 'Contacto',
    homeAria: 'OdiseaCloud - Inicio', mainNav: 'Navegación principal',
    megaKicker: 'EXPLORA NUESTRAS SOLUCIONES', megaLead: 'De tu próxima web a toda tu operación digital.',
    megaAll: n => `Ver los ${n} servicios`, megaHelpKicker: '¿POR DÓNDE EMPEZAR?', megaHelpTitle: 'Tu idea tiene un siguiente paso.',
    megaHelpText: 'Cuéntanos qué necesita tu negocio y definimos contigo la solución.', megaHelpCta: 'Conversemos',
    megaBottom: 'Desde Perú · Atención remota en Latinoamérica', megaFeatKicker: 'MÁS SOLICITADO', megaFeatCta: 'Ver planes', megaFrom: 'Desde', megaProjects: 'Conoce nuestros proyectos ↗',
    quote: 'Solicitar cotización', openMenu: 'Abrir menú de navegación', closeMenu: 'Cerrar menú', mobileMenu: 'Menú móvil',
    catalog: 'Catálogo de Servicios', toggleServices: 'Desplegar servicios', sectorsLong: 'Soluciones por Sector',
    directLine: 'Atención directa:', langLabel: 'Idioma',
    waHeader: 'Hola, quisiera solicitar una cotización para un proyecto para mi empresa.',
    waMobile: 'Hola, quisiera solicitar una cotización para mi empresa.',
    // Pie de página
    footerDesc: 'Agencia tecnológica especializada en desarrollo web de alto rendimiento, comercio electrónico, sistemas cloud y automatización de procesos para empresas en Perú y Latinoamérica.',
    payments: 'Medios de pago & transferencias:', colDev: 'Desarrollo Web & Apps', colCloud: 'Cloud & Infraestructura', colCompany: 'Compañía', colContact: 'Atención & Contacto',
    fAbout: 'Sobre Nosotros', fWork: 'Portafolio de Proyectos', fSectors: 'Soluciones por Sector', fCatalog: n => `Catálogo de ${n} servicios &rarr;`, fContact: 'Cotizaciones y Contacto',
    waNow: 'WhatsApp Inmediato', waAvg: 'Respuesta promedio &lt; 15 min', mailOfficial: 'Correo Oficial', mailBiz: 'Atención a empresas',
    avail: 'Servicios disponibles 24/7', availSub: 'Plataformas y sistemas en línea todo el día.', hq: 'Sede principal:', hqText: 'Lima, Perú 🇵🇪 • Cobertura en toda Latinoamérica',
    waFooter: 'Hola, quisiera hacer una consulta comercial sobre sus servicios.', mailFooter: 'Consulta comercial desde el sitio web.',
    rights: 'Todos los derechos reservados. Desarrollado con tecnología web y cloud de alto rendimiento.',
    terms: 'Términos de servicio', privacy: 'Política de privacidad', cookies: 'Política de cookies', claims: 'Libro de Reclamaciones',
    up: 'Subir', upAria: 'Volver arriba',
    chatTitle: 'Conversemos', chatSub: 'OdiseaCloud · disponibles 24/7', chatClose: 'Cerrar ventana de contacto', chatKicker: 'ATENCIÓN PERSONALIZADA',
    chatQ: '¿Qué proyecto tienes en mente?', chatHint: 'Escríbenos y te ayudamos a encontrar el siguiente paso.', chatCta: 'Escribir por WhatsApp',
    chatHours: 'Atención comercial en horario de oficina', chatOpen: 'Abrir ventana de contacto por WhatsApp',
    waChat: 'Hola, estoy navegando en su sitio web y quisiera hacer una consulta sobre sus servicios.'
  },
  en: {
    htmlLang: 'en', locale: 'en_US', inLanguage: 'en',
    home: 'Home', about: 'About', services: 'Services', work: 'Work', sectors: 'Industries', contact: 'Contact',
    homeAria: 'OdiseaCloud - Home', mainNav: 'Main navigation',
    megaKicker: 'EXPLORE OUR SERVICES', megaLead: 'From your next website to your whole digital operation.',
    megaAll: n => `See all ${n} services`, megaHelpKicker: 'NOT SURE WHERE TO START?', megaHelpTitle: 'Your idea has a next step.',
    megaHelpText: 'Tell us what your business needs and we will shape the right solution with you.', megaHelpCta: "Let's talk",
    megaBottom: 'Based in Peru · Remote delivery worldwide', megaFeatKicker: 'MOST REQUESTED', megaFeatCta: 'See details', megaFrom: 'From', megaProjects: 'See our work ↗',
    quote: 'Request a quote', openMenu: 'Open navigation menu', closeMenu: 'Close menu', mobileMenu: 'Mobile menu',
    catalog: 'All services', toggleServices: 'Expand services', sectorsLong: 'Industries',
    directLine: 'Direct line:', langLabel: 'Language',
    waHeader: "Hi OdiseaCloud, I'd like to request a quote for a project for my company.",
    waMobile: "Hi OdiseaCloud, I'd like to request a quote for my company.",
    footerDesc: 'Technology agency focused on high-performance websites, e-commerce, custom software, cloud infrastructure and process automation for companies in Peru, Latin America and beyond.',
    payments: 'Payment methods:', colDev: 'Web & App Development', colCloud: 'Cloud & Infrastructure', colCompany: 'Company', colContact: 'Get in touch',
    fAbout: 'About us', fWork: 'Selected work', fSectors: 'Industries', fCatalog: n => `All ${n} services &rarr;`, fContact: 'Contact & quotes',
    waNow: 'WhatsApp', waAvg: 'Fast replies during business hours', mailOfficial: 'Email', mailBiz: 'For businesses',
    avail: 'Platforms online 24/7', availSub: 'Hosting and systems monitored around the clock.', hq: 'Headquarters:', hqText: 'Lima, Peru 🇵🇪 • Remote delivery worldwide',
    waFooter: "Hi OdiseaCloud, I'd like to ask about your services.", mailFooter: 'Business inquiry from the website.',
    rights: 'All rights reserved. Built with high-performance web and cloud technology.',
    terms: 'Terms of service (ES)', privacy: 'Privacy policy (ES)', cookies: 'Cookie policy (ES)', claims: 'Complaints book (ES)',
    up: 'Top', upAria: 'Back to top',
    chatTitle: "Let's talk", chatSub: 'OdiseaCloud · English & Spanish', chatClose: 'Close contact window', chatKicker: 'PERSONAL SUPPORT',
    chatQ: 'What are you planning to build?', chatHint: 'Message us and we will help you find the next step.', chatCta: 'Chat on WhatsApp',
    chatHours: 'Sales team available during business hours (Lima, GMT-5)', chatOpen: 'Open WhatsApp contact window',
    waChat: "Hi OdiseaCloud, I'm browsing your website and I'd like to ask about your services."
  }
};

const CATEGORIES_EN = {
  'desarrollo-web': 'Web Development',
  'plataformas-sistemas': 'Platforms & Systems',
  'infraestructura-cloud': 'Cloud Infrastructure',
  'seguridad-mantenimiento': 'Security & Maintenance',
  'optimizacion-digital': 'Digital Optimization'
};

const SERVICES_EN = {
  'desarrollo-web': { short: 'Web Development', name: 'Website design and development', desc: 'Custom business websites and landing pages: responsive design, contact forms, WhatsApp integration and technical SEO from day one.', points: ['Custom design, no heavy templates', 'Mobile-first and fast', 'Contact forms and analytics'] },
  'tiendas-virtuales': { short: 'Online Stores', name: 'E-commerce and online stores', desc: 'Online stores with product catalogs, cart, order management and payment gateways, or a simpler WhatsApp ordering flow.', points: ['Catalog and inventory', 'Card payments and local wallets', 'Order and shipping management'] },
  'rediseno-web': { short: 'Website Redesign', name: 'Website redesign', desc: 'We modernize the look, technology and structure of an existing website while protecting the search rankings you already have.', points: ['New visual identity', 'Faster, cleaner code', 'Redirects that keep your SEO'] },
  'sistemas-web': { short: 'Custom Software', name: 'Custom web systems', desc: 'Web applications and admin dashboards built around your processes: roles, reports, approvals and integrations.', points: ['MVP first, then iterate', 'Roles and permissions', 'APIs and integrations'] },
  'aulas-virtuales': { short: 'E-learning Platforms', name: 'Virtual classrooms and e-learning', desc: 'Learning platforms for schools, academies and companies: courses, assessments, live classes and certificates.', points: ['Courses and assessments', 'Zoom / Google Meet classes', 'Certificates with QR validation'] },
  'integraciones-automatizaciones': { short: 'Automation & CRM', name: 'Integrations and automation', desc: 'Connect forms, sales, email, CRM and your online store so repetitive tasks run on their own.', points: ['CRM and ERP integrations', 'Webhooks and REST APIs', 'WhatsApp Business workflows'] },
  'hosting-web': { short: 'Web Hosting', name: 'High-performance web hosting', desc: 'Reliable hosting with cPanel, NVMe SSD storage, free SSL certificates, daily backups and human support.', points: ['NVMe SSD and cPanel', 'Free SSL certificates', 'Free migration on request'] },
  'correo-corporativo': { short: 'Business Email', name: 'Business email', desc: 'Mailboxes on your own domain (you@yourcompany.com) with SPF, DKIM and DMARC configured for reliable delivery.', points: ['Your own domain', 'SPF / DKIM / DMARC', 'Webmail and mobile setup'] },
  'dominios': { short: 'Domains', name: 'Domain registration and management', desc: 'Register, renew and manage .com, .pe and global domains, with DNS configured correctly from the start.', points: ['.com, .pe and more', 'DNS management', 'Transfers handled for you'] },
  'servidores-vps': { short: 'VPS Servers', name: 'VPS and cloud servers', desc: 'Setup and hardening of Linux virtual private servers for demanding apps, with Docker, Nginx and monitoring.', points: ['Ubuntu / Linux setup', 'Docker and Nginx', 'Security hardening'] },
  'mantenimiento-web': { short: 'Website Maintenance', name: 'Ongoing website maintenance', desc: 'Regular updates of your platform and plugins, backups, incident resolution and priority technical support.', points: ['Updates and backups', 'Uptime checks', 'Priority support'] },
  'seguridad-web': { short: 'Web Security', name: 'Web security and malware cleanup', desc: 'Access hardening, protection against attacks, malware removal and authorized vulnerability reviews.', points: ['Malware removal', 'WAF and security headers', 'Access hardening'] },
  'migracion-web': { short: 'Website Migration', name: 'Website migration', desc: 'Safe transfer of websites, stores and databases to a new host without data loss or extended downtime.', points: ['Files, databases and email', 'DNS cut-over planned', 'Post-migration checks'] },
  'optimizacion-velocidad': { short: 'Speed Optimization', name: 'Speed and Core Web Vitals optimization', desc: 'Faster load times through image compression, caching, CDN and code optimization, especially on mobile.', points: ['Core Web Vitals', 'WebP images and caching', 'CDN setup'] },
  'seo-tecnico': { short: 'Technical SEO', name: 'Technical SEO', desc: 'Structured data, sitemaps, metadata and technical fixes that help search engines crawl and understand your site.', points: ['Schema.org markup', 'Sitemaps and robots.txt', 'Search Console setup'] },
  'desarrollo-aplicaciones-moviles': { short: 'Mobile Apps', name: 'Mobile app development', desc: 'Custom Android and iOS apps. We design the first version and connect it to the systems your business already uses.', points: ['Android and iOS', 'Connected to your systems', 'Design to store release'] }
};

// Descripción corta de cada servicio en el menú desplegable [es, en].
const MENU_DESC = {
  'desarrollo-web': ['Webs corporativas y landing pages', 'Business sites and landing pages'],
  'tiendas-virtuales': ['Vende online con pagos y pedidos', 'Sell online with payments'],
  'rediseno-web': ['Moderniza tu web sin perder SEO', 'Modernize without losing SEO'],
  'sistemas-web': ['Paneles y software a medida', 'Dashboards and custom software'],
  'aulas-virtuales': ['Cursos, clases y certificados', 'Courses, classes, certificates'],
  'integraciones-automatizaciones': ['Conecta CRM, ventas y correo', 'Connect CRM, sales and email'],
  'desarrollo-aplicaciones-moviles': ['Apps para Android e iOS', 'Android and iOS apps'],
  'hosting-web': ['cPanel, discos NVMe y SSL gratis', 'cPanel, NVMe and free SSL'],
  'correo-corporativo': ['Correo con tu propio dominio', 'Email on your own domain'],
  'dominios': ['.com, .pe y más extensiones', '.com, .pe and more'],
  'servidores-vps': ['Servidores Linux administrados', 'Managed Linux servers'],
  'mantenimiento-web': ['Actualizaciones y soporte', 'Updates and support'],
  'seguridad-web': ['Limpieza de malware y protección', 'Malware cleanup and hardening'],
  'migracion-web': ['Cambia de hosting sin caídas', 'Switch hosts without downtime'],
  'optimizacion-velocidad': ['Carga rápida y Core Web Vitals', 'Faster loads, Core Web Vitals'],
  'seo-tecnico': ['Que Google entienda tu web', 'Help Google understand your site']
};

// Áreas de servicio usadas en la portada y en Nosotros.
const SERVICE_GROUPS = [
  { id: 'web', icon: 'globe', slugs: ['desarrollo-web', 'tiendas-virtuales', 'rediseno-web'],
    es: ['Web y comercio', 'Presenta tus servicios, recibe consultas o vende con un catálogo y pagos en línea.'],
    en: ['Web & commerce', 'Present your services, capture leads or sell online with a catalog and payments.'] },
  { id: 'apps', icon: 'layers', slugs: ['desarrollo-aplicaciones-moviles', 'sistemas-web', 'integraciones-automatizaciones', 'aulas-virtuales'],
    es: ['Apps y sistemas', 'Gestiona pedidos, automatiza tareas o imparte cursos desde una plataforma propia.'],
    en: ['Apps & systems', 'Manage orders, automate tasks or teach courses from a platform of your own.'] },
  { id: 'cloud', icon: 'server', slugs: ['hosting-web', 'dominios', 'correo-corporativo', 'servidores-vps'],
    es: ['Infraestructura cloud', 'Registra tu dominio, aloja tu web y crea cuentas de correo para tu equipo.'],
    en: ['Cloud infrastructure', 'Register your domain, host your website and set up email for your team.'] },
  { id: 'care', icon: 'shield-check', slugs: ['mantenimiento-web', 'seguridad-web', 'migracion-web', 'optimizacion-velocidad', 'seo-tecnico'],
    es: ['Soporte y SEO', 'Resuelve fallos de seguridad, acelera la carga y facilita que Google encuentre tus páginas.'],
    en: ['Care & SEO', 'Fix security issues, speed up loading and help Google find and understand your pages.'] }
];

const PORTFOLIO_EN = {
  ciard: { service: 'Web hosting', description: 'We host the institutional website of CIARD, an international center for arbitration, conflict resolution and dispute boards.', imageAlt: 'CIARD homepage with services navigation' },
  tmarc: { service: 'E-learning platform', description: 'TMARC’s virtual campus for professional training, with a public course catalog, course pages and student access.', imageAlt: 'TMARC virtual campus homepage with course access' },
  'transportes-huancas': { service: 'Website development', description: 'Website for a passenger transport company in northern Peru: routes, fleet overview and trip quotes via WhatsApp.', imageAlt: 'Transportes Huancas homepage with a fleet vehicle and main routes' }
};

module.exports = { SITE, PAIRS, UI, MENU_DESC, CATEGORIES_EN, SERVICES_EN, SERVICE_GROUPS, PORTFOLIO_EN, alternatesFor, resolveLangLinks };
