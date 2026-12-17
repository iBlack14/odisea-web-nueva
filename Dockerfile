# ==============================================================================
# ODISEACLOUD — Dockerfile para Easypanel / Servidores VPS
# Genera las páginas estáticas y las sirve con Apache + PHP.
# ==============================================================================

FROM node:20-alpine AS site-builder
WORKDIR /src
COPY . .
RUN node build.js

FROM php:8.2-apache

# contact.php valida campos Unicode con mb_strlen.
RUN apt-get update \
    && apt-get install -y --no-install-recommends libonig-dev \
    && docker-php-ext-install mbstring \
    && rm -rf /var/lib/apt/lists/*

# Habilitar mod_rewrite, cabeceras, compresión y resolución de IP del proxy
RUN a2enmod rewrite headers expires deflate remoteip \
    && printf '\nServerName odiseacloud.com\n' >> /etc/apache2/apache2.conf \
    && printf 'RemoteIPHeader X-Forwarded-For\nRemoteIPInternalProxy 10.11.0.4\n' > /etc/apache2/conf-available/odisea-proxy.conf \
    && a2enconf odisea-proxy

# Configurar ServerTokens y cabeceras seguras
RUN echo "ServerTokens Prod" >> /etc/apache2/apache2.conf \
    && echo "ServerSignature Off" >> /etc/apache2/apache2.conf

# Permitir lectura de .htaccess en /var/www/html
RUN sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf

# Establecer directorio de trabajo
WORKDIR /var/www/html

# Copiar el proyecto con las páginas ya regeneradas. Esto evita desplegar un
# index.html obsoleto si los archivos generados no se actualizaron en Git.
COPY --from=site-builder /src/ /var/www/html/

# Excluir archivos innecesarios para producción y fijar permisos
RUN rm -rf /var/www/html/node_modules \
    && chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html

# Reclamaciones fuera del directorio público. Montar almacenamiento persistente
# en /var/lib/odisea antes de habilitar el registro en Easypanel.
RUN mkdir -p /var/lib/odisea/claims \
    && chown -R www-data:www-data /var/lib/odisea \
    && chmod 700 /var/lib/odisea/claims

# Puerto HTTP estándar
EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD php -r '$r=@file_get_contents("http://127.0.0.1/contact.php?action=token"); exit($r === false ? 1 : 0);'

CMD ["apache2-foreground"]
