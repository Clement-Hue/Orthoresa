#!/bin/sh

printf "=== Initialisation du serveur Web ===\n"

printf "En attente de la base de données ${MYSQL_HOST}:${MYSQL_PORT}... "
while ! wget -q --spider ${MYSQL_HOST}:${MYSQL_PORT}; do
        sleep 1
done
printf "OK\n"

printf "Migration de la base de données... "
alembic upgrade head
printf "OK\n"

printf "Démarrage du serveur Unicorn... "
gunicorn app.api.main:fastapi  --workers 2 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000;
printf "OK\n"

