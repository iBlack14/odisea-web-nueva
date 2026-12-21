/**
 * ODISEACLOUD - Generador de Páginas Estáticas con URLs Limpias (Sin .html)
 * Genera HTML5 semántico, optimizado para SEO, con Schema.org y URLs amigables
 */

const fs = require('fs');
const path = require('path');
const renderTech = require('./tech-icons');
const renderFeatures = require('./service-features');
const renderCatalog = require('./catalog-page');
const serviceMockups = require('./service-mockups');
const renderDomainPanel = require('./domain-panel');
const serviceSections = require('./service-sections');
const renderSystemsPage = require('./systems-page');
const { offers: serviceOffers, renderServicePricing, renderHeroPrice } = require('./service-pricing');
const { renderCloudHero, renderCloudFeatures } = require('./cloud-service');
const { UI, SERVICES_EN, CATEGORIES_EN, MENU_DESC, SITE, alternatesFor } = require('./i18n');
const { startingPrice } = require('./agency-pages');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'servicios.json'), 'utf8'));
// Locally bundled service icons.
const serviceMenuIcons = Object.fromEntries(data.services.map(service => [service.slug,
  fs.readFileSync(path.join(__dirname, 'assets', 'icons', 'services', `${service.slug}.svg`), 'utf8')
]));

function ensureServicePricing(html, service) {
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const title = service.seoTitle || `${service.name} en Perú | OdiseaCloud`;
  const description = service.seoDescription || service.shortDesc;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${escapeHtml(description)}">`);
  if (service.seoKeywords) {
    const kwTag = `<meta name="keywords" content="${escapeHtml(service.seoKeywords)}">`;
    if (/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?\s*>/i.test(html)) {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?\s*>/i, kwTag);
    } else {
      html = html.replace(/(<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>)/i, `$1\n  ${kwTag}`);
    }
  }

  const canonical = `https://odiseacloud.com/servicios/${service.slug}/`;
  const schemaOffers = serviceOffers.filter(offer => offer.slug === service.slug && offer.price).map(offer => ({
    '@type': 'Offer', name: offer.name, url: canonical, priceCurrency: 'PEN', price: offer.price,
    description: `${offer.unit}. ${offer.scope}${offer.note ? ` ${offer.note}` : ''}`
  }));
  let serviceSchemaUpdated = false;
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, source) => {
    try {
      const schema = JSON.parse(source);
      const nodes = Array.isArray(schema['@graph']) ? schema['@graph'] : [schema];
      const target = nodes.find(node => node['@type'] === 'Service' && node.url === canonical);
      if (!target) return tag;
      target.areaServed = [{ '@type': 'Country', name: 'Perú' }, { '@type': 'Place', name: 'Latinoamérica' }];
      if (schemaOffers.length) target.offers = schemaOffers;
      serviceSchemaUpdated = true;
      return `<script type="application/ld+json">\n${JSON.stringify(schema).replace(/</g, '\\u003c')}\n</script>`;
    } catch { return tag; }
  });
  if (!serviceSchemaUpdated) {
    const schema = {
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${canonical}#service`,
      name: service.name, serviceType: service.shortName, url: canonical, description: service.shortDesc,
      areaServed: [{ '@type': 'Country', name: 'Perú' }, { '@type': 'Place', name: 'Latinoamérica' }],
      provider: { '@type': 'Organization', '@id': 'https://odiseacloud.com/#organization', name: 'OdiseaCloud', url: 'https://odiseacloud.com/' },
      ...(schemaOffers.length ? { offers: schemaOffers } : {})
    };
    html = html.replace('</head>', `<script type="application/ld+json">\n${JSON.stringify(schema).replace(/</g, '\\u003c')}\n</script>\n</head>`);
  }
  if (['hosting-web', 'correo-corporativo'].includes(service.slug) && !html.includes('assets/css/hosting-plans.css')) {
    html = html.replace('</head>', '<link rel="stylesheet" href="../../assets/css/hosting-plans.css">\n</head>');
  }
  if (['hosting-web', 'correo-corporativo'].includes(service.slug) && !html.includes('assets/js/cloud-preview.js')) {
    html = html.replace('</head>', '<script src="../../assets/js/cloud-preview.js" defer></script>\n</head>');
  }
  if (html.includes('id="precios-servicio"')) {
    if (service.slug === 'tiendas-virtuales') {
      const heroPrice = /<a\b[^>]*class="service-hero-price(?: [^"]*)?"[^>]*href="#precios-servicio"[^>]*>[\s\S]*?<\/a>/;
      html = html.replace(heroPrice, () => renderHeroPrice(service));
    }
    const pricingSection = /<section\b(?=[^>]*class="[^"]*\bservice-pricing-section\b)[^>]*>[\s\S]*?<\/section>/;
    const existing = html.match(pricingSection);
    if (existing) {
      let updated = renderServicePricing(service);
      const order = existing[0].match(/data-service-order="[^"]+"/);
      if (order) updated = updated.replace('<section class=', `<section ${order[0]} class=`);
      html = html.replace(pricingSection, () => updated);
    }
    const currencyNote = '<p>Precios en soles peruanos (PEN). Si nos escribes desde otro país de Latinoamérica, confirmamos la moneda y la forma de pago en tu propuesta.</p>';
    if (!html.includes(currencyNote)) html = html.replace('<div class="service-pricing-assurance">', `${currencyNote}<div class="service-pricing-assurance">`);
    return html;
  }
  const stylesheet = '<link rel="stylesheet" href="../../assets/css/service-pricing.css?v=1">';
  if (!html.includes('assets/css/service-pricing.css')) html = html.replace('</head>', `${stylesheet}\n</head>`);

  const mainStart = html.indexOf('<main');
  if (mainStart < 0) return html;
  const headingEnd = html.indexOf('</h1>', mainStart);
  if (headingEnd >= 0) {
    const introEnd = html.indexOf('</p>', headingEnd);
    const sectionEnd = html.indexOf('</section>', mainStart);
    if (introEnd >= 0 && (sectionEnd < 0 || introEnd < sectionEnd)) {
      html = html.slice(0, introEnd + 4) + `\n${renderHeroPrice(service)}\n` + html.slice(introEnd + 4);
    }
  }

  const sectionEnd = html.indexOf('</section>', mainStart);
  const insertAt = sectionEnd >= 0 ? sectionEnd + '</section>'.length : html.indexOf('</main>', mainStart);
  if (insertAt >= 0) html = html.slice(0, insertAt) + `\n<!-- SERVICE-PRICING:START -->\n${renderServicePricing(service)}\n<!-- SERVICE-PRICING:END -->\n` + html.slice(insertAt);
  return html;
}

function renderServiceArt(service, prefix = '') {
  const mascot = service.mascot;
  return `<div class="service-card-art"><img src="${prefix}${mascot.image.replace(/^\//, '')}" alt="${mascot.alt}" width="${mascot.width}" height="${mascot.height}" loading="lazy" decoding="async"></div>`;
}

// Helper para iconos SVG oficiales y limpios
function getSvgIcon(name) {
  const icons = {
    users: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5v2"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>`,
    code: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/></svg>`,
    'file-text': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h6"/></svg>`,
    layers: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></svg>`,
    globe: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    'shopping-bag': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    'refresh-cw': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
    cpu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    'book-open': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    'git-merge': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>`,
    server: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`,
    mail: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    'at-sign': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>`,
    'hard-drive': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg>`,
    sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
    arrowUp: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
    book: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>`,
    shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    'shield-check': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
    lock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    shuffle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 5 5-5 5"/><path d="M4 20L21 3"/><path d="m21 16-5 5-5-5"/><path d="M15 15l-5 5H4"/></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    'trending-up': `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    check: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    whatsapp: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`,
    chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`
  };
  return icons[name] || icons.globe;
}

// Helper para Google Analytics 4 y Google Search Console
function renderHeadAnalytics() {
  const gaId = (data.company.analytics && data.company.analytics.googleAnalyticsId) ? data.company.analytics.googleAnalyticsId.trim() : '';
  const gsc = (data.company.analytics && data.company.analytics.googleSearchConsole) ? data.company.analytics.googleSearchConsole.trim() : '';
  let tags = `\n  <!-- Preconnect para recursos externos (mejora LCP) -->\n  <link rel="preconnect" href="https://www.googletagmanager.com" crossorigin>\n  <link rel="dns-prefetch" href="https://wa.me">\n  <link rel="dns-prefetch" href="https://api.whatsapp.com">`;
  if (gsc) {
    tags += `\n  <!-- Google Search Console Verification -->\n  <meta name="google-site-verification" content="${gsc}">`;
  }
  if (gaId && gaId.startsWith('G-')) {
    tags += `\n  <!-- Google Analytics 4 (GA4) -->\n  <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>\n  <script>\n    window.dataLayer = window.dataLayer || [];\n    function gtag(){dataLayer.push(arguments);}\n    gtag('js', new Date());\n    gtag('config', '${gaId}');\n  </script>`;
  }
  return tags;
}

// Generador de Header Reutilizable con URLs Limpias (bilingüe: lang = 'es' | 'en')
function renderLangSwitch(lang, extraClass = '') {
  const t = UI[lang];
  return `<div class="lang-switch ${extraClass}" role="group" aria-label="${t.langLabel}">
          <a href="__ALT_ES__" hreflang="es" lang="es" data-lang-choice="es"${lang === 'es' ? ' aria-current="true"' : ''}>ES</a>
          <a href="__ALT_EN__" hreflang="en" lang="en" data-lang-choice="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a>
        </div>`;
}

function navLinks(relativePath, lang) {
  if (lang === 'en') {
    const base = `${relativePath}en/`;
    return {
      home: base, about: `${base}about/`, services: `${base}services/`, service: slug => `${base}services/#${slug}`,
      work: `${base}#work`, contact: `${base}contact/`, sectors: null, serviceName: s => SERVICES_EN[s.slug].short,
      categoryName: c => CATEGORIES_EN[c.id] || c.name
    };
  }
  return {
    home: relativePath || './', about: `${relativePath}nosotros/`, services: `${relativePath}servicios/`, service: slug => `${relativePath}servicios/${slug}/`,
    work: `${relativePath}portafolio/`, contact: `${relativePath}contacto/`, sectors: `${relativePath}soluciones/`, serviceName: s => s.shortName,
    categoryName: c => c.name
  };
}

function renderHeader(activePage = 'inicio', relativePath = '', lang = 'es') {
  const t = UI[lang];
  const L = navLinks(relativePath, lang);
  const homeUrl = L.home;
  const isActive = page => activePage === page ? 'active' : '';
  return `
  <!-- HEADER & NAVEGACIÓN -->
  <header class="site-header">
    <div class="container navbar">
      <!-- Logotipo Oficial OdiseaCloud -->
      <a href="${homeUrl}" class="nav-brand" aria-label="${t.homeAria}">
        <img src="${relativePath}assets/images/logo.webp" alt="" class="brand-logo" width="1180" height="780">
        <span class="brand-wordmark" aria-hidden="true">Odisea<span>Cloud</span></span>
      </a>

      <!-- Menú de Navegación de Escritorio -->
      <nav class="nav-links" aria-label="${t.mainNav}">
        <a href="${homeUrl}" class="nav-link ${isActive('inicio')}">${t.home}</a>
        <a href="${L.about}" class="nav-link ${isActive('nosotros')}">${t.about}</a>
        
        <!-- Dropdown Servicios -->
        <div class="has-dropdown services-mega">
          <button type="button" class="nav-link ${isActive('servicios')}" aria-expanded="false" aria-controls="desktop-services-menu" data-mega-toggle>
            ${t.services}
            ${getSvgIcon('chevronDown')}
          </button>
          <div class="dropdown-menu services-mega-panel" id="desktop-services-menu" inert>
            <div class="mega-heading"><div><span>${t.megaKicker}</span><p>${t.megaLead}</p></div><a href="${L.services}">${t.megaAll(data.services.length)} ${getSvgIcon('arrowRight')}</a></div>
            <div class="mega-grid">${data.categories.map(category => `<section class="mega-group" data-service-area="${category.id}" aria-labelledby="mega-area-${category.id}"><h3 id="mega-area-${category.id}">${L.categoryName(category)}</h3>${data.services.filter(service => service.category === category.id).map(service => `<a href="${L.service(service.slug)}" class="mega-service"><span class="mega-service-icon" aria-hidden="true">${serviceMenuIcons[service.slug]}</span><span class="mega-service-text"><strong>${L.serviceName(service)}</strong><small>${MENU_DESC[service.slug][lang === 'en' ? 1 : 0]}</small></span><span class="mega-service-arrow" aria-hidden="true">↗</span></a>`).join('')}</section>`).join('')}<div class="mega-aside"><a class="mega-feature" href="${L.service('tiendas-virtuales')}"><span class="mega-feature-kicker">${t.megaFeatKicker}</span><strong>${L.serviceName(data.services.find(s => s.slug === 'tiendas-virtuales'))}</strong><span class="mega-feature-price">${t.megaFrom} <b>S/ ${startingPrice('tiendas-virtuales').amount}</b></span><span class="mega-feature-cta">${t.megaFeatCta} ${getSvgIcon('arrowRight')}</span></a><div class="mega-help"><span>${t.megaHelpKicker}</span><h3>${t.megaHelpTitle}</h3><p>${t.megaHelpText}</p><a href="${L.contact}">${t.megaHelpCta} ${getSvgIcon('arrowRight')}</a></div></div></div>
            <div class="mega-bottom"><span>${t.megaBottom}</span><a href="${L.work}">${t.megaProjects}</a></div>
          </div>
        </div>

        <a href="${L.work}" class="nav-link ${isActive('portafolio')}">${t.work}</a>
        ${L.sectors ? `<a href="${L.sectors}" class="nav-link ${isActive('soluciones')}">${t.sectors}</a>` : ''}
        <a href="${L.contact}" class="nav-link ${isActive('contacto')}">${t.contact}</a>
      </nav>

      <!-- Selector de idioma + Botón Destacado Solicitar Cotización -->
      <div class="nav-actions">
        ${renderLangSwitch(lang, 'lang-switch-header')}
        <a href="#" class="btn btn-whatsapp btn-header" data-whatsapp="${lang === 'en' ? t.waHeader : `${data.company.name}: ${t.waHeader}`}">
          ${getSvgIcon('whatsapp')}
          <span>${t.quote}</span>
        </a>
        <button class="mobile-toggle" aria-label="${t.openMenu}">
          ${getSvgIcon('menu')}
        </button>
      </div>
    </div>
  </header>

  <!-- Menú Móvil Lateral -->
  <div class="mobile-menu-backdrop"></div>
  <aside class="mobile-menu" aria-label="${t.mobileMenu}">
    <div class="mobile-menu-header">
      <a href="${homeUrl}" class="nav-brand mobile-menu-brand" aria-label="${t.homeAria}">
        <img src="${relativePath}assets/images/logo.webp" alt="" class="brand-logo" width="1180" height="780">
        <span class="brand-wordmark" aria-hidden="true">Odisea<span>Cloud</span></span>
      </a>
      <button class="mobile-close-btn" aria-label="${t.closeMenu}">
        ${getSvgIcon('x')}
      </button>
    </div>
    <nav class="mobile-nav-links">
      <a href="${homeUrl}" class="mobile-nav-link">${t.home}</a>
      <a href="${L.about}" class="mobile-nav-link">${t.about}</a>
      <div class="mobile-services-dropdown">
        <div class="mobile-services-row"><a href="${L.services}" class="mobile-nav-link">${t.catalog}</a><button type="button" class="mobile-services-toggle" aria-label="${t.toggleServices}" aria-expanded="false" aria-controls="mobile-services-list">${getSvgIcon('chevronDown')}</button></div>
        <div class="mobile-services-list" id="mobile-services-list" hidden>
          ${data.categories.map(category => `<section class="mobile-service-group" data-service-area="${category.id}" aria-labelledby="mobile-area-${category.id}"><h3 id="mobile-area-${category.id}">${L.categoryName(category)}</h3>${data.services.filter(service => service.category === category.id).map(service => `<a href="${L.service(service.slug)}"><span class="mobile-service-icon" aria-hidden="true">${serviceMenuIcons[service.slug]}</span><span class="mobile-service-name">${L.serviceName(service)}</span><span class="mobile-service-arrow" aria-hidden="true">↗</span></a>`).join('')}</section>`).join('')}
        </div>
      </div>
      <a href="${L.work}" class="mobile-nav-link">${t.work}</a>
      ${L.sectors ? `<a href="${L.sectors}" class="mobile-nav-link">${t.sectorsLong}</a>` : ''}
      <a href="${L.contact}" class="mobile-nav-link">${t.contact}</a>
    </nav>
    <div class="mobile-cta">
      ${renderLangSwitch(lang, 'lang-switch-mobile')}
      <a href="#" class="btn btn-whatsapp" style="width: 100%;" data-whatsapp="${lang === 'en' ? t.waMobile : `${data.company.name}: ${t.waMobile}`}">
        ${getSvgIcon('whatsapp')}
        <span>${t.quote}</span>
      </a>
      <p style="font-size: 0.85rem; text-align: center; margin-top: 14px; color: var(--color-text-muted);">
        ${t.directLine} <span class="display-whatsapp">${data.company.whatsappDisplay}</span>
      </p>
    </div>
  </aside>
  `;
}

// Generador de Footer Reutilizable con URLs Limpias y Diseño Corporativo Equilibrado
function renderClaimsCard(relativePath = '') {
  return `<a href="${relativePath}libro-de-reclamaciones/" class="footer-libro-card" title="Abrir Libro de Reclamaciones OdiseaCloud">
            <img class="libro-card-image" src="${relativePath}assets/images/logo_libro_reclam.jpg" alt="Libro de Reclamaciones OdiseaCloud" width="1080" height="419" loading="lazy" decoding="async">
          </a>`;
}

function renderFooter(relativePath = '', { autoOpenContact = true, lang = 'es' } = {}) {
  const t = UI[lang];
  const L = navLinks(relativePath, lang);
  const en = lang === 'en';
  const svc = (slug, label, extra = '') => `<li><a href="${L.service(slug)}" class="footer-link">${en ? SERVICES_EN[slug].short : label}${extra}</a></li>`;
  const brandMsg = message => en ? message : `${data.company.name}: ${message}`;
  return `
  <!-- FOOTER CORPORATIVO OFICIAL ODISEACLOUD -->
  <footer class="site-footer">
    <div class="container footer-grid">
      <!-- Columna 1: Marca, Misión y Medios de Pago -->
      <div class="footer-brand-col">
        <a href="${L.home}" class="footer-logo-link" aria-label="${t.homeAria}">
          <img src="${relativePath}assets/images/logo.webp" alt="" class="footer-logo" width="1180" height="780" loading="lazy"><span class="footer-wordmark" aria-hidden="true">Odisea<span>Cloud</span></span>
        </a>
        <p class="footer-slogan">✦ ${en ? 'Your project, without limits' : data.company.slogan}</p>
        <p class="footer-desc">
          ${t.footerDesc}
        </p>

        <!-- Métodos de Pago y Seguridad -->
        <div class="footer-trust-box">
          <span class="footer-trust-label">${t.payments}</span>
          <div class="footer-payments-list">
            <span class="pay-badge" title="Yape"><img src="${relativePath}assets/images/yape.png" alt="Yape" width="26" height="26" loading="lazy"><span>Yape</span></span>
            <span class="pay-badge" title="Plin"><img src="${relativePath}assets/images/plin.png" alt="Plin" width="26" height="26" loading="lazy"><span>Plin</span></span>
            <span class="pay-badge" title="Visa"><img src="${relativePath}assets/images/visa.svg" alt="Visa" width="32" height="20" loading="lazy"></span>
            <span class="pay-badge" title="Mastercard"><img src="${relativePath}assets/images/mastercard.svg" alt="Mastercard" width="30" height="20" loading="lazy"></span>
          </div>
        </div>
      </div>

      <!-- Columna 2: Servicios de Desarrollo & Software -->
      <div class="footer-col">
        <h4 class="footer-col-title">${t.colDev}</h4>
        <ul class="footer-links">
          ${svc('desarrollo-web', 'Diseño y desarrollo web')}
          ${svc('tiendas-virtuales', 'Tiendas virtuales (eCommerce)', ' <span class="footer-pill-tag">Top</span>')}
          ${svc('sistemas-web', 'Sistemas web a medida')}
          ${svc('desarrollo-aplicaciones-moviles', 'Desarrollo de aplicaciones móviles')}
          ${svc('aulas-virtuales', 'Aulas virtuales y eLearning')}
          ${svc('rediseno-web', 'Rediseño y modernización')}
          ${svc('integraciones-automatizaciones', 'Automatización y CRM')}
        </ul>
      </div>

      <!-- Columna 3: Servicios Cloud & Optimización -->
      <div class="footer-col">
        <h4 class="footer-col-title">${t.colCloud}</h4>
        <ul class="footer-links">
          ${svc('hosting-web', 'Hosting web SSD NVMe', ' <span class="footer-pill-cloud">NVMe</span>')}
          ${svc('servidores-vps', 'Servidores VPS y Cloud')}
          ${svc('correo-corporativo', 'Correo corporativo seguro')}
          ${svc('dominios', 'Registro de dominios')}
          ${svc('seguridad-web', 'Seguridad web & SSL')}
          ${svc('optimizacion-velocidad', 'Optimización Core Web Vitals')}
          ${svc('seo-tecnico', 'SEO técnico y visibilidad')}
        </ul>
      </div>

      <!-- Columna 4: Navegación & Empresa -->
      <div class="footer-col">
        <h4 class="footer-col-title">${t.colCompany}</h4>
        <ul class="footer-links">
          <li><a href="${L.home}" class="footer-link">${t.home}</a></li>
          <li><a href="${L.about}" class="footer-link">${t.fAbout}</a></li>
          <li><a href="${L.work}" class="footer-link">${t.fWork}</a></li>
          ${L.sectors ? `<li><a href="${L.sectors}" class="footer-link">${t.fSectors}</a></li>` : ''}
          <li><a href="${L.services}" class="footer-link footer-link-highlight">${t.fCatalog(data.services.length)}</a></li>
          <li><a href="${L.contact}" class="footer-link">${t.fContact}</a></li>
        </ul>

        <!-- Acceso al Libro de Reclamaciones Oficial -->
        <div class="footer-libro-wrap">
          ${renderClaimsCard(relativePath)}
        </div>
      </div>

      <!-- Columna 5: Contacto Directo & Atención -->
      <div class="footer-col">
        <h4 class="footer-col-title">${t.colContact}</h4>
        <div class="footer-contact-cards">
          <a href="#" class="footer-contact-box" data-whatsapp="${brandMsg(t.waFooter)}">
            <span class="footer-contact-icon-box wa-accent">${getSvgIcon('whatsapp')}</span>
            <div class="footer-contact-info">
              <span class="contact-card-sub">${t.waNow}</span>
              <strong class="contact-card-main display-whatsapp">${data.company.whatsappDisplay}</strong>
              <span class="contact-card-badge">${t.waAvg}</span>
            </div>
          </a>

          <a href="#" class="footer-contact-box" data-mailto="${brandMsg(t.mailFooter)}">
            <span class="footer-contact-icon-box mail-accent">${getSvgIcon('mail')}</span>
            <div class="footer-contact-info">
              <span class="contact-card-sub">${t.mailOfficial}</span>
              <strong class="contact-card-main display-email">${data.company.email}</strong>
              <span class="contact-card-badge">${t.mailBiz}</span>
            </div>
          </a>

          <div class="footer-info-item footer-availability">
            <span class="info-icon">${getSvgIcon('clock')}</span>
            <div class="info-text">
              <strong>${t.avail}</strong>
              <p>${t.availSub}</p>
            </div>
          </div>

          <div class="footer-info-item">
            <span class="info-icon">${getSvgIcon('mapPin')}</span>
            <div class="info-text">
              <strong>${t.hq}</strong>
              <p class="footer-location">${t.hqText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Barra Inferior de Derechos & Enlaces Legales -->
    <div class="footer-bottom-bar">
      <div class="container footer-bottom-flex">
        <div class="footer-copyright">
          &copy; 2026 <strong>ODISEACLOUD</strong>. ${t.rights}
        </div>
        <div class="footer-legal-nav">
          <a href="${relativePath}terminos/" class="footer-legal-link"${en ? ' hreflang="es"' : ''}>${t.terms}</a>
          <span class="legal-separator">•</span>
          <a href="${relativePath}privacidad/" class="footer-legal-link"${en ? ' hreflang="es"' : ''}>${t.privacy}</a>
          <span class="legal-separator">•</span>
          <a href="${relativePath}cookies/" class="footer-legal-link"${en ? ' hreflang="es"' : ''}>${t.cookies}</a>
          <span class="legal-separator">•</span>
          <a href="${relativePath}libro-de-reclamaciones/" class="footer-legal-link"${en ? ' hreflang="es"' : ''}>${t.claims}</a>
        </div>
        <div class="footer-scroll-top">
          <button type="button" class="btn-scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'});" aria-label="${t.upAria}">
            <span>${t.up}</span>
            ${getSvgIcon('arrowUp')}
          </button>
        </div>
      </div>
    </div>
  </footer>

  <!-- Acceso flotante de WhatsApp con ventana de contacto -->
  <div class="floating-contact" data-floating-contact${autoOpenContact ? '' : ' data-contact-manual'}>
    <section class="floating-contact-panel" id="floating-contact-panel" aria-labelledby="floating-contact-title" aria-hidden="true" inert>
      <div class="floating-contact-panel-head"><div class="floating-contact-brand"><span class="floating-contact-avatar">${getSvgIcon('whatsapp')}</span><div><strong id="floating-contact-title">${t.chatTitle}</strong><small>${t.chatSub}</small></div></div><button type="button" class="floating-contact-close" aria-label="${t.chatClose}" data-floating-close>${getSvgIcon('x')}</button></div>
      <div class="floating-contact-message"><span class="floating-contact-kicker">${t.chatKicker}</span><p>${t.chatQ}</p><small>${t.chatHint}</small></div>
      <a href="#" class="floating-contact-cta" data-whatsapp="${brandMsg(t.waChat)}" data-cta="Abrir chat flotante de WhatsApp"><span>${getSvgIcon('whatsapp')}</span> ${t.chatCta} ${getSvgIcon('arrowRight')}</a>
      <small class="floating-contact-hours">${t.chatHours}</small>
    </section>
    <button type="button" class="floating-whatsapp" aria-label="${t.chatOpen}" aria-controls="floating-contact-panel" aria-expanded="false" data-floating-toggle>
      <span class="floating-whatsapp-open">${getSvgIcon('whatsapp')}</span>
    </button>
  </div>

  <!-- Scripts Globales -->
  <script src="${relativePath}assets/js/config.js"></script>
  <script src="${relativePath}assets/js/main.js"></script>
  <script src="${relativePath}assets/js/floating-contact.js" defer></script>
  <script src="${relativePath}assets/js/vendor/motion.js" defer></script>
  <script src="${relativePath}assets/js/page-motion.js?v=${require('crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'assets/js/page-motion.js'))).digest('hex').slice(0, 10)}" defer></script>
  `;
}


// 1. Generación de páginas individuales de servicios
data.services.forEach(service => {
  const serviceDir = path.join(__dirname, 'servicios', service.slug);
  fs.mkdirSync(serviceDir, { recursive: true });

  const mascotOnLeft = service.id % 2 === 0;
  const isMobileApp = service.slug === 'desarrollo-aplicaciones-moviles';
  const isHosting = service.slug === 'hosting-web';
  const explicitRelated = Array.isArray(service.relatedSlugs)
    ? service.relatedSlugs.map(slug => data.services.find(item => item.slug === slug)).filter(Boolean)
    : [];
  const related = explicitRelated.length
    ? explicitRelated.slice(0, 3)
    : data.services.filter(s => s.id !== service.id && (s.category === service.category || s.featured)).slice(0, 3);

  let html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${service.seoTitle || `${service.name} en Perú | OdiseaCloud`}</title>
  <meta name="description" content="${service.seoDescription || service.shortDesc}">
  <meta name="keywords" content="${service.seoKeywords || ''}">
  <link rel="canonical" href="https://odiseacloud.com/servicios/${service.slug}/">
  <link rel="icon" type="image/png" href="../../assets/images/favicon.png">
  
  <!-- Open Graph -->
  <meta property="og:title" content="${service.seoTitle || `${service.name} en Perú | OdiseaCloud`}">
  <meta property="og:description" content="${service.seoDescription || service.shortDesc}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://odiseacloud.com/servicios/${service.slug}/">
  <meta property="og:image" content="https://odiseacloud.com${service.image || '/assets/images/social-preview.jpg'}">

  <!-- Estilos Corporativos -->
  <link rel="stylesheet" href="../../assets/css/main.css">

  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'Service', '@id': 'https://odiseacloud.com/servicios/' + service.slug + '/#service',
       name: service.name, serviceType: service.shortName,
       url: 'https://odiseacloud.com/servicios/' + service.slug + '/',
       description: service.shortDesc, areaServed: {'@type': 'Country', name: 'Perú'},
       provider: {'@type': 'Organization', '@id': 'https://odiseacloud.com/#organization', name: 'OdiseaCloud', url: 'https://odiseacloud.com/'}},
      {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://odiseacloud.com/'},
        {'@type': 'ListItem', position: 2, name: 'Servicios', item: 'https://odiseacloud.com/servicios/'},
        {'@type': 'ListItem', position: 3, name: service.shortName, item: 'https://odiseacloud.com/servicios/' + service.slug + '/'}
      ]},
      ...(service.faqs && service.faqs.length ? [{
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {'@type': 'Answer', text: f.a}
        }))
      }] : [])
    ]
  }).replace(/</g, '\u003c')}
  </script>
  <link rel="stylesheet" href="../../assets/css/catalogo.css">
  <link rel="stylesheet" href="../../assets/css/service-sections.css">
  <link rel="stylesheet" href="../../assets/css/service-pricing.css?v=1">
${service.slug === 'dominios' ? '<link rel="stylesheet" href="../../assets/css/domain-panel.css">' : ''}
  ${renderHeadAnalytics()}
</head>
<body class="service-mock-page">

  ${renderHeader('servicios', '../../')}

  <main>
    <!-- HERO DEL SERVICIO -->
    ${isHosting ? renderCloudHero(service, getSvgIcon) : `<section class="section section-soft-blue service-intro ${service.slug === 'dominios' ? 'domain-search-hero' : isMobileApp ? 'app-service-hero' : ''}">
      <div class="container service-intro-grid ${mascotOnLeft && !isMobileApp ? 'mascot-on-left' : ''}">
        <div class="service-intro-copy">
        ${isMobileApp ? '' : `<span class="section-badge">${service.categoryName} &bull; Servicio ${service.number}</span>
        `}<h1 style="margin-bottom: 20px;">${service.slug === 'dominios' ? 'Encuentra tu dominio ideal' : (service.heroTitle || service.name)}</h1>
        <p class="section-subtitle"${isMobileApp ? '' : ' style="margin: 0 0 32px;"'}>
          ${service.slug === 'dominios' ? 'Registro y gestión de dominios para tu marca. Escribe un nombre y consulta su registro.' : service.heroTagline}
        </p>${isMobileApp ? '' : `
        ${renderHeroPrice(service)}`}
        ${service.slug === 'dominios' ? `<ul class="domain-hero-points"><li>${getSvgIcon('search')}<span><b>Busca el nombre de tu marca</b>Consulta un dominio o compara varias extensiones.</span></li><li>${getSvgIcon('globe')}<span><b>Elige tu espacio online</b>Explora opciones como .com, .pe y .com.pe.</span></li><li>${getSvgIcon('shield-check')}<span><b>Te ayudamos con el registro</b>Asesoría para registrar, configurar o trasladar tu dominio.</span></li></ul><a class="domain-hero-link" href="#traslado-dominio">Ya tengo un dominio: quiero trasladarlo →</a>` : ''}
        ${service.slug !== 'dominios' ? `
        <div class="service-intro-actions">
          <a href="#" class="btn btn-whatsapp" data-whatsapp="${service.whatsappMessage}" data-cta="${service.primaryCta || 'Consultar por WhatsApp'}">
            ${getSvgIcon('whatsapp')}
            <span>${service.primaryCta || 'Consultar por WhatsApp'}</span>
          </a>
          ${isMobileApp ? '<a href="#app-odiseacloud" class="btn btn-outline">Conoce nuestra app</a>' : `<a href="#" class="btn btn-outline" data-mailto="${service.whatsappMessage}" data-subject="Consulta sobre ${service.name} - ODISEACLOUD">
            ${getSvgIcon('mail')}
            <span>Solicitar propuesta por correo</span>
          </a>`}
        </div>` : ''}
        </div>
        ${service.slug === 'dominios' ? renderDomainPanel(getSvgIcon) : isMobileApp ? `<figure class="app-showcase">
          ${serviceMockups.appScreenshots()}
          <figcaption>Capturas de la app de OdiseaCloud para administrar hosting y servicios.</figcaption>
        </figure>` : `        <div class="service-intro-art">
          <div aria-hidden="true">${service.slug === 'rediseno-web' ? serviceMockups.redesignDemo() : serviceMockups.mockup(serviceMockups.details[service.slug][1], getSvgIcon)}</div>
          <div class="service-mock-caption"><span>${serviceMockups.details[service.slug][2]}</span><span>${serviceMockups.details[service.slug][3]}</span></div>
          <small class="service-mock-note">Vista ilustrativa · Adaptamos la solución a tu proyecto</small>
        </div>`}
      </div>
    </section>`}${isMobileApp ? `

    <section class="section app-case-section" id="app-odiseacloud" aria-labelledby="app-case-title">
      <div class="container app-case-layout">
        <div>
          <h2 id="app-case-title">Nuestra app de gestión de hosting y servicios</h2>
          <p>Desarrollamos esta aplicación para reunir la operación de OdiseaCloud en el celular. El equipo puede consultar el catálogo, organizar renovaciones y acceder al seguimiento de clientes y soporte desde la misma app.</p>
        </div>
        <ul class="app-case-modules">
          <li><strong>Catálogo de servicios</strong> Busca planes y servicios y revisa su disponibilidad.</li>
          <li><strong>Renovaciones y proveedores</strong> Accede a ambos módulos desde la pantalla de Operaciones.</li>
          <li><strong>Clientes, finanzas y soporte</strong> Consulta estas áreas desde la navegación de la aplicación.</li>
        </ul>
      </div>
    </section>${isMobileApp ? serviceMockups.appProjectsGallery() : ''}` : ''}

    ${renderServicePricing(service)}

    ${service.slug === 'dominios' ? '<script src="../../assets/js/domain-search.js" defer></script>' : ''}
    ${service.image ? `<div class="container container-narrow" style="padding-top: 40px;">
      <img src="../..${service.image}" alt="${service.imageAlt}" width="1536" height="1024" style="display: block; width: 100%; height: auto; border-radius: 20px;" fetchpriority="high">
    </div>` : ''}
    ${serviceSections.overview(service, getSvgIcon)}

    <!-- CARACTERÍSTICAS Y ALCANCE -->
    ${isHosting ? renderCloudFeatures(service) : `<section class="section service-features-section" aria-labelledby="features-heading">
      <div class="container">
        <div class="features-heading">
          <div><span class="section-badge">Alcance y funcionalidades</span>
            <h2 id="features-heading">Qué incluye este servicio</h2>
            <p>Funciones pensadas para tu proyecto de ${service.shortName.toLowerCase()}, con una estructura clara desde el inicio.</p>
          </div>
          <div class="features-summary"><span>${String(service.features.length).padStart(2, '0')}</span><div>funcionalidades<br><strong>para tu proyecto</strong></div></div>
        </div>
        ${renderFeatures(service)}
        <div class="features-closing"><p>Revisamos contigo las funciones y prioridades para definir el alcance de tu propuesta.</p><a href="#" data-whatsapp="${service.whatsappMessage}">Conversemos sobre tu proyecto ${getSvgIcon('arrowRight')}</a></div>
      </div>
    </section>`}

    ${service.useCases ? `<section class="section"><div class="container">
      <div class="section-header"><span class="section-badge">Aplicaciones para tu negocio</span>
        <h2 class="section-title">Ejemplos de automatización de procesos con CRM</h2>
        <p class="section-subtitle">Definimos cada conexión según tus herramientas, permisos y forma de trabajar.</p>
      </div>
      <div class="services-grid">${service.useCases.map(c => `<article class="service-card"><h3>${c.title}</h3><p>${c.desc}</p></article>`).join('')}</div>
      <p style="margin-top: 24px;">También puedes conectar este servicio con tu <a href="../desarrollo-web/">página web empresarial</a>, tu <a href="../tiendas-virtuales/">tienda virtual</a> o un <a href="../sistemas-web/">sistema web a medida</a>.</p>
    </div></section>` : ''}
    <!-- TECNOLOGÍAS COMPATIBLES -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">Stack Tecnológico</span>
          <h2 class="section-title">Tecnologías e integraciones aplicables</h2>
          <p class="section-subtitle">Herramientas robustas y estándares de la industria que garantizan compatibilidad y escalabilidad.</p>
        </div>

        <div class="tech-cloud">
          ${service.technologies.map(t => renderTech(t, '../../')).join('')}
        </div>
      </div>
    </section>

    <section class="section service-guide-section"><div class="container service-guide ${mascotOnLeft ? 'guide-art-right' : ''}">
      <div class="service-guide-visual"><img src="../..${service.mascot.image}" alt="${service.mascot.alt}" width="${service.mascot.width}" height="${service.mascot.height}" loading="lazy"></div>
      <div><span class="section-badge">Tecnología con acompañamiento</span><h2>Tu proyecto, con un equipo que te acompaña</h2>
        <p>Te ayudamos a definir el alcance de ${service.shortName.toLowerCase()}, resolver dudas y elegir una solución acorde con tu negocio.</p>
        <ul class="service-guide-points"><li>Evaluamos tus necesidades antes de proponer.</li><li>Definimos entregables y prioridades contigo.</li><li>Probamos la solución y te orientamos en su uso.</li></ul>
        <a href="#" class="btn btn-primary" data-whatsapp="${service.whatsappMessage}" data-cta="${service.primaryCta || 'Conversemos sobre tu proyecto'}">${service.primaryCta || 'Conversemos sobre tu proyecto'}</a>
      </div></div></section>
    ${service.guideContent ? `
    <!-- GUÍA PASO A PASO Y BENEFICIO DE MIGRACIÓN GRATIS CON HOSTING -->
    <section class="section section-soft-blue service-step-guide-section">
      <div class="container">
        <div class="section-header" style="text-align: center; max-width: 820px; margin: 0 auto 48px auto;">
          <span class="section-badge">${service.guideContent.badge}</span>
          <h2 class="section-title">${service.guideContent.title}</h2>
          <p class="section-subtitle">${service.guideContent.subtitle}</p>
        </div>

        <!-- TARJETA DESTACADA: MIGRACIÓN TÉCNICA GRATIS CON HOSTING -->
        <div class="migration-promo-card">
          <div class="migration-promo-badge">
            ${getSvgIcon('shield-check')}
            <span>${service.guideContent.promo.tag}</span>
          </div>
          <h3 class="migration-promo-headline">${service.guideContent.promo.headline}</h3>
          <p class="migration-promo-desc">${service.guideContent.promo.description}</p>
          
          <div class="migration-promo-highlight">
            <div class="promo-highlight-item">
              <div class="promo-highlight-icon">${getSvgIcon('check')}</div>
              <div>
                <strong>Mano de obra y migración técnica:</strong>
                <span>S/. 0 (100% GRATIS)</span>
              </div>
            </div>
            <div class="promo-highlight-item">
              <div class="promo-highlight-icon">${getSvgIcon('server')}</div>
              <div>
                <strong>Tu única inversión:</strong>
                <span>Tu plan de Hosting Web y/o Dominio</span>
              </div>
            </div>
          </div>

          <div style="margin-top: 24px;">
            <a href="#" class="btn btn-whatsapp btn-lg" data-whatsapp="${service.guideContent.promo.ctaMsg}" data-cta="${service.guideContent.promo.ctaText}">
              ${getSvgIcon('whatsapp')}
              <span>${service.guideContent.promo.ctaText}</span>
            </a>
          </div>
        </div>

        <!-- PASOS DE LA GUÍA -->
        <div class="guide-steps-grid">
          ${service.guideContent.steps.map(step => `
            <div class="guide-step-card">
              <div class="guide-step-number">${step.number}</div>
              <h4 class="guide-step-title">${step.title}</h4>
              <p class="guide-step-desc">${step.desc}</p>
            </div>
          `).join('')}
        </div>

        <!-- COMPARATIVO: HACERLO SOLO VS CON ODISEACLOUD -->
        ${service.guideContent.comparison ? `
        <div class="guide-comparison-card">
          <h3 style="text-align: center; margin-bottom: 28px; color: var(--color-navy); font-size: 1.35rem;">
            ${service.guideContent.comparison.title}
          </h3>
          <div class="guide-comparison-grid">
            <div class="comparison-column risks">
              <h4 class="comparison-col-title risks">
                ${getSvgIcon('x')} Riesgos de intentar migrar solo:
              </h4>
              <ul>
                ${service.guideContent.comparison.risks.map(r => `
                  <li>${getSvgIcon('x')} <span>${r}</span></li>
                `).join('')}
              </ul>
            </div>
            <div class="comparison-column benefits">
              <h4 class="comparison-col-title benefits">
                ${getSvgIcon('check')} Migrando con OdiseaCloud:
              </h4>
              <ul>
                ${service.guideContent.comparison.odiseaBenefits.map(b => `
                  <li>${getSvgIcon('check')} <span>${b}</span></li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
        ` : ''}
      </div>
    </section>
    ` : ''}

    ${service.migrationOffer ? `
    <!-- BANNER DESTACADO MIGRACIÓN GRATIS EN HOSTING -->
    <section class="section">
      <div class="container">
        <div class="migration-banner-inline">
          <div class="migration-banner-copy">
            <span class="section-badge">${service.migrationOffer.badge}</span>
            <h2>${service.migrationOffer.title}</h2>
            <p>${service.migrationOffer.desc}</p>
            <div style="margin-top: 24px;">
              <a href="#" class="btn btn-whatsapp btn-lg" data-whatsapp="${service.migrationOffer.ctaMsg}" data-cta="${service.migrationOffer.ctaText}">
                ${getSvgIcon('whatsapp')}
                <span>${service.migrationOffer.ctaText}</span>
              </a>
            </div>
          </div>
          <div class="migration-banner-art">
            <img src="../../assets/images/mascotas/migracion-web.webp" alt="Migración gratuita de hosting OdiseaCloud" width="400" height="500" loading="lazy">
          </div>
        </div>
      </div>
    </section>
    ` : ''}

    ${service.transferGuide ? `
    <!-- GUÍA DE TRANSFERENCIA DE DOMINIO -->
    <section class="section section-soft-blue" id="traslado-dominio">
      <div class="container">
        <div class="section-header" style="text-align: center; max-width: 750px; margin: 0 auto 40px auto;">
          <span class="section-badge">${service.transferGuide.badge}</span>
          <h2 class="section-title">${service.transferGuide.title}</h2>
          <p class="section-subtitle">${service.transferGuide.desc}</p>
        </div>
        <div class="workflow-grid">
          ${service.transferGuide.steps.map(s => `
            <div class="workflow-card">
              <div class="workflow-step-badge">Paso ${s.step}</div>
              <h3 class="workflow-title">${s.title}</h3>
              <p class="workflow-desc">${s.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- PROCESO DE TRABAJO -->
    <section class="section section-dark${service.activationSteps ? ' hosting-activation' : ''}">
      <div class="container">
        <div class="section-header">
          <span class="section-badge section-badge-dark">Metodología</span>
          <h2 class="section-title">${service.activationSteps ? 'Cómo activamos tu hosting' : 'De tu idea a la puesta en marcha'}</h2>${service.activationSteps ? '' : '\n          <p class="section-subtitle">Un proceso claro y transparente en 4 fases bien definidas.</p>'}
        </div>

        <div class="workflow-grid">
          ${(service.activationSteps || data.workflow).map(w => `
            <div class="workflow-card" style="background-color: rgba(255, 255, 255, 0.05); border-color: rgba(255, 255, 255, 0.1);">
              <div class="workflow-step-badge">${w.step}</div>
              <h3 class="workflow-title" style="color: var(--color-white);">${w.title}</h3>
              <p class="workflow-desc" style="color: var(--color-text-light);">${w.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    ${serviceSections.faq(service, getSvgIcon)}

    ${serviceSections.related(related, getSvgIcon)}

    <!-- BANNER DE CONTACTO FINAL -->
    <section class="section">
      <div class="container">
        <div class="cta-banner">
          <div class="cta-content">
            <h2 class="cta-title">¿Listo para impulsar tu proyecto de ${service.shortName}?</h2>
            <p class="cta-desc">
              Conversemos sobre los requerimientos específicos de tu empresa y recibe una propuesta profesional adaptada a tus metas.
            </p>
            <div class="cta-buttons">
              <a href="#" class="btn btn-whatsapp btn-lg" data-whatsapp="${service.whatsappMessage}" data-cta="${service.primaryCta || 'Consultar por WhatsApp'}">
                ${getSvgIcon('whatsapp')}
                <span>${service.primaryCta || 'Consultar por WhatsApp'}</span>
              </a>
              <a href="#" class="btn btn-outline-white btn-lg" data-mailto="${service.whatsappMessage}" data-subject="Propuesta de ${service.name} - ODISEACLOUD">
                ${getSvgIcon('mail')}
                <span>Enviar correo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter('../../', { autoOpenContact: !isMobileApp && !isHosting })}

</body>
</html>`;

  if (service.slug === 'sistemas-web') {
    html = html.replace('<body class="service-mock-page">', '<body class="service-mock-page systems-web-page">');
    html = html.replace(/<main>[\s\S]*?<\/main>/, renderSystemsPage(service, related, getSvgIcon, renderTech));
    html = html.replace('</head>', '<link rel="stylesheet" href="../../assets/css/sistemas-web.css">\n<script src="../../assets/js/sistemas-web.js" defer></script>\n</head>');
  }
  if (service.slug === 'rediseno-web') {
    html = html.replace('</head>', '<link rel="stylesheet" href="../../assets/css/rediseno-demo.css">\n<script src="../../assets/js/rediseno-demo.js" defer></script>\n</head>');
  }

  // Si el servicio cuenta con arquitectura y diseño UI premium especializado, conservar su implementación
  const currentFilePath = path.join(serviceDir, 'index.html');
  if (fs.existsSync(currentFilePath)) {
    const currentContent = fs.readFileSync(currentFilePath, 'utf8');
    if (currentContent.includes('av-page') || currentContent.includes('shop-page') || currentContent.includes('web-motion-page') || currentContent.includes('mail-page')) {
      let preserved = currentContent;
      if (service.slug === 'correo-corporativo') {
        preserved = preserved.replace(/<section class="(?:mail-hero|cloud-hero cloud-hero-mail)"[^>]*>[\s\S]*?<\/section>/, () => renderCloudHero(service, getSvgIcon));
        preserved = preserved.replace(/<section class="section (?:mail-features|cloud-features)"[^>]*>[\s\S]*?<\/section>/, () => renderCloudFeatures(service));
      }
      // Custom service layouts share the same navigation and footer as every page.
      const sharedHeader = renderHeader('servicios', '../../');
      const sharedFooter = renderFooter('../../');
      preserved = preserved.replace(/<header\b[^>]*class="site-header"[^>]*>[\s\S]*?<\/header>/, () => sharedHeader.match(/<header\b[\s\S]*?<\/header>/)[0]);
      preserved = preserved.replace(/<aside\b[^>]*class="mobile-menu"[^>]*>[\s\S]*?<\/aside>/, () => sharedHeader.match(/<aside\b[\s\S]*?<\/aside>/)[0]);
      preserved = preserved.replace(/<footer\b[^>]*class="site-footer"[^>]*>[\s\S]*?<\/footer>/, () => sharedFooter.match(/<footer\b[\s\S]*?<\/footer>/)[0]);
      // Actualizar el acceso compartido sin reemplazar el diseño de estas páginas.
      preserved = preserved.replace(/<a\b[^>]*class="footer-libro-card"[^>]*>[\s\S]*?<\/a>/g, () => renderClaimsCard('../../'));
      const relatedBlock = '<!-- SERVICE-RELATED:START -->' + serviceSections.related(related, getSvgIcon) + '<!-- SERVICE-RELATED:END -->';
      if (preserved.includes('<!-- SERVICE-RELATED:START -->')) {
        preserved = preserved.replace(/<!-- SERVICE-RELATED:START -->[\s\S]*?<!-- SERVICE-RELATED:END -->/, () => relatedBlock);
      } else if (preserved.includes('<!-- SERVICIOS RELACIONADOS -->')) {
        const sectionStart = preserved.indexOf('<section', preserved.indexOf('<!-- SERVICIOS RELACIONADOS -->'));
        const sectionEnd = preserved.indexOf('</section>', sectionStart) + '</section>'.length;
        preserved = preserved.slice(0, sectionStart) + relatedBlock + preserved.slice(sectionEnd);
      } else {
        const mainEnd = preserved.indexOf('</main>');
        const finalSection = preserved.lastIndexOf('<section', mainEnd);
        preserved = preserved.slice(0, finalSection) + relatedBlock + '\n' + preserved.slice(finalSection);
      }
      // Título y descripción siempre desde data/servicios.json (también en diseños preservados).
      const attr = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
      if (service.seoTitle) preserved = preserved.replace(/<title>[^<]*<\/title>/, () => `<title>${attr(service.seoTitle)}</title>`);
      if (service.seoDescription) preserved = preserved.replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(service.seoDescription)}">`);
      for (const stylesheet of ['catalogo.css', 'service-sections.css']) {
        if (!preserved.includes('assets/css/' + stylesheet)) preserved = preserved.replace('</head>', '<link rel="stylesheet" href="../../assets/css/' + stylesheet + '">\n</head>');
      }
      fs.writeFileSync(currentFilePath, ensureServicePricing(preserved, service), 'utf8');
      return;
    }
  }

  fs.writeFileSync(path.join(serviceDir, 'index.html'), ensureServicePricing(html, service), 'utf8');
});

console.log(`✅ Generadas ${data.services.length} páginas individuales de servicios.`);

// 2. Generación del Catálogo de Servicios (/servicios/)
const serviciosCatalogDir = path.join(__dirname, 'servicios');
const serviciosCatalogHtml = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Servicios web, software y cloud en Perú | OdiseaCloud</title>
  <meta name="description" content="Explora servicios de desarrollo web, tiendas virtuales, apps móviles, sistemas a medida e infraestructura cloud para empresas en Perú y Latinoamérica.">
  <meta name="keywords" content="servicios web, desarrollo web perú, tiendas virtuales, software a medida, hosting cloud, odiseacloud">
  <link rel="canonical" href="https://odiseacloud.com/servicios/">
  <link rel="icon" type="image/png" href="../assets/images/favicon.png">

  <!-- Estilos Corporativos -->
  <link rel="stylesheet" href="../assets/css/main.css">
  <link rel="stylesheet" href="../assets/css/catalogo.css?v=${require('crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'assets/css/catalogo.css'))).digest('hex').slice(0, 10)}">
  <link rel="stylesheet" href="../assets/css/agency-pages.css">
  <script src="../assets/js/catalogo.js?v=1" defer></script>
  ${renderHeadAnalytics()}
</head>
<body class="catalog-page">

  ${renderHeader('servicios', '../')}

  ${renderCatalog(data, getSvgIcon)}

  ${renderFooter('../')}

</body>
</html>`;

fs.writeFileSync(path.join(serviciosCatalogDir, 'index.html'), serviciosCatalogHtml, 'utf8');
console.log(`✅ Generado catálogo de servicios: /servicios/`);

// 3. Generación de Página Nosotros (/nosotros/) y About (/en/about/)
const agencyPages = require('./agency-pages');
const pageCtx = { data, icon: getSvgIcon, renderHeader, renderFooter, renderHeadAnalytics, renderTech, serviceMenuIcons };
function writePage(relativeDir, html) {
  const dir = path.join(__dirname, relativeDir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}
writePage('nosotros', agencyPages.renderAbout(pageCtx, 'es'));
writePage('en/about', agencyPages.renderAbout(pageCtx, 'en'));
console.log('✅ Generadas páginas Nosotros: /nosotros/ y /en/about/');

// 4. Generación de Página Portafolio (/portafolio/)
const renderPortfolioPage = require('./portfolio-page');
const portafolioDir = path.join(__dirname, 'portafolio');
fs.mkdirSync(portafolioDir, { recursive: true });
fs.writeFileSync(path.join(portafolioDir, 'index.html'), renderPortfolioPage(data, renderHeader, renderFooter, renderHeadAnalytics), 'utf8');
console.log(`✅ Generada página Portafolio: /portafolio/`);

// 5. Generación de Página Soluciones por Sector (/soluciones/)
writePage('soluciones', agencyPages.renderSolutions(pageCtx));
console.log(`✅ Generada página Soluciones: /soluciones/`);

// 6. Generación de Página Contacto (/contacto/) y Contact (/en/contact/)
writePage('contacto', agencyPages.renderContact(pageCtx, 'es'));
writePage('en/contact', agencyPages.renderContact(pageCtx, 'en'));
writePage('en/services', agencyPages.renderServicesEn(pageCtx));
data.services.forEach(service => writePage(`en/services/${service.slug}`, agencyPages.renderServicePageEn(pageCtx, service)));
console.log('✅ Generadas páginas Contacto (/contacto/, /en/contact/) y /en/services/');

// 7. Generación de Página Principal (/ y /en/) con URLs limpias
const HOME_META = {
  es: {
    title: 'Agencia de diseño y desarrollo web en Perú | OdiseaCloud',
    description: 'Agencia de desarrollo web en Lima: páginas web desde S/ 656, tiendas virtuales, apps y sistemas a medida para empresas de Perú y Latam. Cotiza gratis.',
    keywords: 'agencia de desarrollo web, empresa de diseño web, desarrollo web perú, diseño de páginas web lima, tiendas virtuales, software a medida, hosting cloud, odiseacloud',
    canonical: 'https://odiseacloud.com/', prefix: '', orgDescription: 'Desarrollo de páginas web, tiendas virtuales, aplicaciones móviles, sistemas a medida e infraestructura cloud para empresas.'
  },
  en: {
    title: 'Web Design & Custom Software Agency | OdiseaCloud',
    description: 'OdiseaCloud builds websites, online stores, mobile apps and custom software from Lima, Peru for companies worldwide. Get a free proposal.',
    keywords: 'web design agency, custom software development, nearshore development peru, ecommerce development, latin america web agency',
    canonical: 'https://odiseacloud.com/en/', prefix: '../', orgDescription: 'Websites, online stores, mobile apps, custom software and cloud infrastructure for businesses.'
  }
};

function renderHome(lang) {
  const m = HOME_META[lang];
  const organization = {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://odiseacloud.com/#organization',
    name: 'OdiseaCloud', legalName: 'ODISEACLOUD', url: 'https://odiseacloud.com/', logo: 'https://odiseacloud.com/assets/images/logo.webp',
    image: 'https://odiseacloud.com/assets/images/social-preview.jpg', slogan: lang === 'en' ? 'Your project, without limits' : data.company.slogan,
    description: m.orgDescription, email: data.company.email, telephone: `+${data.company.whatsappNumber}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lima', addressRegion: 'Lima', addressCountry: 'PE' },
    areaServed: [{ '@type': 'Country', name: 'Perú' }, { '@type': 'Place', name: 'Latinoamérica' }, { '@type': 'Place', name: 'Worldwide' }],
    knowsLanguage: ['es', 'en'],
    contactPoint: { '@type': 'ContactPoint', telephone: `+${data.company.whatsappNumber}`, email: data.company.email, contactType: 'sales', areaServed: 'Worldwide', availableLanguage: ['Spanish', 'English'] }
  };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': 'https://odiseacloud.com/#website', url: 'https://odiseacloud.com/', name: 'OdiseaCloud', inLanguage: ['es-PE', 'en'], publisher: { '@id': 'https://odiseacloud.com/#organization' } };
  const ld = object => `<script type="application/ld+json">${JSON.stringify(object).replace(/</g, '\\u003c')}</script>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${m.title}</title>
  <meta name="description" content="${m.description}">
  <meta name="keywords" content="${m.keywords}">
  <link rel="canonical" href="${m.canonical}">
  <link rel="icon" type="image/png" href="${m.prefix}assets/images/favicon.png">

  <!-- Estilos Corporativos -->
  <link rel="stylesheet" href="${m.prefix}assets/css/main.css">
  <link rel="stylesheet" href="${m.prefix}assets/css/home-agency.css">

  <!-- Schema.org Organization + WebSite JSON-LD -->
  ${ld(organization)}
  ${ld(website)}
  ${renderHeadAnalytics()}
</head>
<body class="home-page">

  ${renderHeader('inicio', m.prefix, lang)}

  <main>
    ${require('./home-agency')(data, getSvgIcon, lang)}
  </main>

  ${renderFooter(m.prefix, { autoOpenContact: false, lang })}

</body>
</html>`;
}

fs.writeFileSync(path.join(__dirname, 'index.html'), renderHome('es'), 'utf8');
writePage('en', renderHome('en'));
console.log(`✅ Generadas páginas de inicio: / y /en/`);

require('./legal-pages')({renderHeader, renderFooter, renderHeadAnalytics});

// 8. Generación de robots.txt y sitemap.xml con URLs limpias
const robotsTxt = `User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

User-agent: cohere-ai
Allow: /

Sitemap: https://odiseacloud.com/sitemap.xml
`;
fs.writeFileSync(path.join(__dirname, 'robots.txt'), robotsTxt, 'utf8');

const llmsTxt = `# ${data.company.name}

> ${data.company.slogan}. Agencia de desarrollo web y soluciones cloud en ${data.company.address}.

${data.company.name} ofrece diseño y creación de páginas web, tiendas virtuales (eCommerce), desarrollo de aplicaciones móviles, sistemas web personalizados, aulas virtuales y eLearning, automatización de procesos e integración de CRM, hosting web, correo corporativo, registro de dominios, servidores VPS, migración web, optimización de velocidad, rediseño web, SEO técnico y seguridad web.

## Servicios
${data.services.map(s => `- [${s.shortName}](https://odiseacloud.com/servicios/${s.slug}/): ${s.shortDesc || ''}`).join('\n')}

## Páginas
- [Inicio](https://odiseacloud.com/)
- [Nosotros](https://odiseacloud.com/nosotros/)
- [Servicios](https://odiseacloud.com/servicios/)
- [Portafolio](https://odiseacloud.com/portafolio/)
- [Soluciones](https://odiseacloud.com/soluciones/)
- [Contacto](https://odiseacloud.com/contacto/)

## English
- [Home](https://odiseacloud.com/en/): web design, apps and custom software from Lima, Peru.
- [About](https://odiseacloud.com/en/about/)
- [Services](https://odiseacloud.com/en/services/)
${data.services.map(s => `  - [${SERVICES_EN[s.slug].name}](https://odiseacloud.com/en/services/${s.slug}/)`).join('\n')}
- [Contact](https://odiseacloud.com/en/contact/)

## Contacto
- WhatsApp: ${data.company.whatsappDisplay}
- Email: ${data.company.email}
- Ubicación: ${data.company.address}
- Horario: ${data.company.schedule}
`;
fs.writeFileSync(path.join(__dirname, 'llms.txt'), '﻿' + llmsTxt, 'utf8');

const sitemapUrls = [
  'https://odiseacloud.com/',
  'https://odiseacloud.com/nosotros/',
  'https://odiseacloud.com/servicios/',
  'https://odiseacloud.com/portafolio/',
  'https://odiseacloud.com/soluciones/',
  'https://odiseacloud.com/contacto/',
  ...['privacidad', 'terminos', 'cookies', 'libro-de-reclamaciones'].map(s => `https://odiseacloud.com/${s}/`),
  ...data.services.map(s => `https://odiseacloud.com/servicios/${s.slug}/`),
  // Versión en inglés (/en/)
  'https://odiseacloud.com/en/',
  'https://odiseacloud.com/en/about/',
  'https://odiseacloud.com/en/services/',
  'https://odiseacloud.com/en/contact/',
  ...data.services.map(s => `https://odiseacloud.com/en/services/${s.slug}/`)
];

require('./seo-output')(sitemapUrls);

// Sitemap con alternativas hreflang para las páginas traducidas.
const buildDate = new Date().toISOString().slice(0, 10);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.map(url => {
  const alt = alternatesFor(new URL(url).pathname);
  const links = alt.paired ? ['es', 'en', 'x-default'].map(code => `
    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE}${code === 'en' ? alt.en : alt.es}"/>`).join('') : '';
  return `  <url>
    <loc>${url}</loc>
    <lastmod>${buildDate}</lastmod>${links}
  </url>`;
}).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`✅ Generados robots.txt y sitemap.xml con URLs limpias.`);

fs.writeFileSync(path.join(__dirname, '404.html'), (`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, follow">
  <title>Página no encontrada (Error 404) | OdiseaCloud</title>
  <meta name="description" content="La página que buscas no está disponible o ha cambiado de dirección. Explora las soluciones digitales, cloud y desarrollo web de OdiseaCloud.">
  <link rel="icon" type="image/png" href="/assets/images/favicon.png">
  <link rel="stylesheet" href="/assets/css/main.css">
  ${renderHeadAnalytics()}
</head>
<body>
  ${renderHeader('', '/')}

  <main>
    <!-- HERO ERROR 404: COMPOSICIÓN LIMPIA Y LUMINOSA CON MASCOTA -->
    <section class="page-404-hero">
      <div class="container page-404-grid">
        <!-- Columna Izquierda: Información y Acciones -->
        <div class="page-404-content">
          <span class="section-badge">
            ${getSvgIcon('sparkles')}
            Error 404
          </span>

          <div class="page-404-number">404</div>
          <h1 class="page-404-title">No encontramos esta página</h1>
          <p class="page-404-desc">
            La dirección que buscas no existe, cambió de lugar o no está disponible en este momento. ¡Nuestra mascota Odisea está aquí para ayudarte a retomar el rumbo!
          </p>

          <div class="page-404-actions">
            <a href="/" class="btn btn-primary btn-lg">
              <span>Ir a la página de inicio</span>
              ${getSvgIcon('arrowRight')}
            </a>
            <a href="/servicios/" class="btn btn-outline btn-lg">
              <span>Explorar servicios (${data.services.length})</span>
            </a>
          </div>

          <a href="#" class="page-404-wa-link" data-whatsapp="${data.company.name}: Hola, intenté acceder a una página no encontrada (Error 404) y necesito ayuda comercial sobre sus servicios.">
            ${getSvgIcon('whatsapp')}
            <span>¿Buscabas algo específico? Escríbenos por WhatsApp</span>
          </a>
        </div>

        <!-- Columna Derecha: Mascota Oficial en Composición Luminosa -->
        <div class="page-404-mascot-box">
          <div class="mascot-halo-glow"></div>
          <div class="mascot-orbit-ring mascot-orbit-ring-1"></div>
          <div class="mascot-orbit-ring mascot-orbit-ring-2"></div>

          <!-- Badges flotantes en tema limpio -->
          <div class="mascot-float-badge badge-top-left">
            <span class="float-badge-dot alert"></span>
            <span>Ruta no encontrada</span>
          </div>
          <div class="mascot-float-badge badge-bottom-right">
            <span class="float-badge-dot success"></span>
            <span>Mascota Odisea al rescate</span>
          </div>

          <!-- Mascota Oficial -->
          <img src="/assets/images/mascota-derecha.webp" alt="Mascota oficial de OdiseaCloud" class="mascot-404-img" width="480" height="720" fetchpriority="high">
        </div>
      </div>
    </section>

    <!-- SECCIÓN DE RUTAS FRECUENTES (LIGHT THEME) -->
    <section class="section section-light">
      <div class="container">
        <div class="section-header" style="text-align: center; margin-bottom: 40px;">
          <span class="section-badge">Rutas populares</span>
          <h2 class="section-title">¿Buscabas alguno de nuestros servicios?</h2>
          <p class="section-desc">Aquí tienes los accesos directos a las soluciones más consultadas:</p>
        </div>

        <div class="page-404-routes-grid">
          <a href="/servicios/desarrollo-web/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('globe')}</div>
            <div class="route-card-text">
              <strong>Diseño & Desarrollo Web</strong>
              <span>Sitios corporativos modernos y optimizados</span>
            </div>
          </a>

          <a href="/servicios/tiendas-virtuales/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('shopping-bag')}</div>
            <div class="route-card-text">
              <strong>Tiendas Virtuales</strong>
              <span>eCommerce con pagos seguros en soles y dólares</span>
            </div>
          </a>

          <a href="/servicios/hosting-web/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('server')}</div>
            <div class="route-card-text">
              <strong>Hosting SSD NVMe</strong>
              <span>Alojamiento ultrarrápido con cPanel y SSL gratis</span>
            </div>
          </a>

          <a href="/servicios/correo-corporativo/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('mail')}</div>
            <div class="route-card-text">
              <strong>Correo Corporativo</strong>
              <span>Cuentas seguras antispam con tu propio dominio</span>
            </div>
          </a>

          <a href="/portafolio/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('cpu')}</div>
            <div class="route-card-text">
              <strong>Portafolio de Proyectos</strong>
              <span>Casos de éxito y plataformas desarrolladas</span>
            </div>
          </a>

          <a href="/contacto/" class="route-card-clean">
            <div class="route-card-icon">${getSvgIcon('zap')}</div>
            <div class="route-card-text">
              <strong>Contacto & Cotizaciones</strong>
              <span>Asesoría personalizada directa con nuestro equipo</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter('/')}
</body>
</html>`).replace(/__ALT_ES__/g, '/').replace(/__ALT_EN__/g, '/en/'));
