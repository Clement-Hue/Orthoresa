#!/bin/sh

printf "=== Initialisation du serveur Web ===\n"

printf "En attente de la base de données... "
while ! wget -q mysql:3306; do
        sleep 1
done
printf "OK\n"

printf "Migration de la base de données... "
python manage.py migrate;
printf "OK\n"

python manage.py runserver 0.0.0.0:8000 
