#!/usr/bin/env bash
set -e
# Run migrations and seed database
php artisan migrate --force
php artisan db:seed --force
# Start Supervisor to manage php-fpm and reverb processes
exec supervisord -c /etc/supervisor/conf.d/supervisor.conf
