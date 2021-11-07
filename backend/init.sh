#!/bin/sh

printf "=== Initialisation du serveur Web ===\n"

printf "En attente de la base de données ${MYSQL_HOST}:${MYSQL_PORT}... "
while ! wget -q --spider ${MYSQL_HOST}:${MYSQL_PORT}; do
        sleep 1
done
printf "OK\n"

printf "Migration de la base de données... "
python manage.py migrate;
printf "OK\n"

printf "Collecte des fichiers statiques... "
python manage.py collectstatic --no-input
printf "OK\n"

printf "Démarrage du serveur Unicorn... "
gunicorn orthoresa.wsgi --bind 0.0.0.0:8000
printf "OK\n"

