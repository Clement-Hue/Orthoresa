# Orthoresa

## Installation

Pour lancer en production 
```bash
docker-compose up --build
```
Pour lancer en dévelopement
```bash
docker-compose -f docker-compose.dev.yml up --build
```
La base de donnée est stocké dans un dossier volume à la racine

Pour lancer le serveur de dévelopement du frontend:
```bash
npm i 
npm start
```

Le serveur web est accessible à __clement@orthoresa.fr__



liste des variables d'environement:
```bash
MODE= # "prod" | "dev" | "test"
SECRET_KEY= # A générer

# Email
EMAIL_BACKEND= # Middleware de mail Default: "app.core.email.backend.SMTPBackend"
EMAIL_HOST= # Smtp serveur
EMAIL_PORT= # email port Default: 587
EMAIL_HOST_USER= # email account
DEFAULT_FROM_EMAIL= # email which send the emails
EMAIL_HOST_PASSWORD= # email password
EMAIL_USE_TLS= # Default: True

# redis
REDIS_PASSWORD= # Redis password if using one
REDIS_SERVER= # Adresse du serveur redis Default:  "redis://redis:6379"

# Database
MYSQL_DATABASE= # Name of the database Default: "Ortho"
MYSQL_USER= # User of the database
MYSQL_PASSWORD= # Password of MYSQL_USER
MYSQL_HOST= # Host of the database Default: "mysql"
MYSQL_PORT= # Port of the database Default: 3306
MYSQL_ROOT_PASSWORD= # Root password of the database Default :"root"
```
Ces variables d'environemnt sont à spécifier dans un fichier __.env__ à la racine du projet.

## Test

Commande pour lancer les tests:
```bash
ptw
```
Commande pour le coverage
```bash
pytest --cov=. --cov-report=html
```
Avec __--cov-repot=html__ pour obtenir un rapport sous format html

## Dumpdata

Commande pour récupérer les données de la base de donnée de production en sql

```bash
docker exec mysql mysqldump -u root --password="PASSWORD" Ortho > backup.sql
```

Puis copier le fichier backup en local
```bash
scp clement@orthoresa.fr:~/Ortho_website/backup.sql .
```

Enfin restaurer la base de donnée
```bash
cat backup.sql | docker exec -i mysql mysql -u root --password="PASSWORD" Orthoresa
```

### Management des migrations

Pour marquer une migration comme étant faite par exemple la migration de création des tables sans l'éxécuter
```bash
alembic stamp MIGRATION_VERSION
```

