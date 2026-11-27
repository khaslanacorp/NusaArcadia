FROM php:8.2-fpm-alpine AS app
WORKDIR /var/www/html

# Install system dependencies
RUN apk add --no-cache \
    libpng-dev \
    tzdata \
    zip \
    git \
    bash \
    supervisor \
    nginx

# Install PHP extensions
RUN docker-php-ext-install pdo pdo_sqlite

# Copy application code
COPY . /var/www/html

# Copy configuration files
COPY .docker/php.ini /usr/local/etc/php/php.ini
COPY .docker/supervisor.conf /etc/supervisor/conf.d/supervisor.conf
COPY .docker/www.conf /usr/local/etc/php-fpm.d/www.conf
COPY .docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 80
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
