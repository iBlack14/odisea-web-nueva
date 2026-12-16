const { offers, money } = require('./service-pricing');

const hostingFeatures = [
  ['Control desde cPanel', 'Administra sitios, archivos, bases de datos y buzones en un solo panel.', 'cPanel', 'Archivos · Dominios · Correo'],
  ['Almacenamiento NVMe', 'Elige entre 5, 10 y 15 GB de espacio para tu web y tus buzones.', 'NVMe', '5 GB · 10 GB · 15 GB'],
  ['Conexiones con SSL', 'Activa una conexión HTTPS con un certificado incluido en tu plan.', 'https://tuempresa.com', 'Certificado SSL'],
  ['Subdominios y FTP', 'Organiza secciones de tu negocio y gestiona archivos de tu sitio.', 'tienda.tuempresa.com', 'Subdominios · FTP'],
  ['PHP y bases de datos', 'Aloja sitios compatibles con PHP y MySQL, como una instalación de WordPress.', 'PHP + MySQL', 'Consulta requisitos de tu sitio'],
  ['Correo con tu dominio', 'Crea buzones para ventas, soporte o cualquier área de tu negocio.', 'ventas@tuempresa.com', 'Webmail · IMAP · SMTP']
];

const mailFeatures = [
  ['Buzones con tu dominio', 'Crea cuentas para personas o áreas con el dominio de tu empresa.', 'ventas@tuempresa.com', 'Contacto · Ventas · Facturación'],
  ['Webmail y aplicaciones', 'Accede desde el navegador o conecta un cliente compatible en tu equipo y celular.', 'Webmail', 'Outlook · IMAP · SMTP'],
  ['Autenticación de correo', 'Configuramos los registros disponibles según tu plataforma y el acceso al DNS.', 'SPF · DKIM · DMARC', 'Autenticación del dominio'],
  ['Migración de buzones', 'Revisamos el espacio y las carpetas para cotizar el traslado de tu historial.', 'Proveedor actual → Nuevo buzón', 'Mensajes · Carpetas · Pruebas'],
  ['Correo Teams', 'Consulta la configuración de Microsoft 365 o Google Workspace y sus licencias.', 'Microsoft 365', 'Google Workspace']
];

function renderHostname(prefix = '', suffix = '.com') {
  return `${prefix}<span data-cloud-name>tuempresa</span>${suffix}`;
}

function renderHostingPreview() {
  return `<div class="cloud-window-body cloud-site-demo">
    <small>Inicio <span>Servicios</span></small>
    <strong>${renderHostname('', '')}</strong>
    <span class="cloud-site-lines" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="cloud-site-button">Contáctanos</span>
  </div>
  <div class="cloud-preview-tag cloud-tag-end"><strong>Almacenamiento NVMe</strong><span>2,7 de 10 GB</span></div>
  <div class="cloud-preview-tag cloud-tag-start"><strong>Correo corporativo</strong><span>${renderHostname('ventas@')}</span></div>`;
}

function renderMailPreview() {
  const rows = [
    ['VE', 'ventas', 'Cotización para un nuevo cliente'],
    ['CO', 'contacto', 'Consulta desde la página web'],
    ['FA', 'facturacion', 'Comprobante del último pedido']
  ];
  return `<div class="cloud-window-body cloud-inbox-demo"><strong>Bandeja de entrada</strong>
    ${rows.map(([initials, address, subject]) => `<div class="cloud-inbox-row"><span>${initials}</span><div><b>${renderHostname(`${address}@`)}</b><small>${subject}</small></div></div>`).join('')}
  </div><div class="cloud-preview-tag cloud-tag-start"><strong>Autenticación del dominio</strong><span>SPF · DKIM · DMARC</span></div>`;
}

function renderCloudHero(service, icon) {
  const isMail = service.slug === 'correo-corporativo';
  const firstPrice = offers.find(offer => offer.slug === service.slug && offer.price).price;
  const title = isMail ? 'Correo corporativo <span>con dominio propio</span>' : 'Hosting web para empresas en <span>Perú</span>';
  const description = isMail
    ? 'Envía cotizaciones, atiende clientes y organiza los buzones de tu equipo con el dominio de tu empresa.'
    : 'Publica tu web desde 5 GB NVMe con cPanel, SSL y correo corporativo. Tu dominio .com está incluido el primer año.';
  return `<section class="cloud-hero${isMail ? ' cloud-hero-mail' : ''}" data-cloud-preview aria-labelledby="cloud-hero-title">
    <div class="container cloud-hero-grid">
      <div class="cloud-hero-copy">
        <h1 id="cloud-hero-title">${title}</h1>
        <p>${description}</p>
        <div class="cloud-domain-field">
          <label for="cloud-brand">Tu marca</label>
          <input id="cloud-brand" type="text" placeholder="tuempresa" maxlength="40" autocomplete="off" spellcheck="false" aria-describedby="cloud-domain-hint">
          <span>.com</span>
        </div>
        <small class="cloud-domain-hint" id="cloud-domain-hint">Escribe tu marca para ver un ejemplo de ${isMail ? 'tus direcciones de correo' : 'tu web y tu correo'}.</small>
        <div class="cloud-hero-actions">
          <a class="btn cloud-hero-primary" href="#precios-servicio">Ver planes desde S/ ${money(firstPrice)} al año</a>
          <a class="btn cloud-hero-contact" href="#" data-whatsapp="${service.whatsappMessage}" data-cta="Consultar por ${service.shortName}">${icon('whatsapp')} Consultar por WhatsApp</a>
        </div>
      </div>
      <figure class="cloud-preview">
        <div class="cloud-window">
          <div class="cloud-window-bar"><span class="cloud-window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="cloud-window-address">${renderHostname(isMail ? 'correo.' : 'https://')}</span></div>
          ${isMail ? renderMailPreview() : renderHostingPreview()}
        </div>
        <figcaption>Vista ilustrativa</figcaption>
      </figure>
    </div>
  </section>`;
}

function renderCloudFeatures(service) {
  const isMail = service.slug === 'correo-corporativo';
  return `<section class="section cloud-features" aria-labelledby="cloud-features-title">
    <div class="container">
      <div class="cloud-features-heading"><h2 id="cloud-features-title">${isMail ? 'Qué puedes hacer con tu correo' : 'Qué incluye tu hosting'}</h2><p>${isMail ? 'Desde un buzón con dominio propio hasta la puesta en marcha del correo de todo tu equipo.' : 'Publica tu sitio y administra los archivos, el dominio y el correo desde cPanel.'}</p></div>
      <ul class="cloud-features-list">${(isMail ? mailFeatures : hostingFeatures).map(([title, description, firstLine, secondLine]) => `
        <li><h3>${title}</h3><p>${description}</p><div class="cloud-feature-example"><strong>${firstLine}</strong><span>${secondLine}</span></div></li>`).join('')}
      </ul>
    </div>
  </section>`;
}

module.exports = { renderCloudHero, renderCloudFeatures };
