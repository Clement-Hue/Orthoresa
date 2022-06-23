from celery import Celery
from celery.schedules import crontab

from settings import settings

app = Celery(settings.PROJECT_NAME)
app.config_from_object(settings, namespace="CELERY")
app.conf.beat_schedule = {
    'rappel_email_task': {
        'task': 'app.modules.events.rendez_vous.handlers.send_reminder_email_task',
        'schedule': crontab(hour=7, minute=0),
    },
}
