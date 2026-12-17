module.exports = function homeAgency({ services, portfolioClients }, icon) {
  const groups = [
    ['Web y comercio', 'globe', ['desarrollo-web','tiendas-virtuales','rediseno-web'],
      'Presenta tus servicios, recibe consultas o vende con un catálogo y pagos en línea.'],
    ['Apps y sistemas', 'layers', ['desarrollo-aplicaciones-moviles','sistemas-web','integraciones-automatizaciones','aulas-virtuales'],
      'Gestiona pedidos, automatiza tareas o imparte cursos desde una plataforma propia.'],
    ['Infraestructura cloud', 'server', ['hosting-web','dominios','correo-corporativo','servidores-vps'],
      'Registra tu dominio, aloja tu web y crea cuentas de correo para tu equipo.'],
    ['Soporte y SEO', 'shield-check', ['mantenimiento-web','seguridad-web','migracion-web','optimizacion-velocidad','seo-tecnico'],
      'Resuelve fallos de seguridad, acelera la carga y facilita que Google encuentre tus páginas.']
  ];
  const apps = [
    ['kora','Kora Vendedor','Control de inventario, ventas y pedidos.', '01-resumen-vendedor','02-resumen-tienda'],
    ['odiseaedu','OdiseaEdu','Clases, tareas y seguimiento académico.', '07-progreso-academico','04-panel-colegio']
  ];
  return `<section class="studio-intro">
      <div class="container">
        <div class="studio-pitch">
          <div>
            <h1>Diseño web, apps y software a medida</h1>
            <p>Desde Perú, creamos tiendas virtuales, sistemas y aulas digitales para empresas de Latinoamérica. También nos encargamos del hosting y el soporte.</p>
            <div class="studio-actions">
              <a class="studio-cta" href="contacto/">Cotizar mi proyecto ${icon('arrowRight')}</a>
              <a href="#portafolio-destacado">Ver proyectos</a>
            </div>
          </div>
          <a class="studio-scene" href="#aplicaciones" aria-label="Explorar nuestros proyectos web y móviles">
            <span class="studio-laptop"><img src="assets/images/portfolio-corporativa-ui.webp" alt="Diseño de sitio web corporativo" width="1536" height="1024" fetchpriority="high"></span>
            <img class="studio-phone" src="assets/images/aplicaciones/kora/kora-02-resumen-tienda.jpg" alt="Panel de ventas de Kora" width="360" height="800">
          </a>
        </div>
        <nav class="studio-nav" aria-label="Áreas de servicio">
          ${groups.map(([name,symbol,slugs]) => `<a href="#area-${slugs[0]}">${icon(symbol)}${name}</a>`).join('')}
        </nav>
      </div>
    </section>
    <section class="container studio-work" id="portafolio-destacado">
      <div class="studio-heading"><h2>Proyectos destacados</h2><a href="portafolio/">Ver portafolio ↗</a></div>
      <div class="studio-pair" id="aplicaciones">
        ${apps.map(([id,name,desc,...shots]) => `<a href="servicios/desarrollo-aplicaciones-moviles/#app-project-${id}">
          <div class="studio-shots">${shots.map(file => `<img src="assets/images/aplicaciones/${id}/${id}-${file}.jpg" width="360" height="800" alt="" loading="lazy">`).join('')}</div>
          <h3>${name} ↗</h3><p>${desc}</p>
        </a>`).join('')}
      </div>
      <div class="studio-clients">
        ${portfolioClients.map(p => `<a href="portafolio/#${p.id}"><img src="${p.image}" alt="${p.imageAlt}" width="${p.imageWidth || 1440}" height="${p.imageHeight}" loading="lazy"><h3>${p.name} ↗</h3><p>${p.service}</p></a>`).join('')}
      </div>
    </section>
    <section class="studio-services" id="servicios">
      <div class="container">
        <div class="studio-heading"><h2>Servicios</h2><a href="servicios/">Ver catálogo ↗</a></div>
        ${groups.map(([name,,slugs,description]) => `<div class="studio-row" id="area-${slugs[0]}"><header><h3>${name}</h3><p>${description}</p></header>
          <div>${slugs.map(slug => `<a href="servicios/${slug}/">${services.find(s => s.slug === slug).shortName}</a>`).join('')}</div>
        </div>`).join('')}
        <form class="studio-domain" action="servicios/dominios/">
          <label for="home-domain-name">Busca tu dominio</label>
          <input id="home-domain-name" name="q" placeholder="tuempresa.com" required maxlength="245" autocapitalize="none" spellcheck="false">
          <button class="studio-cta">Buscar dominio</button>
        </form>
      </div>
    </section>
    <section class="container studio-process" aria-labelledby="studio-process-title">
      <div class="studio-heading"><h2 id="studio-process-title">Cómo trabajamos contigo</h2><a href="nosotros/">Conoce al equipo ↗</a></div>
      <ol>
        <li><h3>Definimos el alcance</h3><p>Nos cuentas qué necesitas y quién lo va a usar. Te proponemos qué incluir, cuánto costará y cuándo lo entregaremos.</p></li>
        <li><h3>Revisamos los avances</h3><p>Te mostramos las pantallas y los recorridos principales para que puedas probarlos y pedir ajustes durante el desarrollo.</p></li>
        <li><h3>Preparamos el lanzamiento</h3><p>Probamos las funciones contigo, coordinamos la publicación y te enseñamos a administrar tu web o aplicación.</p></li>
      </ol>
    </section>
    <section class="studio-close" id="contacto-home"><div class="container studio-heading">
      <h2>¿Qué quieres crear?</h2>
      <a class="studio-cta" href="contacto/" data-whatsapp="Hola, OdiseaCloud. Quisiera cotizar un proyecto.">${icon('whatsapp')} Hablar por WhatsApp</a>
    </div></section>`;
};
