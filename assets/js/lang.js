/**
 * ODISEACLOUD - Idioma por IP + selector manual.
 *
 * 1. Si el visitante eligió un idioma con el selector (ES / EN), se respeta siempre.
 * 2. Si no, se consulta el país (geo.php, cabecera del proxy/CDN) una sola vez:
 *    - Desde un país de habla no hispana en una página en español con versión
 *      en inglés, se redirige a la versión en inglés (solo la primera vez).
 *    - En el resto de casos se muestra una sugerencia discreta, nunca un bloqueo.
 * 3. Los rastreadores (Googlebot, Bingbot, etc.) nunca se redirigen: cada URL
 *    conserva su idioma y se enlaza con hreflang.
 *
 * Para probar: añade ?geo=US o ?geo=PE a la URL.
 */
(function () {
  'use strict';

  var KEY = 'oc_lang';
  var GEO_KEY = 'oc_geo';
  var SPANISH = ['AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE'];
  var BOT = /bot|crawl|spider|slurp|bingpreview|mediapartners|lighthouse|pagespeed|headless|inspectiontool|facebookexternalhit|embedly|whatsapp|telegram|preview/i;

  var page = (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es';

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* modo privado */ } }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  // Elección explícita con el selector: se guarda antes de navegar.
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('[data-lang-choice]');
    if (link) store(KEY, link.getAttribute('data-lang-choice'));
  });

  if (BOT.test(navigator.userAgent || '') || navigator.webdriver) return;

  // URL equivalente en el otro idioma (la misma que usa el selector).
  function alternate(lang) {
    var link = document.querySelector('.lang-switch [data-lang-choice="' + lang + '"]');
    return link ? link.getAttribute('href') : (lang === 'en' ? '/en/' : '/');
  }
  // ¿Existe una traducción real de esta página? (declarada con hreflang)
  var paired = !!document.querySelector('link[rel="alternate"][hreflang="' + (page === 'es' ? 'en' : 'es') + '"]');

  // Tras una redirección automática, avisar y ofrecer volver al español.
  var auto = null;
  try { auto = sessionStorage.getItem('oc_lang_auto'); sessionStorage.removeItem('oc_lang_auto'); } catch (e) { /* noop */ }
  if (auto && page === 'en') {
    var notify = function () { suggest('es', { msg: 'You’re viewing our English site.', go: 'Ver en español', stay: 'OK' }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notify); else notify();
    return;
  }

  var choice = read(KEY);
  if (choice === 'es' || choice === 'en') {
    // Preferencia guardada: llevar a la versión equivalente si existe.
    if (choice !== page && paired) location.replace(alternate(choice) + location.search + location.hash);
    return;
  }

  function decide(country) {
    var wanted;
    if (country) {
      wanted = SPANISH.indexOf(country) >= 0 ? 'es' : 'en';
    } else {
      // Sin país: usar el idioma del navegador como respaldo.
      var langs = navigator.languages || [navigator.language || ''];
      var first = String(langs[0] || '').toLowerCase();
      if (first.indexOf('es') === 0) wanted = 'es';
      else if (first.indexOf('en') === 0) wanted = 'en';
      else return;
    }
    if (wanted === page) { store(KEY, page); return; }

    if (wanted === 'en' && page === 'es' && paired && country) {
      // Primera visita desde un país no hispanohablante: versión en inglés.
      store(KEY, 'en');
      try { sessionStorage.setItem('oc_lang_auto', '1'); } catch (e) { /* noop */ }
      location.replace(alternate('en') + location.search + location.hash);
      return;
    }
    suggest(wanted);
  }

  function suggest(lang, custom) {
    try { if (!custom && sessionStorage.getItem('oc_lang_hint')) return; } catch (e) { /* noop */ }
    var texts = custom || (lang === 'en'
      ? { msg: paired ? 'This page is also available in English.' : 'Looking for our English website?', go: 'View in English', stay: 'Seguir en español' }
      : { msg: paired ? 'Esta página también está disponible en español.' : '¿Buscas nuestro sitio en español?', go: 'Ver en español', stay: 'Stay in English' });
    var bar = document.createElement('div');
    bar.className = 'lang-hint';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', lang === 'en' ? 'Language suggestion' : 'Sugerencia de idioma');
    bar.innerHTML = '<p></p><div><a class="lang-hint-go" data-lang-choice="' + lang + '"></a><button type="button" class="lang-hint-stay"></button></div>';
    bar.querySelector('p').textContent = texts.msg;
    var go = bar.querySelector('.lang-hint-go');
    go.textContent = texts.go;
    go.setAttribute('href', alternate(lang));
    go.setAttribute('hreflang', lang);
    var stay = bar.querySelector('.lang-hint-stay');
    stay.textContent = texts.stay;
    stay.addEventListener('click', function () {
      store(KEY, page);
      bar.remove();
    });
    try { sessionStorage.setItem('oc_lang_hint', '1'); } catch (e) { /* noop */ }
    document.body.appendChild(bar);
  }

  function withCountry(callback) {
    var forced = /[?&]geo=([a-z]{2})\b/i.exec(location.search);
    if (forced) return callback(forced[1].toUpperCase());
    var cached = null;
    try { cached = sessionStorage.getItem(GEO_KEY); } catch (e) { /* noop */ }
    if (cached !== null) return callback(cached || null);
    if (!window.fetch) return callback(null);
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; callback(null); } }, 2500);
    fetch('/geo.php', { headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'omit' })
      .then(function (response) { return response.ok ? response.json() : {}; })
      .catch(function () { return {}; })
      .then(function (result) {
        var country = result && /^[A-Z]{2}$/.test(result.country || '') ? result.country : '';
        try { sessionStorage.setItem(GEO_KEY, country); } catch (e) { /* noop */ }
        if (!done) { done = true; clearTimeout(timer); callback(country || null); }
      });
  }

  function start() { withCountry(decide); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
