/**
 * ODISEACLOUD - Contenido en inglés de las páginas de servicio (/en/services/<slug>/)
 * y traducción de las ofertas publicadas en service-pricing.js.
 * Mantener alineado con el contenido en español: no prometer nada que la versión
 * en español no ofrezca.
 */

const SERVICE_PAGES_EN = {
  'desarrollo-web': {
    title: 'Web Design & Development Agency in Peru | OdiseaCloud',
    description: 'Custom business websites and landing pages built in Lima, Peru. Landing pages from S/ 656 and corporate sites from S/ 713, delivered remotely.',
    h1: 'Website design and development',
    intro: 'We design and build fast, mobile-first websites that present your services clearly and turn visitors into inquiries. Every site is connected to WhatsApp and your contact form, and set up with technical SEO from day one.',
    included: ['Custom design based on your brand', 'Responsive layout for phones, tablets and desktop', 'Contact form and direct WhatsApp button', 'Technical SEO: metadata, sitemap and structured data', 'Fast loading with optimized images', 'Walkthrough so you can manage your content'],
    audience: [['Companies', 'A credible corporate website that explains what you do and generates quotes.'], ['Startups', 'A landing page to launch a product or campaign quickly.'], ['Professionals', 'A personal brand site that showcases your experience and services.']],
    faqs: [['Can you work with clients outside Peru?', 'Yes. We work remotely in English and Spanish, and confirm currency and payment method in your proposal.'], ['Will I be able to edit the website myself?', 'Yes. At handover you receive admin access and a walkthrough to update texts and images.']]
  },
  'tiendas-virtuales': {
    title: 'E-commerce Store Development in Peru | OdiseaCloud',
    description: 'Online stores with product catalog, cart and payments: WhatsApp ordering from S/ 1,278 or card payments from S/ 1,424. Built in Lima, Peru.',
    h1: 'Online stores and e-commerce',
    intro: 'Sell online with a store that looks like your brand and is easy to run. Start with WhatsApp ordering or accept online payments through a payment gateway, with catalog, cart and order management in one place.',
    included: ['Product catalog with categories and filters', 'Shopping cart and checkout', 'WhatsApp ordering or payment gateway setup', 'Order management dashboard', 'Mobile-first, fast-loading storefront', 'Training to add products and manage orders'],
    audience: [['Retail shops', 'Take your physical store online and sell 24/7.'], ['Brands', 'Sell directly to customers without marketplace fees.'], ['Growing businesses', 'Move from Instagram DMs to a real store with orders and payments.']],
    faqs: [['Which payment methods can I accept?', 'We configure one payment gateway per plan (for example Izipay). Local wallets such as Yape or Plin can be added depending on the provider and your account.'], ['Can I add more products later?', 'Yes. The plans include an initial catalog; you can keep adding products yourself or ask us to load them.']]
  },
  'rediseno-web': {
    title: 'Website Redesign Services | OdiseaCloud',
    description: 'Modernize your existing website from S/ 1,401: new design, better mobile experience and speed, with redirects that protect your search rankings.',
    h1: 'Website redesign',
    intro: 'If your website looks dated, loads slowly or does not convert, we rebuild it with a modern design and cleaner structure while keeping the search rankings and content you already have.',
    included: ['Review of your current content and structure', 'New visual design and user experience', 'Improved mobile version', 'Speed improvements', '301 redirects to protect SEO', 'Pre-launch testing'],
    audience: [['Outdated websites', 'Sites that no longer reflect the quality of your business.'], ['Slow websites', 'Sites that lose visitors because they take too long to load.'], ['Low-converting sites', 'Sites with traffic but few inquiries or sales.']],
    faqs: [['Will I lose my Google rankings?', 'We map your existing URLs and set up redirects before launch to protect the rankings you already have.'], ['Can you keep my current content?', 'Yes. We review and reorganize your existing content, and can improve it where needed.']]
  },
  'sistemas-web': {
    title: 'Custom Web Application Development | OdiseaCloud',
    description: 'Custom web systems and admin dashboards built around your processes. MVPs from S/ 3,325 with roles, reports and integrations. Remote team in Peru.',
    h1: 'Custom web systems and software',
    intro: 'We build web applications around the way your company works: dashboards, approvals, inventories, reports and roles. We start with an MVP for your main process and grow it with you.',
    included: ['Process analysis and scope definition', 'User roles and permissions', 'Admin dashboard and reports', 'REST APIs and integrations', 'Deployment to your cloud or server', 'Documentation and handover'],
    audience: [['Operations teams', 'Replace spreadsheets with a system everyone can use.'], ['Service companies', 'Track requests, clients and approvals in one place.'], ['Startups', 'Validate a product idea with a focused MVP.']],
    faqs: [['What technologies do you use?', 'Mostly PHP/Laravel, JavaScript and MySQL or PostgreSQL, chosen according to your project and team.'], ['Who owns the code?', 'You do. Once the project is paid, we hand over the source code and access.']]
  },
  'aulas-virtuales': {
    title: 'E-learning Platform & Virtual Classrooms | OdiseaCloud',
    description: 'Virtual classrooms for schools, academies and companies from S/ 1,850 the first year: courses, assessments, live classes and certificates.',
    h1: 'Virtual classrooms and e-learning platforms',
    intro: 'We set up learning platforms for schools, institutes, academies and companies that teach online: courses, assignments, assessments, live classes and certificates, ready for your students.',
    included: ['Platform setup and base configuration', 'Courses, assignments and assessments', 'Live classes via Zoom or Google Meet', 'Student and teacher roles', 'Digital certificates', 'Hosting sized for your number of students'],
    audience: [['Schools', 'Organize classes, homework and grades online.'], ['Academies', 'Sell and deliver courses to students anywhere.'], ['Companies', 'Train your team with internal courses.']],
    faqs: [['Is it based on Moodle?', 'We work with Moodle or a custom LMS depending on your needs, and size the hosting for your number of students.'], ['What happens after the first year?', 'Capacity, storage, support and renewal are detailed in your proposal before you start.']]
  },
  'integraciones-automatizaciones': {
    title: 'Process Automation & CRM Integration | OdiseaCloud',
    description: 'Connect forms, sales, email, CRM and your online store so repetitive tasks run automatically. Process automation from S/ 1,425.',
    h1: 'Process automation and CRM integration',
    intro: 'Stop copying data between tools. We connect your website, forms, CRM, online store, email and WhatsApp so leads, orders and notifications flow automatically.',
    included: ['Mapping of your current workflow', 'Integrations via REST APIs and webhooks', 'CRM and ERP connections (e.g. Odoo)', 'WhatsApp Business workflows', 'Error alerts and logging', 'Documentation of each flow'],
    audience: [['Sales teams', 'Send every lead straight to your CRM.'], ['Online stores', 'Sync orders, stock and notifications.'], ['Back offices', 'Automate repetitive admin tasks.']],
    faqs: [['Are third-party licenses included?', 'No. External licenses and API usage are quoted separately so you only pay for what you use.'], ['Can you connect my existing tools?', 'Usually yes, if they offer an API or webhooks. We confirm compatibility before quoting.']]
  },
  'hosting-web': {
    title: 'Web Hosting in Peru from S/ 120/year | OdiseaCloud',
    description: 'Fast web hosting with NVMe storage, cPanel, free SSL and business email. Plans from S/ 120 per year with a .com domain included the first year.',
    h1: 'High-performance web hosting',
    intro: 'Reliable hosting for your website and business email, with NVMe storage, cPanel, free SSL certificates and human support. We can migrate your current site for you.',
    included: ['NVMe SSD storage', 'cPanel control panel', 'Free SSL certificates', 'Business email accounts', '.com domain included the first year', 'Migration assistance'],
    audience: [['Small businesses', 'Publish your website and use email on your own domain.'], ['Agencies', 'Manage several client sites from one panel.'], ['Institutions', 'Host your website and e-learning platform.']],
    faqs: [['Is a domain included?', 'A .com registration is included the first year. A .pe domain has an additional cost.'], ['Can you move my website from another host?', 'Yes. We plan the migration with you to avoid downtime.']]
  },
  'correo-corporativo': {
    title: 'Business Email on Your Own Domain | OdiseaCloud',
    description: 'Professional email (you@yourcompany.com) from S/ 47 per year, with SPF, DKIM and DMARC configured for reliable delivery to the inbox.',
    h1: 'Business email on your own domain',
    intro: 'Give your team professional email addresses on your own domain. We configure SPF, DKIM and DMARC so your messages reach the inbox, and set up webmail and mobile access.',
    included: ['Mailboxes on your own domain', 'SPF, DKIM and DMARC configuration', 'Webmail access', 'Setup on phones and desktop apps', 'Spam protection', 'Migration from your current provider (quoted)'],
    audience: [['Freelancers', 'One professional mailbox instead of a free address.'], ['Teams', 'Separate mailboxes for sales, admin and support.'], ['Companies', 'Larger setups with migration and licenses.']],
    faqs: [['Do I need a domain first?', 'Yes. Domain registration and migration are quoted separately, and we can handle both for you.'], ['Will my emails land in spam?', 'We configure SPF, DKIM and DMARC, which are key for inbox delivery.']]
  },
  'dominios': {
    title: 'Domain Registration (.pe, .com and more) | OdiseaCloud',
    description: 'Register or renew .pe and .edu.pe domains for S/ 110 per year. We also register .com, .com.pe and other extensions and manage your DNS.',
    h1: 'Domain registration and management',
    intro: 'Secure the right name for your business. We register, renew and transfer domains, and configure DNS correctly for your website and email.',
    included: ['Domain search and registration', 'Renewals and expiry reminders', 'DNS management', 'Transfers from other registrars', 'Domain registered to your company', 'Setup for website and email'],
    audience: [['New businesses', 'Register your brand name before someone else does.'], ['Educational institutions', '.edu.pe domains for schools and institutes.'], ['Existing websites', 'Transfer and centralize your domains.']],
    faqs: [['Who can register a .edu.pe domain?', '.edu.pe is reserved for educational institutions.'], ['Will the domain be in my name?', 'Yes. We register domains in your company’s name.']]
  },
  'servidores-vps': {
    title: 'VPS Server in Peru from S/ 47/month | OdiseaCloud',
    description: 'Linux VPS servers from S/ 47 per month, set up and hardened for your apps with Docker, Nginx and SSL. Management and backups quoted to your needs.',
    h1: 'VPS and cloud servers',
    intro: 'Dedicated resources for demanding websites and applications. We size CPU, memory and storage for your project, then set up and secure a Linux server ready for production.',
    included: ['Server sizing for your workload', 'Ubuntu / Linux installation', 'Nginx, Docker and databases', 'SSL certificates', 'Security hardening and SSH access', 'Optional management and backups'],
    audience: [['Web applications', 'Apps that outgrew shared hosting.'], ['E-learning platforms', 'Moodle and LMS with many concurrent users.'], ['Development teams', 'A clean server for staging or production.']],
    faqs: [['Is server management included?', 'Administration, backups and extra resources are specified when we quote, based on your usage.'], ['Can I get root access?', 'Yes. You keep full access to your server.']]
  },
  'mantenimiento-web': {
    title: 'Website Maintenance Plans from S/ 189/month | OdiseaCloud',
    description: 'Monthly website maintenance: updates, backups, periodic reviews and priority support from S/ 189 per month. Keep your site secure and online.',
    h1: 'Ongoing website maintenance',
    intro: 'Keep your website secure, updated and working. We take care of platform and plugin updates, periodic reviews and incidents so you can focus on your business.',
    included: ['Platform and plugin updates', 'Periodic backups', 'Uptime and error reviews', 'Small content changes', 'Priority technical support', 'Monthly summary'],
    audience: [['WordPress sites', 'Keep core, themes and plugins up to date.'], ['Online stores', 'Avoid downtime during sales.'], ['Busy teams', 'Delegate the technical side of your website.']],
    faqs: [['Are new features included?', 'New features, emergencies and major changes are quoted separately.'], ['Can you maintain a site you did not build?', 'Yes. We review it first to confirm its condition and scope.']]
  },
  'seguridad-web': {
    title: 'Website Security & Malware Removal | OdiseaCloud',
    description: 'Hacked website? We diagnose, remove malware and harden websites and online stores. Pricing depends on the incident and its scope.',
    h1: 'Web security and malware removal',
    intro: 'If your website was hacked, shows strange redirects or was flagged by Google, we diagnose the incident, clean it and harden it to reduce the risk of it happening again.',
    included: ['Security diagnosis', 'Malware and backdoor removal', 'Access and password hardening', 'Firewall and security headers', 'Software updates', 'Recommendations to prevent new incidents'],
    audience: [['Hacked websites', 'Sites with malware, spam or suspicious redirects.'], ['Online stores', 'Protect customer data and payments.'], ['Preventive reviews', 'Harden your site before an incident.']],
    faqs: [['How much does malware removal cost?', 'The price depends on the incident and the size of the site. We diagnose first and quote before cleaning.'], ['Do you perform security audits?', 'Yes, authorized vulnerability reviews for sites you own or manage.']]
  },
  'migracion-web': {
    title: 'Website & Email Migration to a New Host | OdiseaCloud',
    description: 'We move websites, databases and email between hosting providers with a planned DNS cut-over to avoid data loss and extended downtime.',
    h1: 'Website migration',
    intro: 'Changing hosting providers should not mean losing data or going offline. We plan and run the migration of your website, databases and email, and verify everything after the switch.',
    included: ['Inventory of files, databases and mailboxes', 'Migration plan and schedule', 'File and database transfer', 'Email migration', 'Planned DNS cut-over', 'Post-migration checks'],
    audience: [['Unhappy with your host', 'Move to faster, better-supported hosting.'], ['Growing sites', 'Upgrade from shared hosting to a VPS.'], ['Email changes', 'Move mailboxes without losing messages.']],
    faqs: [['Will my site go offline?', 'We schedule the DNS change to minimize downtime and verify everything afterwards.'], ['Is migration free with your hosting?', 'Ask us: migration benefits may apply when you contract our hosting.']]
  },
  'optimizacion-velocidad': {
    title: 'Website Speed & Core Web Vitals | OdiseaCloud',
    description: 'Faster load times and better Core Web Vitals: image compression, caching, CDN and code optimization. Pricing based on your site and technology.',
    h1: 'Speed and Core Web Vitals optimization',
    intro: 'Slow websites lose visitors and sales. We measure your site, find what slows it down and optimize images, code, caching and server settings, especially on mobile.',
    included: ['Lighthouse and Core Web Vitals audit', 'Image compression and WebP', 'Caching and CDN setup', 'CSS and JavaScript optimization', 'Server-side improvements', 'Before/after report'],
    audience: [['Online stores', 'Faster product pages that convert better.'], ['Content sites', 'Better mobile experience for readers.'], ['Ads landing pages', 'Lower bounce rates on paid traffic.']],
    faqs: [['How much faster will my site be?', 'It depends on the technology and current state. We measure before and after so you can see the difference.'], ['Do you work with WordPress?', 'Yes, as well as custom sites and online stores.']]
  },
  'seo-tecnico': {
    title: 'Technical SEO Audit & Services | OdiseaCloud',
    description: 'Technical SEO audit from S/ 1,425: crawling, indexing, canonicals, sitemaps and structured data. Monthly technical SEO plans from S/ 760.',
    h1: 'Technical SEO',
    intro: 'Help search engines crawl and understand your website. We audit and fix the technical foundations: indexing, canonicals, sitemaps, structured data, speed and metadata.',
    included: ['Crawl and indexing review', 'Canonical and redirect fixes', 'XML sitemap and robots.txt', 'Schema.org structured data', 'Metadata and Open Graph', 'Google Search Console setup'],
    audience: [['New websites', 'Launch with solid technical SEO.'], ['Sites losing traffic', 'Find and fix technical issues.'], ['Online stores', 'Make product pages easy to index.']],
    faqs: [['Is implementation included in the audit?', 'The audit delivers prioritized findings and recommendations; implementation is quoted separately.'], ['Do you write content or build links?', 'Our focus is technical SEO. Content and links are defined in the proposal when needed.']]
  },
  'desarrollo-aplicaciones-moviles': {
    title: 'Mobile App Development (Android & iOS) | OdiseaCloud',
    description: 'Custom Android and iOS apps designed and built in Peru. We design your first version and connect it to the systems your business already uses.',
    h1: 'Mobile app development',
    intro: 'We design and build mobile apps for Android and iOS, from the first version to store release, connected to your website, inventory or management system.',
    included: ['Product discovery and scope', 'UI/UX design for mobile', 'Android and iOS development', 'API integration with your systems', 'Testing on real devices', 'Store publication support'],
    audience: [['Retail and sales', 'Apps for sellers, inventory and orders.'], ['Education', 'Apps for classes, homework and progress.'], ['Services', 'Apps for bookings and customer accounts.']],
    faqs: [['How much does an app cost?', 'Every app is quoted to its scope: users, platforms and integrations. The proposal details timeline and any publication costs.'], ['Do you have examples?', 'Yes: Kora Seller (inventory and orders) and OdiseaEdu (classes and academic tracking).']]
  }
};

// Ofertas publicadas traducidas, por "slug|nombre" (ver service-pricing.js).
const OFFERS_EN = {
  'desarrollo-aplicaciones-moviles|Aplicación móvil a medida': ['Custom mobile app', 'Design and development based on your users, platforms and integrations.', 'The proposal details scope, timeline, integrations and any publication or third-party costs.'],
  'desarrollo-web|Landing page': ['Landing page', 'A landing page with up to 6 sections, mobile-ready, with a contact button.', 'Domain and hosting are defined per project.'],
  'desarrollo-web|Web corporativa': ['Corporate website', 'Up to 5 pages, responsive design, contact form and direct WhatsApp access.', 'Domain, hosting, email and content loading are confirmed in the proposal.'],
  'tiendas-virtuales|Tienda virtual por WhatsApp': ['WhatsApp store', 'Initial catalog of up to 20 products, with orders sent to WhatsApp.', 'Does not include online payments or third-party fees.'],
  'tiendas-virtuales|Tienda virtual con pagos': ['Store with online payments', 'Initial catalog of up to 30 products and setup of one payment gateway.', 'Gateway fees and additional product loading are not included.'],
  'rediseno-web|Rediseño web': ['Website redesign', 'Visual refresh and improved experience for an existing website.', 'Final price depends on pages, migration and integrations.'],
  'sistemas-web|Sistema web a medida': ['Custom web system', 'MVP with one core process, defined scope and basic roles.', 'Integrations, infrastructure and licenses are quoted per requirements.'],
  'aulas-virtuales|Aula virtual': ['Virtual classroom', 'Initial setup of the learning platform and base configuration.', 'Capacity, storage, support and renewal are detailed in the proposal.'],
  'integraciones-automatizaciones|Automatización de un proceso': ['Single process automation', 'Automation of one simple workflow between compatible tools.', 'External licenses, API usage and maintenance are quoted separately.'],
  'integraciones-automatizaciones|Integraciones y CRM': ['Integrations and CRM', 'Connections between your website, CRM, payments or other tools.', ''],
  'hosting-web|Esencial': ['Essential', 'Publish your business website and reply from your own domain.', '5 GB NVMe, 1 site and 5 mailboxes. cPanel, SSL and .com registration included the first year. .pe domain at extra cost.'],
  'hosting-web|Negocio': ['Business', 'For companies with several sites and mailboxes for different teams.', '10 GB NVMe, up to 3 sites and 15 mailboxes. cPanel, SSL and .com registration included the first year. .pe domain at extra cost.'],
  'hosting-web|Profesional': ['Professional', 'Manage multiple sites and more email accounts from one panel.', '15 GB NVMe, up to 5 sites and 30 mailboxes. cPanel, SSL and .com registration included the first year. .pe domain at extra cost.'],
  'correo-corporativo|Individual': ['Individual', 'One mailbox to work with your own domain.', '1 mailbox on your domain. Domain registration and migration are separate.'],
  'correo-corporativo|Equipo': ['Team', 'Separate mailboxes for sales, admin and support.', '3 mailboxes on your domain. Domain registration and migration are separate.'],
  'correo-corporativo|Empresarial': ['Enterprise', 'For companies that need more.', 'Configuration, licenses and migration according to the agreed scope.'],
  'dominios|Dominio .pe / .edu.pe': ['.pe / .edu.pe domain', 'Registration or renewal of .pe and .edu.pe domains for one year.', '.edu.pe is reserved for educational institutions. .com, .com.pe and other extensions are quoted separately.'],
  'servidores-vps|Servidor VPS': ['VPS server', 'Entry-level virtual server with defined resources for your project.', 'Management, backups and extra resources are specified when quoting.'],
  'mantenimiento-web|Mantenimiento web': ['Website maintenance', 'Updates and periodic review of one website.', 'New features, emergencies and major changes are not included.'],
  'seo-tecnico|Auditoría SEO técnica': ['Technical SEO audit', 'Prioritized technical review with findings and recommendations.', 'Implementation of improvements is quoted separately.'],
  'seo-tecnico|SEO técnico mensual': ['Monthly technical SEO', 'Monthly plan with focused technical work and agreed priorities.', 'Content, links and scope are defined in the proposal.'],
  'seguridad-web|Seguridad y desinfección web': ['Security and malware cleanup', 'Diagnosis, cleanup and hardening according to the incident.', ''],
  'migracion-web|Migración web o correo': ['Website or email migration', 'Planned transfer of sites, email or data between providers.', ''],
  'optimizacion-velocidad|Optimización de velocidad': ['Speed optimization', 'Performance improvements based on your site’s technology and current state.', '']
};

const UNIT_EN = { 'pago único': 'one-time', 'desde': 'starting price', 'desde · primer año': 'first year', 'por año': 'per year', 'por mes · desde': 'per month', 'pago único · desde': 'one-time' };

module.exports = { SERVICE_PAGES_EN, OFFERS_EN, UNIT_EN };
