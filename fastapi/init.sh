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
#uvicorn app.api.main:fastapi  --host 0.0.0.0 --port=8000;
gunicorn app.api.main:fastapi  --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000;
printf "OK\n"

