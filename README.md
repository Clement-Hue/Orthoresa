# Orthoresa

## Installation

Pour lancer en production 
```bash
docker-compose up --build
```
liste des variables d'environement:
```bash
PROD= # True
SECRET_KEY= # A générer
EMAIL_BACKEND= # Middleware de mail Default: "django.core.mail.backends.console.EmailBackend"
REDIS_SERVER= # Adresse du serveur redis Default:  "redis://redis:6379"
MYSQL_DATABASE= # Nom de la base de donnée Default: "Ortho"
MYSQL_USER= # Utilisateur de la base de donnée
MYSQL_PASSWORD= # Mot de passe de l'utilisateur MYSQL_USER
MYSQL_HOST= # Hôte de la base de donnée Default: "mysql"
MYSQL_PORT= # Port de la base de donnée Default: 3306
MYSQL_ROOT_PASSWORD= # Mot de passe de root de la base de donnée Default :"root"
```

## Test

Le backend est entiérement testé
commande pour lancer les tests:
```bash
ptw
```
Une base de donnée de test est créé et n'est pas détruite.
