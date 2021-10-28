#!/bin/sh

printf "=== Initialisation du serveur Web ===\n"

printf "En attente de la base de données... "
while ! wget -q --spider mysql:3306; do
        sleep 1
done
printf "OK\n"

printf "Migration de la base de données... "
python manage.py migrate --fake;
printf "OK\n"

printf "Collecte des fichiers statiques... "
python manage.py collectstatic --no-input
printf "OK\n"

printf "Démarrage du serveur Unicorn... "
gunicorn Website.wsgi --bind 0.0.0.0:8000
printf "OK\n"

