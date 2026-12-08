// Shared illustrative interfaces for the catalog and individual service heroes.
const details = {
  'desarrollo-web': ['Diseño y desarrollo web', 'web', 'Sitios corporativos', 'Diseño responsive'],
  'tiendas-virtuales': ['Tiendas virtuales', 'shop', 'Catálogo de productos', 'Pagos online'],
  'rediseno-web': ['Rediseño de páginas web', 'redesign', 'Nueva experiencia', 'Mejor estructura'],
  'sistemas-web': ['Sistemas web a medida', 'dashboard', 'Paneles de gestión', 'Roles y permisos'],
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

function mockup(type, icon) {
  const frame = body => `<div class="cat-window"><div class="cat-window-bar"><i></i><i></i><i></i><span>odisea / ${type}</span></div>${body}</div>`;
  const bars = '<div class="cat-chart">' + [35, 52, 43, 68, 60, 82, 95].map(n => `<i style="--bar:${n}%"></i>`).join('') + '</div>';
  if (type === 'redesign') return frame(`<div class="cat-redesign"><header><b>Una nueva experiencia.</b><span>Antes → Después</span></header><div class="cat-compare"><div class="cat-before"><small>ANTES</small><i></i><i></i><i></i><div></div></div><span>↗</span><div class="cat-after"><small>AHORA</small><b>Menos ruido.<br>Más propósito.</b><div><i></i><i></i></div><em>Descubrir →</em></div></div><footer>Diseño · Navegación · Experiencia móvil</footer></div>`);
  if (type === 'hosting') return frame(`<div class="cat-hosting"><header><b>Mis sitios web</b><span>+ Añadir sitio</span></header><div class="cat-host-site"><i>W</i><div><b>tuempresa.pe</b><small>WordPress · Hosting administrado</small></div><em>Activo</em></div><div class="cat-host-tools">${['Archivos', 'Bases de datos', 'Certificado SSL', 'Respaldos'].map((s,i)=>`<div>${icon(['file-text','layers','shield-check','refresh-cw'][i])}<b>${s}</b></div>`).join('')}</div><footer><span>Almacenamiento</span><b>8.2 / 30 GB</b><i></i></footer></div>`);
  if (type === 'vps') return frame(`<div class="cat-vps"><header><span><i></i> cloud-node-01</span><small>Ubuntu · VPS</small></header><div class="cat-resource-grid">${[['CPU','4 vCPU','45%'],['Memoria','8 GB','62%'],['Disco','160 GB','32%']].map(([a,b,c])=>`<div><small>${a}</small><b>${b}</b><i style="--resource:${c}"></i></div>`).join('')}</div><div class="cat-terminal"><span>root@cloud-node:~</span><p>$ systemctl status nginx</p><b>● active (running)</b><p>$ <i></i></p></div></div>`);
  if (type === 'maintenance') return frame(`<div class="cat-maintenance"><header><b>Plan de mantenimiento</b><span>Este mes</span></header><div class="cat-maint-body"><div class="cat-calendar"><b>AGENDA TÉCNICA</b><div>${Array.from({length:21},(_,i)=>`<span class="${[3,8,16].includes(i)?'scheduled':''}">${i+1}</span>`).join('')}</div></div><div class="cat-maint-tasks"><p><i>✓</i><span>Respaldo realizado<small>Copia de seguridad</small></span></p><p><i>✓</i><span>Plugins actualizados<small>Revisión de versiones</small></span></p><p><i>◷</i><span>Próxima revisión<small>Programada en agenda</small></span></p></div></div></div>`);
  if (type === 'migration') return frame(`<div class="cat-migration"><header><b>Tu web, en su nuevo hogar.</b><small>MIGRACIÓN ASISTIDA</small></header><div class="cat-transfer"><div>${icon('layers')}<b>Servidor actual</b><small>Origen</small></div><span><i>→</i><i>→</i><i>→</i></span><div>${icon('globe')}<b>Nuevo servidor</b><small>Destino</small></div></div><footer><span>Archivos <b>✓</b></span><span>Base de datos <b>✓</b></span><span>DNS <b>✓</b></span></footer></div>`);
  if (type === 'chart') return frame(`<div class="cat-seo"><header><b>Visibilidad en buscadores</b><span>Auditoría SEO</span></header><div class="cat-seo-search">${icon('globe')} tuempresa.pe <i>⌕</i></div><div class="cat-search-result"><small>https://tuempresa.pe › servicios</small><b>Tu empresa, donde te buscan</b><p>Títulos, contenido y estructura que ayudan a los buscadores a entender tu sitio web.</p></div><footer><span>Indexación <b>✓</b></span><span>Sitemap <b>✓</b></span><span>Metadatos <b>✓</b></span></footer></div>`);
  if (type === 'dashboard') return frame(`<div class="cat-project-board"><header><b>Tu operación, organizada.</b><span>Vista de proyectos ▦</span></header><div class="cat-kanban">${[['Por iniciar','Portal de clientes','Documentación'],['En proceso','Panel de ventas','Integración de pagos'],['Completado','Registro de usuarios','Control de accesos']].map(([label,...tasks],i)=>`<div><small><i></i>${label}</small>${tasks.map((t,j)=>`<article><span>${['DISEÑO','DESARROLLO','ENTREGA'][i]}</span><b>${t}</b><footer><i>${['AC','MV'][j]}</i><em>···</em></footer></article>`).join('')}</div>`).join('')}</div></div>`);
  if (type === 'web') return frame(`<div class="cat-site-nav"><b>NOVA<span>®</span></b><i></i><i></i><em>Hablemos ↗</em></div><div class="cat-site-body"><div><small>IDEAS QUE TOMAN FORMA</small><b>Ideas que<br>conectan.</b><span class="cat-mini-button">Descubre más ↗</span></div><div class="cat-sculpture"><i></i><i></i><i></i></div></div><div class="cat-site-foot"><i></i><i></i><i></i></div>`);
  if (type === 'shop') return frame(`<div class="cat-site-nav"><b>ESTUDIO.</b><span>Colección / Objetos</span>${icon('shopping-bag')}</div><div class="cat-products">${['Lámpara Aura', 'Sillón Nube', 'Jarrón Terra'].map((s, i) => `<div><div class="cat-product-shape shape-${i}"><i></i></div><b>${s}</b><small>Ver producto ↗</small></div>`).join('')}</div>`);
  if (type === 'mail') return frame(`<div class="cat-mail"><aside>${icon('mail')}<b>Redactar +</b><span>Recibidos</span><span>Destacados</span><span>Enviados</span></aside><div><b>Tu equipo, conectado.</b>${['Propuesta de proyecto', 'Bienvenido al equipo', 'Reunión de coordinación'].map(s => `<p><i></i><span>${s}<small>contacto@tuempresa.pe</small></span></p>`).join('')}</div></div>`);
  if (type === 'domain') return frame(`<div class="cat-domain"><span>EL INICIO DE TU MARCA</span><b>Tu nombre. Tu espacio.</b><div>tuempresa.pe <strong>Buscar ↗</strong></div><p><i>.com</i><i>.pe</i><i>.com.pe</i><i>.net</i></p></div>`);
  if (type === 'flow') return frame(`<div class="cat-flow"><span>UN FLUJO. TODO CONECTADO.</span><div><b>${icon('file-text')}Formulario</b><i>→</i><b>${icon('layers')}CRM</b><i>→</i><b>${icon('mail')}Correo</b></div><p><i></i> Procesos que avanzan contigo</p></div>`);
  if (type === 'security') return frame(`<div class="cat-security"><div class="cat-shield">${icon('shield-check')}</div><b>Todo bajo control.</b><div><span>Certificado SSL <i>✓</i></span><span>Copias de seguridad <i>✓</i></span><span>Actualizaciones <i>✓</i></span></div></div>`);
  if (type === 'server') return frame(`<div class="cat-server"><div><span>INFRAESTRUCTURA CLOUD</span><b>Potencia para<br>seguir creciendo.</b><small>Recursos · Respaldos · Control</small></div><div class="cat-rack">${[1,2,3].map(() => `<div><i></i><i></i><span>•••</span></div>`).join('')}</div></div>`);
  if (type === 'speed') return frame(`<div class="cat-speed"><div class="cat-gauge"><b>98<small>Rendimiento</small></b></div><div><b>Cada segundo cuenta.</b><p>Contenido optimizado</p><p>Recursos más ligeros</p><p>Mejor experiencia móvil</p></div></div>`);
  if (type === 'campus') return frame(`<div class="cat-campus"><aside>${icon('layers')}<i></i><i></i><i></i></aside><div><b>Tu próximo aprendizaje.</b><div class="cat-lesson"><span>▶</span><div><small>MI CAMPUS VIRTUAL</small><b>Continúa donde lo dejaste</b></div></div><div class="cat-course-row"><span>Diseño digital <i></i></span><span>Gestión de proyectos <i></i></span></div></div></div>`);
  return frame(`<div class="cat-dashboard"><aside>${icon('layers')}<i></i><i></i><i></i></aside><div><div class="cat-dash-title"><b>${type === 'chart' ? 'Tu crecimiento, visible.' : 'Una visión de tu negocio.'}</b><span>Este mes ↗</span></div><div class="cat-dash-stats"><div><small>${type === 'chart' ? 'Visibilidad' : 'Proyectos'}</small><b>${type === 'chart' ? '+24%' : '24'}</b></div><div><small>Actividad</small><b>128</b></div><div><small>En progreso</small><b>08</b></div></div>${bars}</div></div>`);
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


module.exports = { details, mockup, redesignDemo };
