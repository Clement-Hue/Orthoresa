import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Website.settings')
os.environ['ORTHORESA_SECRET_KEY'] = "k25+9=oi@5i^@_#y@_0(%1e1r_q&_ja8pgvw%01lex6^kab^%&"
os.environ['ORTHORESA_MODE'] = "production"
os.environ['MYSQL_USER'] = "clement"
os.environ['MYSQL_PASSWORD'] = "sisole"
os.environ['MYSQL_HOST'] = "localhost"
os.environ['MYSQL_ORTHORESA'] = "Ortho"
os.environ['ORTHORESA_BROKER_URL'] ="amqp://clement:sisole13@:5672/Orthoresa"
os.environ['ORTHORESA_EMAIL_HOST'] ="smtp.zoho.eu"
os.environ['ORTHORESA_EMAIL_PORT'] = 587
os.environ['ORTHORESA_EMAIL'] = "orthoresa-alerte@orthoresa.fr"
os.environ['ORTHORESA_EMAIL_PASSWORD'] = "sisole13"


application = get_wsgi_application()
