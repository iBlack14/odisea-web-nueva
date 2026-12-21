const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const urls = [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const errors = [], titles = new Set(), descriptions = new Set();
const serviceData = require(path.join(root, 'data', 'servicios.json')).services;
const serviceOffers = require(path.join(root, 'service-pricing.js')).offers;
const check = (ok, message) => { if (!ok) errors.push(message); };
check(new Set(urls).size === urls.length, 'Duplicate sitemap URL');
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const file = path.join(root, pathname, 'index.html');
  if (!fs.existsSync(file)) { errors.push('Missing page: ' + url); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  const keywords = html.match(/name="keywords" content="([^"]+)"/)?.[1];
  check(title && !titles.has(title), 'Missing/duplicate title: ' + url); titles.add(title);
  check(title && title.length <= 60, `Title too long (${title?.length}): ` + url);
  check(description && !descriptions.has(description), 'Missing/duplicate description: ' + url); descriptions.add(description);
  check(description && description.length <= 155, `Description too long (${description?.length}): ` + url);
  check(keywords && keywords.trim().length > 0, 'Missing keywords: ' + url);
  check((html.match(/<h1\b/g) || []).length === 1, 'H1 count: ' + url);
  check(html.includes(`rel="canonical" href="${url}"`), 'Canonical: ' + url);
  check(html.includes(`<meta property="og:title" content="${title}">`), 'Open Graph title differs: ' + url);
  check(html.includes(`<meta property="og:description" content="${description}">`), 'Open Graph description differs: ' + url);
  check(/<meta[^>]+name="robots"[^>]+index/i.test(html) && !/<meta[^>]+name="robots"[^>]+noindex/i.test(html), 'Robots index: ' + url);
  const expectedLang = pathname.startsWith('/en/') ? 'en' : 'es';
  check(html.includes(`<html lang="${expectedLang}">`), 'Language: ' + url);
  check(!html.includes('__ALT_ES__') && !html.includes('__ALT_EN__'), 'Unresolved language switch link: ' + url);
  // hreflang: cada alternativa debe existir y enlazar de vuelta a esta URL.
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => ({ lang: m[1], href: m[2] }));
  if (alternates.length) {
    check(alternates.some(a => a.lang === expectedLang && a.href === url), 'hreflang self reference: ' + url);
    check(alternates.some(a => a.lang === 'x-default'), 'hreflang x-default: ' + url);
    for (const alt of alternates) {
      const altFile = path.join(root, new URL(alt.href).pathname, 'index.html');
      if (!fs.existsSync(altFile)) { errors.push('hreflang target missing: ' + url + ' -> ' + alt.href); continue; }
      check(fs.readFileSync(altFile, 'utf8').includes(`hreflang="${expectedLang}" href="${url}"`), 'hreflang not reciprocal: ' + alt.href + ' -> ' + url);
    }
  }
  const ldJsonMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  check(ldJsonMatches.length > 0, 'Missing JSON-LD: ' + url);
  for (const m of ldJsonMatches) {
    try { JSON.parse(m[1]); } catch { errors.push('Invalid JSON-LD: ' + url); }
  }
  const service = serviceData.find(item => `/servicios/${item.slug}/` === pathname);
  if (service) {
    check(html.includes('href="#precios-servicio"') && html.includes('id="precios-servicio"') && html.includes('service-pricing-section'), 'Visible service pricing: ' + url);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
      try { const schema = JSON.parse(match[1]); return schema['@graph'] || [schema]; } catch { return []; }
    });
    const serviceSchema = schemas.find(schema => schema['@type'] === 'Service' && schema.url === url);
    check(!!serviceSchema, 'Service structured data: ' + url);
    const expectedOffers = serviceOffers.filter(offer => offer.slug === service.slug && offer.price);
    for (const offer of expectedOffers) {
      check(serviceSchema?.offers?.some(item => item.name === offer.name && item.price === offer.price && item.priceCurrency === 'PEN'), 'Service offer structured data: ' + url + ' -> ' + offer.name);
    }
    if (service.slug === 'dominios') {
      const searchScript = fs.readFileSync(path.join(root, 'assets', 'js', 'domain-search.js'), 'utf8');
      check(html.includes('Dominio .pe / .edu.pe') && !html.includes('Dominio .pe / .com.pe'), 'Domain price applies only to .pe and .edu.pe: ' + url);
      check(searchScript.includes("['pe', 'edu.pe'].includes(extension)"), 'Domain search price mapping: ' + url);
    }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    check(/\balt="[^"]*"/.test(m[0]), 'Image alt: ' + url);
    check(/\bwidth="\d+"/.test(m[0]) && /\bheight="\d+"/.test(m[0]), 'Image dimensions: ' + url);
  }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = m[1];
    if (/^(?:https?:|mailto:|tel:|data:|#)/.test(value)) continue;
    const target = new URL(value, url);
    let local = path.join(root, decodeURIComponent(target.pathname));
    if (fs.existsSync(local) && fs.statSync(local).isDirectory()) local = path.join(local, 'index.html');
    check(fs.existsSync(local), 'Missing link/asset: ' + url + ' -> ' + value);
    if (target.hash && local.endsWith('.html') && fs.existsSync(local)) {
      const dest = fs.readFileSync(local, 'utf8');
      check(dest.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), 'Missing anchor: ' + url + ' -> ' + value);
    }
  }
}
console.log(JSON.stringify({ pages: urls.length, errors }, null, 2));
if (errors.length) process.exitCode = 1;
