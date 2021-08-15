#!/bin/bash

if ! [ -x "$(command -v docker-compose)" ]; then
  echo 'Error: docker-compose is not installed.' >&2
  exit 1
fi

domains=("orthoresa.fr" "www.orthoresa.fr")
rsa_key_size=2048
data_path="../volumes/certs"
email="" 
staging=0 # Set to 1 if you're testing your setup to avoid hitting request limits

if [ -d "$data_path" ]; then
  read -p "Des certificats sont déjà présent pour le domain $domains. Continuer et remplacer les certificats ? (y/N) " decision
  if [ "$decision" != "Y" ] && [ "$decision" != "y" ]; then
    exit
  fi
fi

if [ ! -e "$data_path/conf/ssl-dhparams.pem" ]; then
  echo "### Téléchargement des paramètres TLS recommandé ..."
  mkdir -p "$data_path/conf"
  curl -s https://raw.githubusercontent.com/certbot/certbot/master/certbot/certbot/ssl-dhparams.pem > "$data_path/conf/ssl-dhparams.pem"
  echo
fi

# Permet de lancer nginx
echo "### Création de faux certificate pour $domains ... "
path="/etc/letsencrypt/live/$domains"
mkdir -p "$data_path/conf/live/$domains"
docker-compose run --rm --entrypoint "\
  openssl req -x509 -nodes -newkey rsa:$rsa_key_size -days 1\
    -keyout '$path/privkey.pem' \
    -out '$path/fullchain.pem' \
    -subj '/CN=localhost'" certbot
echo

read -p "Générer de vrai certificat (production)  ? (y/N) " decision
if [ "$decision" != "Y" ] && [ "$decision" != "y" ]; then
	cp "$data_path/conf/live/$domains/fullchain.pem" "$data_path/conf/live/$domains/chain.pem"
	exit
fi


echo "### Démarrage de apache ..."
docker-compose up --force-recreate  -d apache
echo

echo "### Suppresison des faux certificats pour  $domains ..."
docker-compose run --rm --entrypoint "\
  rm -Rf /etc/letsencrypt/live/$domains && \
  rm -Rf /etc/letsencrypt/archive/$domains && \
  rm -Rf /etc/letsencrypt/renewal/$domains.conf" certbot
echo



echo "###  Let's Encrypt crée les certificats pour $domains ..."
#Join $domains to -d args
domain_args=""
for domain in "${domains[@]}"; do
  domain_args="$domain_args -d $domain"
done

# Select appropriate email arg
case "$email" in
  "") email_arg="--register-unsafely-without-email" ;;
  *) email_arg="--email $email" ;;
esac

# Enable staging mode if needed
if [ $staging != "0" ]; then staging_arg="--staging"; fi

docker-compose run --rm --entrypoint "\
  certbot certonly --webroot -w /var/www/certbot \
    $staging_arg \
    $email_arg \
    $domain_args \
    --rsa-key-size $rsa_key_size \
    --agree-tos \
    --force-renewal" certbot
echo

echo "### Arret de apache."
docker-compose stop

