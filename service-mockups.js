// Shared illustrative interfaces for the catalog and individual service heroes.
const details = {
  'desarrollo-web': ['Diseño y desarrollo web', 'web', 'Sitios corporativos', 'Diseño responsive'],
  'tiendas-virtuales': ['Tiendas virtuales', 'shop', 'Catálogo de productos', 'Pagos online'],
  'rediseno-web': ['Rediseño de páginas web', 'redesign', 'Nueva experiencia', 'Mejor estructura'],
  'sistemas-web': ['Sistemas web a medida', 'dashboard', 'Paneles de gestión', 'Roles y permisos'],
  'desarrollo-aplicaciones-moviles': ['Desarrollo de aplicaciones móviles', 'mobile-app', 'Android e iOS', 'MVP a medida'],
  'aulas-virtuales': ['Aulas virtuales y eLearning', 'campus', 'Cursos y evaluaciones', 'Clases en vivo'],
  'integraciones-automatizaciones': ['Automatización e integración de CRM', 'flow', 'Procesos conectados', 'Menos tareas manuales'],
  'hosting-web': ['Hosting web', 'hosting', 'Panel de control', 'SSL y respaldos'],
  'correo-corporativo': ['Correo corporativo', 'mail', 'Tu propio dominio', 'Equipos conectados'],
  'dominios': ['Dominios para tu negocio', 'domain', 'Identidad digital', 'Gestión de DNS'],
  'servidores-vps': ['Servidores VPS y Cloud', 'vps', 'Recursos dedicados', 'Escalabilidad'],
  'mantenimiento-web': ['Mantenimiento web', 'maintenance', 'Actualizaciones', 'Soporte técnico'],
  'seguridad-web': ['Seguridad web', 'security', 'Protección del sitio', 'Limpieza de malware'],
  'migracion-web': ['Migración de páginas web', 'migration', 'Traslado de archivos', 'Configuración técnica'],
  'optimizacion-velocidad': ['Optimización de velocidad', 'speed', 'Core Web Vitals', 'Carga más rápida'],
  'seo-tecnico': ['SEO técnico', 'chart', 'Indexación', 'Estructura del sitio']
};

const browser = (address, body) => `<div class="demo-browser"><div class="demo-chrome"><i></i><i></i><i></i><span>${address}</span></div>${body}</div>`;
const badge = (icon, symbol, title, subtitle) => `<div class="demo-confirm"><span>${icon(symbol)}</span><div><b>${title}</b><small>${subtitle}</small></div></div>`;
const meter = (value) => `<div class="demo-meter"><i style="--fill:${value}%"></i></div>`;
const bars = (values) => `<div class="demo-bars">${values.map((value, index) => `<i style="--fill:${value}%;--step:${index}"></i>`).join('')}</div>`;
const node = (icon, symbol, label, step) => `<div class="demo-node" style="--step:${step}"><span>${icon(symbol)}</span><b>${label}</b></div>`;
const route = (count) => `<div class="demo-route">${Array.from({ length: count }, (_, i) => `<i style="--step:${i}"></i>`).join('')}</div>`;
const heading = (title, context) => `<div class="demo-heading"><b>${title}</b><small>${context}</small></div>`;

function appScreenshots(decorative = false) {
  return `<div class="app-screens">
    <div class="app-screen app-screen-access">
      <img src="/assets/images/aplicacion-odiseacloud/app-odiseacloud-acceso-movil.jpg" alt="${decorative ? '' : 'Pantalla de inicio de sesión de la aplicación móvil de OdiseaCloud'}" width="720" height="1600" loading="${decorative ? 'lazy' : 'eager'}" decoding="async">
    </div>
    <div class="app-screen app-screen-catalog">
      <img src="/assets/images/aplicacion-odiseacloud/app-odiseacloud-catalogo-servicios-hosting.jpg" alt="${decorative ? '' : 'Pantalla de Operaciones de la app OdiseaCloud con el catálogo de servicios y las pestañas de renovaciones y proveedores'}" width="720" height="1600" ${decorative ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">
    </div>
  </div>`;
}

function appProjectsGallery() {
  const projects = [
    {
      id: 'kora',
      name: 'Kora Vendedor',
      description: 'Aplicación para administrar productos, pedidos, pagos y entregas desde el celular.',
      images: [
        ['kora-01-resumen-vendedor.jpg', 'Resumen de ventas de Kora Vendedor'],
        ['kora-02-resumen-tienda.jpg', 'Resumen de la tienda en Kora Vendedor'],
        ['kora-03-seguimiento-pedido.jpg', 'Seguimiento de un pedido en Kora Vendedor'],
        ['kora-04-estado-pedido.jpg', 'Estado del pedido en Kora Vendedor'],
        ['kora-05-compra-confirmada.jpg', 'Compra confirmada en Kora Vendedor'],
        ['kora-06-pedidos.jpg', 'Listado de pedidos en Kora Vendedor'],
        ['kora-07-pago.jpg', 'Pago con tarjeta en Kora Vendedor'],
        ['kora-08-metodo-entrega.jpg', 'Método de entrega en Kora Vendedor'],
        ['kora-09-direccion-entrega.jpg', 'Dirección de entrega en Kora Vendedor'],
        ['kora-10-confirmar-compra.jpg', 'Confirmación de compra en Kora Vendedor'],
        ['../odiseaedu/odiseaedu-02-inicio.jpg', 'Inicio de la tienda Kora'],
        ['../odiseaedu/odiseaedu-01-mis-favoritos.jpg', 'Productos favoritos en Kora'],
        ['../odiseaedu/odiseaedu-05-carrito.jpg', 'Carrito de compras de Kora']
      ]
    },
    {
      id: 'odiseaedu',
      name: 'OdiseaEdu',
      description: 'Experiencia educativa móvil para revisar cursos, clases, tareas y progreso académico.',
      images: [
        ['odiseaedu-03-resumen-academico.jpg', 'Resumen académico de OdiseaEdu'],
        ['odiseaedu-04-panel-colegio.jpg', 'Panel del colegio en OdiseaEdu'],
        ['odiseaedu-06-clases-y-tareas.jpg', 'Clases y tareas en OdiseaEdu'],
        ['odiseaedu-07-progreso-academico.jpg', 'Progreso académico en OdiseaEdu']
      ]
    },
    {
      id: 'motometa',
      kicker: 'App Android · Kotlin y Firebase',
      name: 'MotoMeta',
      description: 'Aplicación Android para ahorrar por tu moto y otras metas. Registra abonos, mide tu avance mensual, comparte cuentas QR y detecta pagos con Efectibank.',
      download: {
        href: '/assets/downloads/MotoMeta_1.13_14.apk',
        file: 'MotoMeta_1.13_14.apk',
        label: 'Descargar APK (v1.13 · 21.9 MB)',
        note: 'Android 7.0 o superior'
      },
      images: [
        ['motometa-01-metas.webp', 'Mis metas de ahorro en MotoMeta'],
        ['motometa-02-progreso.webp', 'Progreso mensual y gráfico de ahorro en MotoMeta'],
        ['motometa-03-nueva-meta.webp', 'Creación de nueva meta en MotoMeta'],
        ['motometa-04-calendario-meta.webp', 'Calendario de fecha objetivo en MotoMeta'],
        ['motometa-05-abono-yape.webp', 'Registro de abono con Yape en MotoMeta'],
        ['motometa-06-abono-efectibank.webp', 'Detección de pago con Efectibank en MotoMeta'],
        ['motometa-07-cuentas-qr.webp', 'Mis cuentas de ahorro y códigos QR en MotoMeta'],
        ['motometa-08-nueva-cuenta.webp', 'Agregar nueva cuenta de pago en MotoMeta'],
        ['motometa-09-perfil.webp', 'Perfil de usuario en MotoMeta']
      ]
    }
  ];
  return `<section class="section app-projects-section" aria-labelledby="app-projects-title">
    <div class="container">
      <div class="section-header app-projects-heading">
        <span class="section-badge">Aplicaciones en acción</span>
        <h2 class="section-title" id="app-projects-title">Tres experiencias móviles, tres formas de crecer</h2>
        <p class="section-subtitle">Explora capturas reales de soluciones pensadas para vender, enseñar, ahorrar y administrar desde cualquier lugar.</p>
      </div>
      <div class="app-projects-grid">
        ${projects.map(project => `<article class="app-project-card" id="app-project-card-${project.id}" aria-labelledby="app-project-${project.id}">
          <div class="app-project-copy"><span class="app-project-kicker">${project.kicker || 'Aplicación móvil'}</span><h3 id="app-project-${project.id}">${project.name}</h3><p>${project.description}</p><span class="app-project-count">${project.images.length} pantallas · Vista móvil</span>${project.download ? `<div class="app-project-actions"><a class="app-project-download" href="${project.download.href}" download="${project.download.file}">${project.download.label}</a><small class="app-project-download-note">${project.download.note}</small></div>` : ''}</div>
          <div class="app-project-shots" aria-label="Capturas de ${project.name}">
            ${project.images.map(([file, alt], index) => `<figure class="app-project-shot"><img src="/assets/images/aplicaciones/${project.id}/${file}" alt="${alt}" width="360" height="800" loading="${index < 2 ? 'lazy' : 'lazy'}" decoding="async"><figcaption>${String(index + 1).padStart(2, '0')}</figcaption></figure>`).join('')}
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}

const scenes = {
  web: () => `
    ${browser('estudionorte.pe', `<div class="demo-web-content">
      <div class="demo-web-art"></div><div class="demo-web-nav"><b>Norte.</b><span>Estudio &nbsp; Proyectos</span></div>
      <div class="demo-web-copy"><b>Espacios para<br>lo que viene.</b><span>Ver proyectos ↗</span></div>
    </div>`)}
    <div class="demo-phone"><div class="demo-phone-gallery">
      <div class="demo-phone-art"></div><b>Espacios para<br>lo que viene.</b><span>Ver proyectos</span>
      <div class="demo-phone-art"></div><b>Espacios de trabajo</b>
    </div></div>`,

  shop: (icon) => `
    ${browser('lume.pe', `<div class="demo-shop-content"><div class="demo-shop-photo"></div>
      <div class="demo-shop-nav"><b>Lumé</b>${icon('shopping-bag')}</div>
      <div class="demo-shop-copy"><b>Nueva<br>colección</b><span>Ver colección</span></div>
    </div>`)}
    <div class="demo-checkout"><b>Tu bolsa</b><div class="demo-checkout-item"><i></i><div><b>Chompa de alpaca</b><small>S/ 289.00</small></div></div>
      <div class="demo-pay">Pagar pedido<span>✓ &nbsp; Pago confirmado</span></div>
    </div>`,

  redesign: () => `
    ${browser('estudionorte.pe', `<div class="demo-compare">
      <div class="demo-compare-before"><b>Norte</b><small>Inicio &nbsp; Servicios &nbsp; Contacto</small><div>Estudio de arquitectura</div><i></i><i></i></div>
      <div class="demo-compare-after"><div class="demo-web-art"></div><b>Norte.</b><strong>Otra forma<br>de habitar.</strong></div>
      <div class="demo-compare-divider"><span>‹ ›</span></div>
    </div>`)}
    <div class="demo-compare-labels"><span>Antes</span><span>Después</span></div>`,

  dashboard: (icon) => `
    <div class="demo-board demo-panel">
      ${heading('Proyectos', 'Vista de tablero')}
      <div class="demo-kanban">
        <div><small>Por iniciar</small><span>Portal de clientes</span></div>
        <div><small>En curso</small><span>Panel de ventas</span></div>
        <div><small>Listo</small><span>Control de accesos</span></div>
      </div>
      <div class="demo-task"><i></i> Integrar pagos</div>
    </div>
    ${badge(icon, 'check', 'Tarea completada', 'Panel de operaciones')}`,

  'mobile-app': () => appScreenshots(true),

  campus: (icon) => `
    <div class="demo-campus-screen demo-panel"></div>
    <div class="demo-lesson demo-panel">
      <small>Siguiente lección</small><b>Conversaciones cotidianas</b>${meter(88)}
      <div class="demo-lesson-time"><span>▶ &nbsp; Clase grabada</span><span>08:24</span></div>
    </div>
    <div class="demo-campus-check">${icon('check')} Lección completada</div>`,

  flow: (icon) => `
    <div class="demo-flow-copy">${heading('Seguimiento comercial', 'Flujo activo')}</div>
    <div class="demo-node-row">
      ${route(2)}${node(icon, 'file-text', 'Formulario', 0)}${node(icon, 'layers', 'CRM', 1)}${node(icon, 'mail', 'Correo', 2)}
    </div>
    ${badge(icon, 'check', 'Prospecto registrado', 'Correo de bienvenida enviado')}`,

  hosting: (icon) => `
    <div class="demo-host-photo"></div>
    <div class="demo-host-panel demo-panel">
      ${heading('Panel de hosting', 'En línea')}
      <div class="demo-service-row">${icon('globe')} <b>tuempresa.pe</b><small>SSL activo</small></div>
      <div class="demo-host-storage"><small>Almacenamiento</small><b>2,7 / 10 GB</b></div>${meter(27)}
    </div>
    ${badge(icon, 'check', 'Correo activado', 'ventas@tuempresa.pe')}`,

  mail: (icon) => `
    <div class="demo-mailbox demo-panel">
      <div class="demo-mail-sidebar">${icon('mail')}<i></i><i></i><i></i></div>
      <div class="demo-inbox">${heading('Recibidos', '@tuempresa.pe')}
        <div class="demo-inbox-row"><i>AC</i><div><b>Ana Castillo</b><small>Propuesta aprobada</small></div><span>Ahora</span></div>
        <div class="demo-inbox-row"><i>MR</i><div><b>Marco Rojas</b><small>Reunión del equipo</small></div><span>9:41</span></div>
        <div class="demo-inbox-row"><i>EO</i><div><b>Equipo Operaciones</b><small>Resumen semanal</small></div><span>9:24</span></div>
      </div>
    </div>
    ${badge(icon, 'mail', 'Correo nuevo', 'Propuesta aprobada')}`,

  domain: (icon) => `
    <div class="demo-domain-panel demo-panel"><b>Encuentra tu dominio</b>
      <div class="demo-domain-search">${icon('globe')} <strong>tuempresa.pe</strong><span>Buscar</span></div>
      <div class="demo-extensions"><span>.com</span><span>.pe</span><span>.com.pe</span></div>
    </div>
    ${badge(icon, 'check', 'tuempresa.pe', 'Ejemplo de disponibilidad')}`,

  vps: (icon) => `
    <div class="demo-vps-panel demo-panel">
      ${heading('Nodo cloud 01', 'Operativo')}
      <div class="demo-vps-body"><div><small>CPU</small><b>4 vCPU</b><small>Memoria</small><b>8 GB</b></div>
        ${bars([32, 47, 40, 58, 51, 73, 64, 81, 68, 76, 89, 81])}
      </div>
    </div>
    ${badge(icon, 'layers', 'Instancia activa', 'Recursos dedicados')}`,

  maintenance: (icon) => `
    <div class="demo-calendar demo-panel"><b>Agenda técnica</b>
      <div>${Array.from({ length: 21 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div>
    </div>
    <div class="demo-checklist demo-panel"><b>Rutina del sitio</b>
      ${['Copia de seguridad', 'Actualizar plugins', 'Revisar el sitio'].map((item, index) => `<div style="--step:${index}"><i>${icon('check')}</i>${item}</div>`).join('')}
    </div>`,

  security: (icon) => `
    <div class="demo-shield"><div></div>${icon('shield-check')}<i></i></div>
    <div class="demo-security-panel demo-panel">
      <b>Protección web</b>
      <div><span>Certificado SSL</span><i>✓</i></div>
      <div><span>Accesos seguros</span><i>✓</i></div>
      <div><span>Copias verificadas</span><i>✓</i></div>
    </div>`,

  migration: (icon) => `
    <div class="demo-migration-copy">${heading('Traslado del sitio', 'Servidor a servidor')}</div>
    <div class="demo-node-row">${route(1)}${node(icon, 'layers', 'Origen', 0)}${node(icon, 'globe', 'Destino', 1)}</div>
    ${badge(icon, 'check', 'Sitio transferido', 'Archivos y base de datos')}`,

  speed: (icon) => `
    <div class="demo-speed-panel demo-panel">
      <div class="demo-speed-gauge"><b>98<small>Rendimiento</small></b></div>
      <div class="demo-speed-data"><b>Auditoría móvil</b><div><small>LCP</small><strong>1,2 s</strong></div><div><small>INP</small><strong>110 ms</strong></div><div><small>CLS</small><strong>0,02</strong></div></div>
    </div>
    ${badge(icon, 'check', 'Recursos optimizados', 'Medición de ejemplo')}`,

  chart: (icon) => `
    <div class="demo-seo-panel demo-panel">
      <div class="demo-seo-search">${icon('globe')} tuempresa.pe</div>
      <div class="demo-seo-result"><small>tuempresa.pe › servicios</small><b>Servicios para tu empresa</b><span>Páginas accesibles y fáciles de encontrar.</span></div>
      <div class="demo-seo-status"><span>✓ Sitemap</span><span>✓ Metadatos</span><span>✓ Indexación</span></div>
    </div>`,

  overview: (icon) => `
    <div class="demo-overview-panel demo-panel">
      ${heading('Operación digital', 'Resumen')}
      <div class="demo-overview-metrics"><div><small>Visitantes</small><b>1.248</b></div><div><small>Contactos</small><b>36</b></div><div><small>Pedidos</small><b>24</b></div></div>
      ${bars([28, 41, 35, 51, 47, 55, 64, 56, 77, 69, 83, 95])}
    </div>
    ${badge(icon, 'check', 'Servicios conectados', 'Sitio, plataforma e infraestructura')}`
};

function mockup(type, icon) {
  return `<div class="service-demo demo-${type}" data-service-demo aria-hidden="true">${scenes[type](icon)}</div>`;
}

function redesignDemo() {
  return `<div class="redesign-demo">
    <div class="redesign-browser-bar"><span class="redesign-dots"><i></i><i></i><i></i></span><span class="redesign-address">tuempresa.pe</span><span class="redesign-browser-action">↗</span></div>
    <div class="redesign-stage">
      <div class="redesign-site redesign-before"><div class="redesign-old-nav"><b>EMPRESA</b><span>Inicio &nbsp; Servicios &nbsp; Contacto</span></div><div class="redesign-old-hero"><span class="redesign-old-image"></span><div><small>BIENVENIDOS</small><b>Somos tu mejor opción</b><i></i><i></i><i></i></div></div><div class="redesign-old-cards"><span></span><span></span><span></span></div></div>
      <div class="redesign-site redesign-after"><div class="redesign-new-nav"><b>norte<span>.</span></b><span>Servicios &nbsp; Nosotros &nbsp; Proyectos</span><em>Conversemos ↗</em></div><div class="redesign-new-hero"><div><small>ESTRATEGIA DIGITAL PARA CRECER</small><b>Una web que<br><span>habla por tu marca.</span></b><p>Diseño claro, contenido con propósito y una experiencia pensada para tus clientes.</p><em>Explorar servicios ↗</em></div><div class="redesign-new-art"><i></i><i></i><i></i></div></div><div class="redesign-new-cards"><span><b>01</b>Más claridad</span><span><b>02</b>Mejor navegación</span><span><b>03</b>Lista para móvil</span></div></div>
      <div class="redesign-scan" aria-hidden="true"><span></span></div>
    </div>
    <div class="redesign-timeline"><span class="redesign-phase">Antes</span><span class="redesign-progress"><i></i></span><span class="redesign-phase">Después</span></div>
  </div>`;
}


module.exports = { appScreenshots, appProjectsGallery, details, mockup, redesignDemo };
