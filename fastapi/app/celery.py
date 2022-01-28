from celery import Celery
from settings import settings

app = Celery(settings.PROJECT_NAME)
app.config_from_object(settings, namespace="CELERY")
app.conf.timezone = "Europe/Paris"