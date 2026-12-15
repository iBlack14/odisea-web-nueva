# Auditoría SEO de OdiseaCloud

**Fecha de revisión** · 15 de diciembre de 2026  
**Sitio** · [odiseacloud.com](https://odiseacloud.com/)  
**Alcance** · 25 URL del sitemap público, código del proyecto y un [archivo de Rendimiento de Search Console](./https___odiseacloud.com_-Performance-on-Search-2026-12-15.xlsx).

## Resumen ejecutivo

**La primera oportunidad es mejorar la página de tiendas virtuales y apoyarla con una guía de precios para Perú.** La consulta «tienda virtual» consiguió 100 impresiones y 2 clics, con una posición media de 8,64. La página de tiendas fue la que más impresiones obtuvo en el informe, con 170. Aulas virtuales queda como segunda oportunidad. Consiguió 3 clics con 99 impresiones, aunque conviene averiguar si esas personas querían implementar una plataforma o entrar a una ya existente.

Las comprobaciones técnicas básicas pasaron en las 25 URL revisadas. Las impresiones aumentaron durante el período observado, pero el total de 8 clics todavía da poco margen para evaluar cambios de CTR o atribuir cotizaciones.

## 1. Qué muestra Search Console

La exportación está configurada en **Últimos 3 meses** y búsqueda web basada en texto, sin filtro de país. La pestaña Gráfico contiene **50 días**, del **25 de octubre al 13 de diciembre de 2026**. Los totales generales se calcularon con esa pestaña.

| Segmento | Impresiones | Clics | CTR | Posición media |
|---|---:|---:|---:|---:|
| Todos los países | 784 | 8 | 1,02 % | 30,8 |
| Perú | 593 | 7 | 1,18 % | 30,17 |

Perú concentró el 76 % de las impresiones. En los primeros 25 días hubo 221 impresiones y 3 clics. En los 25 días siguientes hubo 563 impresiones y 5 clics. El aumento de impresiones indica más exposición en ese período. La muestra de clics sigue siendo pequeña para evaluar cambios en rendimiento comercial.

### Páginas con señales relevantes

| Página | Impresiones | Clics | Posición media | Lectura |
|---|---:|---:|---:|---|
| Tiendas virtuales | 170 | 2 | 10,51 | Prioridad para aclarar la oferta y enlazar una guía de precios |
| Aulas virtuales | 99 | 3 | 13,48 | Página de servicio con más clics. Revisar qué buscan quienes llegan |
| Portada | 65 | 3 | 8,12 | Uno de los tres destinos que recibieron clics |
| Desarrollo web | 117 | 0 | 50,30 | Trabajar la relevancia para consultas concretas de diseño web |
| Servidores VPS | 124 | 0 | 44,84 | Revisar las consultas por URL antes de retocar la oferta o el título |
| Correo corporativo | 103 | 0 | 56,91 | Revisar el contenido frente a búsquedas de correo con dominio propio |

### Consultas que orientan las prioridades

| Consulta visible | Impresiones | Clics | Posición media |
|---|---:|---:|---:|
| tienda virtual | 100 | 2 | 8,64 |
| tiendas virtuales | 7 | 0 | 10,14 |
| tienda virtual precio | 3 | 0 | 6,67 |
| aula virtual | 12 | 0 | 17,25 |
| hosting para aula virtual peru | 10 | 0 | 24,70 |
| desarrollo web perú | 13 | 0 | 47,15 |
| agencia de diseño web en lima | 4 | 0 | 33,50 |

Las tablas de páginas y consultas se exportaron por separado. Las cifras de ambas tablas muestran qué temas y páginas ganan visibilidad en el sitio. Para saber qué consulta activó una URL concreta, hay que filtrar esa página en Search Console. Solo 2 de los 8 clics aparecen en las filas de consultas exportadas. La posición es un promedio de las impresiones registradas. [Cómo interpreta Google los datos de Rendimiento](https://support.google.com/webmasters/answer/17011364?hl=es)

## 2. Estado técnico

| Revisión | Resultado |
|---|---|
| Prueba local | `npm run audit:seo` revisó 25 páginas y devolvió 0 errores. Comprueba, entre otros puntos, títulos y descripciones únicos, un H1 por página, etiquetas canónicas y archivos referenciados |
| Sitio publicado | Las 25 URL del sitemap devolvieron HTTP 200, declararon la canónica esperada y pasaron la comprobación de enlaces internos y anclas del HTML |
| Redirecciones y error 404 | Se verificó el 301 de HTTP y `www` hacia el dominio principal, el 301 de variantes de la página de desarrollo web y el 404 de una ruta inexistente |
| Compresión y rendimiento | El HTML de portada pasó de unos 120 KB a 20 KB con gzip. Queda pendiente medir la experiencia móvil con LCP, INP y CLS |
| Imágenes | El chequeo local confirmó atributos de dimensiones y texto alternativo. Las páginas usan WebP y también hay PNG y JPEG |
| Datos estructurados | Hay marcado de empresa, servicios, ofertas en PEN y preguntas frecuentes en los 15 servicios. Las preguntas frecuentes sirven para resolver dudas antes de cotizar. Google retiró su resultado enriquecido de FAQ en mayo de 2026 |
| Medición | El HTML publicado incluye las etiquetas de GA4 y de verificación de Search Console. El Excel confirma que hay datos de Rendimiento. La recepción de eventos y las cotizaciones en GA4 quedan por verificar |
| Rastreo para asistentes | `robots.txt` permite rastreadores como OAI-SearchBot y el sitio ofrece `llms.txt`. El informe de Search Console mide búsquedas web de Google. La aparición en asistentes requiere su propia comprobación |

[Mapa del sitio](https://odiseacloud.com/sitemap.xml) · [Core Web Vitals](https://support.google.com/webmasters/answer/9205520?hl=es) · [Actualizaciones de Google Search](https://developers.google.com/search/updates) · [Rastreo para ChatGPT Search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)

### Ajustes técnicos con alcance concreto

- **Sitemap.** El generador usa la misma fecha de compilación para todas las URL. Usar en `lastmod` la fecha del último cambio significativo de cada página, u omitirla cuando no haya una fecha fiable. Quitar del plan la tarea de reducir el peso de las páginas legales, porque Google ignora `priority` y `changefreq`. [Documentación de sitemaps de Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- **Auditoría automática.** Retirar la exigencia de `meta keywords` del chequeo cuando se revise el script. Google ignora esa etiqueta y detecta el idioma a partir del texto. La portada declara `lang="es"` y la variante regional figura en Open Graph y en los datos estructurados. [Etiquetas y atributos que admite Google](https://developers.google.com/search/docs/crawling-indexing/special-tags)
- **Rendimiento y carrusel.** Medir antes de cambiar la carga de las hojas de estilo o de los scripts. Las diapositivas secundarias ya están en el HTML y se ocultan inicialmente en la interfaz. Para las ofertas importantes, mantener información y enlaces en secciones visibles de la portada o de su página de servicio.

## 3. Precios y confianza comercial

Los precios siguientes son los publicados por OdiseaCloud al revisar el sitio.

| Oferta | Precio publicado | Alcance que conviene mostrar cerca del importe |
|---|---:|---|
| Landing page | S/ 656 | Una página de hasta 6 secciones. Dominio y hosting se definen según el proyecto |
| Web corporativa | S/ 713 | Hasta 5 páginas, formulario y acceso a WhatsApp. Dominio, hosting, correo y carga de contenido se confirman en la propuesta |
| Tienda virtual por WhatsApp | S/ 1.278 | Hasta 20 productos y pedidos por WhatsApp. El plan no incluye cobros en línea |
| Tienda virtual con pagos | S/ 1.424 | Hasta 30 productos y configuración de una pasarela. Las comisiones de la pasarela se cobran aparte |
| Sistema web a medida | Desde S/ 3.325 | MVP con un proceso principal y roles básicos. Integraciones, infraestructura y licencias se cotizan según requisitos |

[Planes de desarrollo web](https://odiseacloud.com/servicios/desarrollo-web/) · [Planes de tiendas virtuales](https://odiseacloud.com/servicios/tiendas-virtuales/) · [Sistemas web a medida](https://odiseacloud.com/servicios/sistemas-web/)

- **IGV y plazos.** La revisión del HTML publicado no encontró una mención explícita del IGV. Confirmar internamente cómo se presenta el impuesto y publicar plazos estimados en los planes que tengan un alcance definido. Indicar desde qué momento corre el plazo y qué debe entregar el cliente para comenzar.
- **Comparación con otras agencias.** KOM, Digital Space y Prodig publican precios o guías. Una comparación verificable debe citar oferta y fecha, y alinear número de páginas o productos, pasarela, impuestos, renovaciones y alcance. La diferencia entre catálogo por WhatsApp y tienda con pasarela cambia la comparación. [KOM](https://kom.pe/precios/) · [Digital Space](https://digitalspace.pe/cuanto-cuesta-una-pagina-web-en-peru/) · [Prodig](https://prodigperu.com/blog/cuanto-cuesta-una-pagina-web-en-peru)
- **Portafolio.** El sitio muestra tres proyectos. Ampliar primero el caso más cercano al servicio prioritario con el problema del cliente, lo entregado y un resultado verificable. Usar capturas, métricas y testimonios cuando estén disponibles y autorizados. [Portafolio actual](https://odiseacloud.com/portafolio/)
- **Presencia local.** El teléfono ya aparece en el marcado de la organización. Añadir horario y perfiles oficiales si están disponibles. Revisar el Perfil de Empresa en Google según la elegibilidad del negocio. Google pide que los clientes puedan acudir a una ubicación física o que la empresa los visite. [Directrices de Perfil de Empresa](https://support.google.com/business/answer/3038177?hl=es)

## 4. Plan de acción

1. **Mejorar la página de tiendas virtuales.** Mostrar juntas las ofertas de S/ 1.278 y S/ 1.424, el límite de productos, cómo se reciben los pedidos, cómo se cobran y qué costos quedan fuera. Una vez confirmados internamente, añadir IGV y plazo. Explicar cuándo Yape o Plin se confirman manualmente y cuándo el pago se integra al proceso de compra, según el proveedor y la cuenta del cliente. [Página de tiendas virtuales](https://odiseacloud.com/servicios/tiendas-virtuales/)
2. **Publicar la primera guía.** Usar el título «¿Cuánto cuesta una tienda virtual en Perú?». Comparar venta por WhatsApp y tienda con pasarela, explicar costos de inicio y recurrentes, y enlazar la página de servicio y el contacto de cotización. Las señales actuales justifican probar el tema. El volumen de búsqueda y el impacto en cotizaciones quedan por comprobar.
3. **Revisar las consultas de aulas virtuales.** En Search Console, filtrar la URL de aulas y abrir Consultas. Si aparecen búsquedas de implementación, Moodle o alojamiento educativo, reforzar las secciones que respondan a esa demanda. Las búsquedas de acceso a aulas existentes ayudan a explicar clics con poca intención de compra.
4. **Afinar desarrollo web y los servicios de infraestructura con datos por URL.** Solo 4 de 15 títulos de servicios mencionan Lima o Perú. La portada ya menciona Perú en el título y «diseño web» en el H1. Usar la ubicación en títulos y encabezados donde ayude a entender a quién atiende el servicio. Decidir después si una segunda guía sobre el costo de una web corporativa aporta una respuesta distinta a la página comercial. [Guía de títulos de Google](https://developers.google.com/search/docs/appearance/title-link)
5. **Medir el resultado de los cambios.** Anotar las fechas de publicación. Tras 28 días completos, comparar con los 28 días anteriores para Perú y el mismo tipo de búsqueda. Revisar impresiones, clics y consultas de la página de tiendas y de su guía. Cuando GA4 confirme la recepción de eventos, registrar por separado clics a WhatsApp y formularios enviados.

## 5. Verificaciones pendientes

- **Consultas por página en Perú.** Exportar las consultas filtrando por cada URL de tiendas virtuales y aulas virtuales. El Excel general no incluye ese cruce.
- **Indexación.** Usar Inspección de URL para confirmar la indexación y la canónica seleccionada por Google. La comprobación técnica valida lo que publica el sitio. El registro de 23 páginas con impresiones refleja el período exportado.
- **Rendimiento móvil.** Consultar el informe de Core Web Vitals si hay datos de campo suficientes. [Ayuda de Search Console](https://support.google.com/webmasters/answer/9205520?hl=es)
- **Cotizaciones.** Verificar en GA4 los eventos de contacto y el resultado de los formularios. Search Console mide presencia y clics desde Google.

## Archivos del proyecto

- [Exportación de Search Console](./https___odiseacloud.com_-Performance-on-Search-2026-12-15.xlsx)
- [Comprobaciones SEO locales](./scripts/audit-seo.cjs)
- [Generador de páginas y sitemap](./build.js)
- [Metadatos y datos estructurados](./seo-output.js)
- [Catálogo y precios](./service-pricing.js)
