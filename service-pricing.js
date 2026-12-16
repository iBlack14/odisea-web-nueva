const { company } = require('./data/servicios.json');

const hostingPlans = [
  { name: 'Esencial', price: 120, storage: 5, sites: 1, mailboxes: 5, scope: 'Para publicar la web de tu negocio y atender consultas desde tu dominio.' },
  { name: 'Negocio', price: 180, storage: 10, sites: 3, mailboxes: 15, featured: true, scope: 'Para empresas con varios sitios y buzones para distintas áreas.' },
  { name: 'Profesional', price: 240, storage: 15, sites: 5, mailboxes: 30, scope: 'Para administrar varios sitios y más cuentas de correo desde un solo panel.' }
].map(plan => ({
  ...plan,
  slug: 'hosting-web',
  category: 'infraestructura',
  unit: 'por año',
  heroLabel: 'Planes anuales desde',
  note: `${plan.storage} GB NVMe, hasta ${plan.sites} ${plan.sites === 1 ? 'sitio' : 'sitios'} y ${plan.mailboxes} buzones. cPanel, SSL y registro .com incluido el primer año. Dominio .pe con costo adicional.`
}));

const mailPlans = [
  { id: 'correo-individual', name: 'Individual', price: 47, scope: 'Un buzón para trabajar con tu propio dominio.', specs: [['Buzones', '1'], ['Plataforma', 'cPanel'], ['Acceso', 'Webmail e IMAP']] },
  { id: 'correo-equipo', name: 'Equipo', price: 129, featured: true, scope: 'Buzones separados para ventas, administración y atención.', specs: [['Buzones', '3'], ['Plataforma', 'cPanel'], ['Acceso', 'Webmail e IMAP']] },
  { id: 'correo-teams', name: 'Empresarial', scope: 'Para empresas que necesitan más.', specs: [['Buzones', 'Personalizado'], ['Plataforma', 'Según tus necesidades'], ['Migración', 'Opcional']] }
].map(plan => ({
  ...plan,
  slug: 'correo-corporativo',
  category: 'infraestructura',
  unit: 'por año',
  note: plan.price ? `${plan.specs[0][1]} ${plan.specs[0][1] === '1' ? 'buzón' : 'buzones'} con dominio propio. Registro del dominio y migración por separado.` : 'Configuración, licencias y migración según el alcance acordado.'
}));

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
  ...hostingPlans,
  ...mailPlans,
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

function whatsappLink(message, label, className) {
  const url = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return `<a class="${className}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" data-whatsapp="${esc(message)}" data-cta="${esc(label)}">${esc(label)}</a>`;
}

function renderPlan(plan, id, specs, message, button) {
  return `<article id="${id}" class="hosting-plan${plan.featured ? ' hosting-plan-featured' : ''}" aria-labelledby="${id}-title">
    <header><h3 id="${id}-title">${esc(plan.name)}</h3>${plan.featured ? '<span class="hosting-plan-recommended">Recomendado</span>' : ''}
      <p>${esc(plan.scope)}</p>
    </header>
    <p class="hosting-plan-price">${plan.price ? `<strong><span>S/</span> ${money(plan.price)}</strong> al año` : '<strong class="hosting-plan-quote">A medida</strong>'}</p>
    <dl class="hosting-plan-specs">
      ${specs.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
    </dl>
    ${whatsappLink(message, button, `service-price-cta${plan.featured ? '' : ' is-outline'}`)}
  </article>`;
}

function renderHostingPricing() {
  const features = [
    ['Precio anual', plan => `S/ ${money(plan.price)}`],
    ['Almacenamiento NVMe', plan => `${plan.storage} GB`],
    ['Sitios web', plan => String(plan.sites)],
    ['Correos corporativos', plan => String(plan.mailboxes)],
    ['Certificado SSL', () => 'Gratis'],
    ['Panel cPanel', () => 'Incluido'],
    ['Bases de datos MySQL', () => 'Incluidas'],
    ['Acceso FTP', () => 'Incluido'],
    ['Subdominios', () => 'Incluidos'],
    ['Soporte técnico', () => 'Incluido']
  ];
  const planHeaders = hostingPlans.map(plan => {
    const label = `Solicitar ${plan.name} por WhatsApp`;
    const message = `Hola, OdiseaCloud. Me interesa el plan de hosting ${plan.name} de S/ ${money(plan.price)} al año. ¿Podemos revisar el dominio y la activación?`;
    return `<th scope="col" class="hosting-comparison-plan${plan.featured ? ' is-featured' : ''}">
      <div class="hosting-comparison-plan-head">
        ${plan.featured ? '<span class="hosting-plan-recommended">Recomendado</span>' : ''}
        <h3 id="hosting-${plan.name.toLowerCase()}-title">${esc(plan.name)}</h3>
        <p>${esc(plan.scope)}</p>
        ${whatsappLink(message, label, `service-price-cta${plan.featured ? '' : ' is-outline'}`)}
      </div>
    </th>`;
  }).join('');
  const featureRows = features.map(([label, value]) => `<tr>
    <th scope="row">${esc(label)}</th>
    ${hostingPlans.map(plan => `<td${plan.featured ? ' class="is-featured"' : ''}>${esc(value(plan))}</td>`).join('')}
  </tr>`).join('');
  const comparison = `<div class="hosting-comparison-wrap">
    <table class="hosting-comparison">
      <caption class="visually-hidden">Comparación de planes de hosting web</caption>
      <thead><tr><th scope="col" class="hosting-comparison-label">Características</th>${planHeaders}</tr></thead>
      <tbody>${featureRows}</tbody>
    </table>
  </div>`;
  return `<section class="section service-pricing-section hosting-pricing" id="precios-servicio" aria-labelledby="service-pricing-title">
    <div class="container">
      <div class="hosting-pricing-heading"><h2 id="service-pricing-title">Planes de hosting web</h2><p>Elige el espacio, los sitios y los buzones que necesita tu negocio. Precios anuales en soles peruanos.</p></div>
      ${comparison}
      <div class="hosting-included">
        <h3>Incluido en todos los planes</h3>
        <ul>
          <li><strong>Dominio .com el primer año</strong><span>Registro nuevo anual sujeto a disponibilidad. El dominio .pe y la renovación se cotizan por separado.</span></li>
          <li><strong>cPanel y certificado SSL</strong><span>Una cuenta cPanel para gestionar tus sitios, archivos, bases de datos y buzones. SSL incluido para tus sitios.</span></li>
          <li><strong>Correo con tu dominio</strong><span>Webmail y conexión por IMAP/SMTP a aplicaciones compatibles. El espacio NVMe se comparte entre webs, bases de datos y correo.</span></li>
        </ul>
      </div>
      <aside class="hosting-mail-panel" aria-labelledby="hosting-mail-title">
        <div><h3 id="hosting-mail-title">Correo profesional para tu equipo</h3><p>Usa direcciones como <b>ventas@tuempresa.com</b> o <b>soporte@tuempresa.com</b>. Si necesitas migrar buzones, configurar Outlook o preparar Microsoft 365 o Google Workspace, solicita una propuesta de Correo Teams.</p></div>
        <a class="btn btn-outline" href="../correo-corporativo/#correo-teams">Ver Correo Teams</a>
      </aside>
    </div>
  </section>`;
}

function renderMailPricing() {
  const benefits = {
    'correo-individual': ['Correo con dominio propio', 'Webmail desde navegador', 'IMAP / POP3 / SMTP', 'SSL / TLS', 'Antispam', 'cPanel'],
    'correo-equipo': ['Todo lo de Individual', 'Cuentas independientes', 'Correos para cada área', 'Acceso multidispositivo', 'Administración centralizada', 'Configuración inicial'],
    'correo-teams': ['Buzones según necesidad', 'Migración de correos', 'Configuración DNS', 'Google Workspace opcional', 'Microsoft 365 opcional', 'Asesoría técnica']
  };
  const cards = mailPlans.map(plan => {
    const message = plan.price
      ? `Hola, OdiseaCloud. Me interesa el plan de correo ${plan.name} de S/ ${money(plan.price)} al año. ¿Podemos revisar mi dominio y la activación?`
      : `Hola, OdiseaCloud. Quiero cotizar ${plan.name} para mi equipo. ¿Podemos revisar el número de buzones, el dominio y si necesitamos migrar correos?`;
    const button = plan.price ? 'Solicitar' : 'Cotizar';
    return `<article id="${plan.id}" class="mail-plan-card${plan.featured ? ' is-featured' : ''}" aria-labelledby="${plan.id}-title">
      <header class="mail-plan-card-head">
        ${plan.featured ? '<span class="mail-plan-label">Recomendado</span>' : ''}
        <h3 id="${plan.id}-title">${esc(plan.name)}</h3>
        <p>${esc(plan.scope)}</p>
        <div class="mail-plan-price">${plan.price ? `<strong>S/ ${money(plan.price)}</strong><span>al año</span>` : '<strong>Cotización</strong><span>Según requerimientos</span>'}</div>
      </header>
      <div class="mail-plan-card-body">
        <h4>${esc(plan.specs[0][1])} ${plan.price ? plan.specs[0][1] === '1' ? 'buzón' : 'buzones' : ''}</h4>
        <ul>${benefits[plan.id].map(item => `<li>${item}</li>`).join('')}</ul>
        ${whatsappLink(message, button, `mail-plan-cta${plan.featured ? '' : ' is-outline'}`)}
      </div>
    </article>`;
  }).join('');
  return `<section class="section service-pricing-section hosting-pricing mail-pricing" id="precios-servicio" aria-labelledby="service-pricing-title">
    <div class="container">
      <div class="hosting-pricing-heading"><h2 id="service-pricing-title">Planes de correo corporativo</h2><p>Contrata buzones con tu dominio, incluso si tienes el hosting con otro proveedor. Precios anuales en soles peruanos.</p></div>
      <div class="mail-plan-grid">${cards}</div>
      <div class="hosting-included">
        <h3>Configuración y costos adicionales</h3>
        <ul>
          <li><strong>Tu dominio</strong><span>Puedes conectar el dominio que ya usas. Si necesitas registrar uno, se cotiza por separado.</span></li>
          <li><strong>Tus buzones</strong><span>Te ayudamos con la activación y la autenticación del dominio. Confirmamos la cuota por buzón antes de contratar.</span></li>
          <li><strong>Migración y licencias</strong><span>Cotizamos el traslado de mensajes y carpetas, y las licencias de Microsoft 365 o Google Workspace según tu equipo.</span></li>
        </ul>
      </div>
      <aside class="hosting-mail-panel" aria-labelledby="mail-hosting-title">
        <div><h3 id="mail-hosting-title">¿También necesitas alojar tu web?</h3><p>Los planes de hosting incluyen alojamiento NVMe, cPanel y buzones corporativos en una misma cuenta.</p></div>
        <a class="btn btn-outline" href="../hosting-web/#precios-servicio">Ver planes de hosting</a>
      </aside>
    </div>
  </section>`;
}

function renderServicePricing(service) {
  if (service.slug === 'hosting-web') return renderHostingPricing();
  if (service.slug === 'correo-corporativo') return renderMailPricing();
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
  return `<a class="service-hero-price" href="#precios-servicio"><span>${esc(offer.heroLabel || 'Precio de lanzamiento')}</span><strong><small>S/</small> ${money(lowest)} <small>${esc(offer.unit)}</small></strong><small>${service.slug === 'hosting-web' ? 'Comparar planes' : 'Ver qué incluye'} <span aria-hidden="true">↓</span></small></a>`;
}

module.exports = { offers, renderServicePricing, renderHeroPrice, money };
