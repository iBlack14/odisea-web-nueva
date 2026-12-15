const offers = [
  { slug: 'desarrollo-aplicaciones-moviles', category: 'desarrollo', name: 'Aplicación móvil a medida', scope: 'Diseño y desarrollo según los usuarios, plataformas e integraciones de tu proyecto.', note: 'La propuesta detalla el alcance, el plazo, las integraciones y los costos de publicación o servicios externos cuando correspondan.' },
  { slug: 'desarrollo-web', category: 'web', name: 'Landing page', price: 656, regular: 669, unit: 'pago único', featured: true, scope: 'Una página de aterrizaje con hasta 6 secciones, adaptable a móvil y con botón de contacto.', note: 'Dominio y hosting se definen según el proyecto.' },
  { slug: 'desarrollo-web', category: 'web', name: 'Web corporativa', price: 713, regular: 729, unit: 'pago único', scope: 'Hasta 5 páginas, diseño responsive, formulario y acceso directo a WhatsApp.', note: 'Dominio, hosting, correo y carga de contenido se confirman en la propuesta.' },
  { slug: 'tiendas-virtuales', category: 'tiendas', name: 'Tienda virtual por WhatsApp', heroLabel: 'Pedidos por WhatsApp', price: 1278, regular: 1290, unit: 'pago único', scope: 'Catálogo inicial de hasta 20 productos y pedidos derivados a WhatsApp.', note: 'No incluye cobro en línea ni comisiones de terceros.' },
  { slug: 'tiendas-virtuales', category: 'tiendas', name: 'Tienda virtual con pagos', heroLabel: 'Pagos con pasarela', price: 1424, regular: 1450, unit: 'pago único', scope: 'Catálogo inicial de hasta 30 productos y configuración de una pasarela.', note: 'Comisiones de la pasarela y carga adicional de productos no incluidas.' },
  { slug: 'rediseno-web', category: 'web', name: 'Rediseño web', price: 1401, regular: 1450, unit: 'desde', scope: 'Actualización visual y mejora de la experiencia de un sitio existente.', note: 'El importe final depende de páginas, migración e integraciones.' },
  { slug: 'sistemas-web', category: 'desarrollo', name: 'Sistema web a medida', price: 3325, regular: 3490, unit: 'desde', scope: 'MVP con un proceso principal, alcance definido y roles básicos.', note: 'Integraciones, infraestructura y licencias se cotizan según requisitos.' },
  { slug: 'aulas-virtuales', category: 'educacion', name: 'Aula virtual', price: 1850, regular: 1890, unit: 'desde · primer año', scope: 'Implementación inicial de plataforma educativa y configuración base.', note: 'Capacidad, almacenamiento, soporte y renovación se detallan en la propuesta.' },
  { slug: 'integraciones-automatizaciones', category: 'desarrollo', name: 'Automatización de un proceso', price: 1425, regular: 1490, unit: 'desde', scope: 'Automatización de un flujo sencillo entre herramientas compatibles.', note: 'Licencias externas, consumo de APIs y mantenimiento se cotizan aparte.' },
  { slug: 'hosting-web', category: 'infraestructura', name: 'Hosting web empresarial', price: 377, regular: 389, unit: 'por año', scope: 'Plan inicial de alojamiento web empresarial.', note: 'Recursos, correo, copias y renovación se confirman antes de contratar.' },
  { slug: 'correo-corporativo', category: 'infraestructura', name: 'Correo corporativo', price: 47, regular: 49, unit: 'por cuenta · año', scope: 'Cuenta de correo profesional con dominio propio.', note: 'Espacio, licencias y migración dependen del proveedor elegido.' },
  { slug: 'dominios', category: 'infraestructura', name: 'Dominio .pe / .edu.pe', price: 110, regular: 110, unit: 'por año', heroLabel: 'Precio para dominios .pe y .edu.pe', scope: 'Registro o renovación de dominios .pe y .edu.pe por un año.', note: '.edu.pe está reservado para instituciones educativas. .com, .com.pe y otras extensiones se cotizan aparte a precios accesibles.' },
  { slug: 'servidores-vps', category: 'infraestructura', name: 'Servidor VPS', price: 47, regular: 50, unit: 'por mes · desde', scope: 'Servidor virtual de entrada con recursos definidos para tu proyecto.', note: 'Administración, respaldos y recursos adicionales se especifican al cotizar.' },
  { slug: 'mantenimiento-web', category: 'soporte', name: 'Mantenimiento web', price: 189, regular: 199, unit: 'por mes · desde', scope: 'Actualizaciones y revisión periódica de un sitio web.', note: 'Nuevas funciones, emergencias y cambios mayores no están incluidos.' },
  { slug: 'seo-tecnico', category: 'seo', name: 'Auditoría SEO técnica', price: 1425, regular: 1450, unit: 'pago único · desde', scope: 'Revisión técnica priorizada con hallazgos y recomendaciones.', note: 'La implementación de mejoras se cotiza por separado.' },
  { slug: 'seo-tecnico', category: 'seo', name: 'SEO técnico mensual', price: 760, regular: 790, unit: 'por mes · desde', scope: 'Plan mensual con trabajo técnico acotado y prioridades acordadas.', note: 'Contenido, enlaces y alcance se definen en la propuesta.' },
  { slug: 'seguridad-web', category: 'soporte', name: 'Seguridad y desinfección web', scope: 'Diagnóstico, limpieza y refuerzo de seguridad según el incidente.' },
  { slug: 'migracion-web', category: 'soporte', name: 'Migración web o correo', scope: 'Traslado planificado de sitios, correo o datos entre proveedores.' },
  { slug: 'optimizacion-velocidad', category: 'seo', name: 'Optimización de velocidad', scope: 'Mejoras de rendimiento según la tecnología y estado actual del sitio.' },
  { slug: 'integraciones-automatizaciones', category: 'desarrollo', name: 'Integraciones y CRM', scope: 'Conexiones entre tu web, CRM, pagos u otras herramientas.' }
];

const benefits = {
  'Aplicación móvil a medida': ['Alcance y plataformas', 'Prototipo de los flujos principales', 'Pruebas y plan de entrega'],
  'Landing page': ['Hasta 6 secciones', 'Diseño adaptable a móvil', 'Botón de contacto directo'],
  'Web corporativa': ['Hasta 5 páginas', 'Diseño adaptable a móvil', 'Formulario y acceso a WhatsApp'],
  'Tienda virtual por WhatsApp': ['Hasta 20 productos iniciales', 'Catálogo para mostrar tu oferta', 'Pedidos enviados a WhatsApp'],
  'Tienda virtual con pagos': ['Hasta 30 productos iniciales', 'Configuración de una pasarela', 'Pedidos y cobros en línea'],
  'Rediseño web': ['Nueva propuesta visual', 'Mejoras de navegación', 'Revisión del sitio actual'],
  'Sistema web a medida': ['Un proceso principal digitalizado', 'Roles de acceso básicos', 'Alcance inicial definido'],
  'Aula virtual': ['Plataforma educativa inicial', 'Configuración base', 'Preparación para cursos y usuarios'],
  'Automatización de un proceso': ['Un flujo de trabajo automatizado', 'Conexión de herramientas compatibles', 'Alcance acordado antes de iniciar'],
  'Hosting web empresarial': ['Alojamiento para tu sitio', 'Configuración inicial del servicio', 'Recursos definidos en la propuesta'],
  'Correo corporativo': ['Correo con tu propio dominio', 'Una cuenta profesional', 'Configuración según el proveedor'],
  'Dominio .pe / .edu.pe': ['Registro o renovación por un año', 'Dominio .pe o .edu.pe', 'Revisión de disponibilidad'],
  'Servidor VPS': ['Servidor virtual de entrada', 'Recursos definidos para el proyecto', 'Escalabilidad según necesidad'],
  'Mantenimiento web': ['Actualizaciones periódicas', 'Revisión del sitio', 'Trabajo mensual acordado'],
  'Auditoría SEO técnica': ['Revisión técnica del sitio', 'Hallazgos priorizados', 'Recomendaciones para mejorar'],
  'SEO técnico mensual': ['Prioridades técnicas acordadas', 'Trabajo mensual delimitado', 'Seguimiento de mejoras'],
  'Seguridad y desinfección web': ['Diagnóstico del incidente', 'Limpieza según el caso', 'Medidas de refuerzo'],
  'Migración web o correo': ['Plan de traslado', 'Revisión del origen y destino', 'Coordinación del cambio'],
  'Optimización de velocidad': ['Diagnóstico de rendimiento', 'Mejoras según la tecnología', 'Prioridades definidas por el estado actual'],
  'Integraciones y CRM': ['Análisis de herramientas', 'Conexiones según compatibilidad', 'Alcance definido en la propuesta']
};

const benefitDetails = {
  'Aplicación móvil a medida': ['Definimos si el proyecto empieza en Android, iOS o ambas plataformas.', 'Validamos cómo se usará la aplicación y qué funciones necesita la primera versión.', 'Detallamos las pruebas, los entregables y el acompañamiento para publicar cuando esté incluido.'],
  'Landing page': ['Ordenamos la propuesta, argumentos y llamado a la acción en una sola página.', 'La presentación se adapta a teléfonos, tabletas y computadoras.', 'El visitante puede iniciar una consulta desde la página.'],
  'Web corporativa': ['Espacio para presentar la empresa, servicios y formas de contacto.', 'Las páginas se ajustan a distintos tamaños de pantalla.', 'Dos vías para que un cliente potencial se comunique contigo.'],
  'Tienda virtual por WhatsApp': ['Carga inicial de artículos con la información acordada.', 'Los clientes exploran productos antes de iniciar su consulta.', 'El pedido continúa en una conversación con tu negocio.'],
  'Tienda virtual con pagos': ['Carga inicial de artículos con la información acordada.', 'Conectamos una opción de pago compatible con la tienda.', 'El cliente puede completar su compra dentro del flujo de la tienda.'],
  'Rediseño web': ['Actualizamos la apariencia a partir del sitio y objetivos actuales.', 'Reorganizamos la presentación para facilitar el recorrido.', 'Definimos qué conservar y qué mejorar antes de intervenir.'],
  'Sistema web a medida': ['Convertimos un flujo de trabajo acordado en una primera versión funcional.', 'Preparamos niveles de acceso para los perfiles incluidos en el MVP.', 'Precisamos las funciones de esta etapa antes del desarrollo.'],
  'Aula virtual': ['Preparamos una primera versión del entorno de aprendizaje.', 'Ajustamos la estructura y opciones iniciales del sistema.', 'Dejamos definida la organización inicial para operar la plataforma.'],
  'Automatización de un proceso': ['Reducimos pasos manuales de una tarea concreta.', 'Vinculamos los sistemas que admitan la conexión prevista.', 'Acordamos entradas, acciones y resultado esperado del flujo.'],
  'Hosting web empresarial': ['Espacio de alojamiento para mantener tu web publicada.', 'Activamos el plan elegido y sus ajustes iniciales.', 'La propuesta indica capacidad y condiciones del servicio.'],
  'Correo corporativo': ['Una dirección profesional asociada a tu marca.', 'El precio corresponde a una cuenta por año.', 'Definimos la plataforma y sus ajustes antes de activarla.'],
  'Dominio .pe / .edu.pe': ['Un año de registro o renovación de la extensión indicada.', 'Elegimos la extensión adecuada según tu organización.', 'Comprobamos el nombre antes de avanzar con el trámite.'],
  'Servidor VPS': ['Una instancia virtual para alojar tu proyecto.', 'La propuesta especifica capacidad, límites y uso previsto.', 'Evaluamos ampliaciones si el proyecto requiere más recursos.'],
  'Mantenimiento web': ['Atendemos las actualizaciones acordadas durante el periodo.', 'Revisamos el estado del sitio de forma periódica.', 'Delimitamos tareas y frecuencia en la propuesta mensual.'],
  'Auditoría SEO técnica': ['Analizamos aspectos técnicos que afectan la visibilidad.', 'Separamos los hallazgos según su impacto y urgencia.', 'Entregamos una guía para decidir las siguientes acciones.'],
  'SEO técnico mensual': ['Acordamos qué problemas técnicos abordar primero.', 'Ejecutamos las tareas incluidas en el periodo contratado.', 'Revisamos el avance y ajustamos las prioridades técnicas.'],
  'Seguridad y desinfección web': ['Identificamos el problema y el estado del sitio.', 'Definimos la intervención según el incidente encontrado.', 'Proponemos ajustes para reducir la exposición futura.'],
  'Migración web o correo': ['Organizamos las etapas antes del cambio de proveedor.', 'Revisamos accesos, contenido y requisitos de ambos servicios.', 'Coordinamos la transición según el alcance acordado.'],
  'Optimización de velocidad': ['Medimos los factores que ralentizan el sitio.', 'Aplicamos ajustes viables para la tecnología utilizada.', 'Priorizamos el trabajo según el estado real de la web.'],
  'Integraciones y CRM': ['Revisamos los sistemas, datos y procesos que deben conectarse.', 'Planteamos una conexión viable entre herramientas compatibles.', 'Concretamos qué información se intercambia y en qué condiciones.']
};

const money = value => new Intl.NumberFormat('es-PE', { maximumFractionDigits: 0 }).format(value);
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function renderServicePricing(service) {
  const selected = offers.filter(offer => offer.slug === service.slug);
  if (!selected.length) return '';
  const cards = selected.map(offer => {
    const message = `Hola, OdiseaCloud. Quiero consultar por ${offer.name}${offer.price ? ` (precio de lanzamiento S/ ${money(offer.price)})` : ''}. ¿Me pueden ayudar a revisar el alcance?`;
    return `<article class="service-price-card${offer.featured ? ' service-price-card-featured' : ''}">
      <div class="service-price-top">
        <div class="service-price-heading">${offer.featured ? '<span class="service-price-label">Opción inicial</span>' : ''}<h3>${esc(offer.name)}</h3><p class="service-price-scope">${esc(offer.scope)}</p></div>
        <div class="service-price-figure">${offer.price ? `<span class="service-price-kicker">${offer.unit.includes('desde') ? 'Inversión desde' : 'Precio de lanzamiento'}</span><div class="service-price-amount"><span>S/</span> ${money(offer.price)}</div><span class="service-price-unit">${esc(offer.unit)}</span>${offer.regular > offer.price ? `<p class="service-price-regular">Precio regular <s>S/ ${money(offer.regular)}</s></p>` : ''}` : '<span class="service-price-kicker">Propuesta personalizada</span><div class="service-price-amount service-price-quote">A medida</div>'}</div>
      </div>
      <div class="service-price-details"><div class="service-price-includes"><strong>Alcance detallado</strong><ul>${benefits[offer.name].map((item, index) => `<li><span class="service-benefit-icon" aria-hidden="true">✓</span><span><b>${esc(item)}</b><small>${esc(benefitDetails[offer.name][index])}</small></span></li>`).join('')}</ul></div>
      ${offer.note ? `<p class="service-price-note"><strong>A tener en cuenta</strong>${esc(offer.note)}</p>` : ''}<a class="service-price-cta${offer.price ? '' : ' is-outline'}" href="#" data-whatsapp="${esc(message)}" data-cta="Cotizar ${esc(offer.name)}">Consultar este servicio <span aria-hidden="true">↗</span></a></div>
    </article>`;
  }).join('');
  const title = selected.every(offer => !offer.price) ? 'Definimos el alcance contigo' : selected.length > 1 ? 'Elige cómo quieres empezar' : 'Una inversión clara para empezar';
  return `<section class="section service-pricing-section" id="precios-servicio" aria-labelledby="service-pricing-title"><div class="container service-pricing-layout">
    <div class="service-pricing-copy"><span class="section-badge">${selected.some(offer => offer.price) ? 'Precios y alcance' : 'Alcance a medida'}</span><h2 id="service-pricing-title">${title}</h2>
      <p>Te mostramos un punto de partida y qué incluye. Antes de comenzar confirmamos contigo el alcance, los plazos y cualquier costo de terceros.</p><p>Precios en soles peruanos (PEN). Si nos escribes desde otro país de Latinoamérica, confirmamos la moneda y la forma de pago en tu propuesta.</p>
      <div class="service-pricing-assurance"><span aria-hidden="true">✓</span><span>La propuesta final deja claros los entregables y costos antes de contratar.</span></div>
    </div><div class="service-pricing-cards">${cards}</div>
  </div></section>`;
}

function renderHeroPrice(service) {
  const selected = offers.filter(offer => offer.slug === service.slug);
  if (!selected.length) return '';
  if (service.slug === 'tiendas-virtuales') {
    const options = selected.filter(offer => offer.price).map(offer => `
      <span class="service-hero-plan">
        <span>${esc(offer.heroLabel || offer.name)}</span>
        <strong>S/ ${money(offer.price)}</strong>
      </span>`).join('');
    return `<a class="service-hero-price service-hero-price-compare" href="#precios-servicio">
      <span class="service-hero-plan-options">${options}
      </span>
      <small>Comparar planes <span aria-hidden="true">↓</span></small>
    </a>`;
  }
  const prices = selected.filter(offer => offer.price).map(offer => offer.price);
  if (!prices.length) {
    return `<a class="service-hero-price service-hero-price-quote" href="#precios-servicio"><span>Precio</span><strong>A medida</strong><small>Ver alcance y cotizar <span aria-hidden="true">↓</span></small></a>`;
  }
  const lowest = Math.min(...prices);
  const offer = selected.find(item => item.price === lowest);
  return `<a class="service-hero-price" href="#precios-servicio"><span>${esc(offer.heroLabel || 'Precio de lanzamiento')}</span><strong><small>S/</small> ${money(lowest)} <small>${esc(offer.unit)}</small></strong><small>Ver qué incluye <span aria-hidden="true">↓</span></small></a>`;
}

module.exports = { offers, renderServicePricing, renderHeroPrice, money };
