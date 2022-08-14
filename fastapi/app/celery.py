from celery import Celery
from celery.schedules import crontab
from app.core.globals import config


app = Celery(config["project_name"].get(str))
app.config_from_object(config["celery"].get(object))
app.conf.beat_schedule = {
    'rappel_email_task': {
        'task': 'app.modules.events.rendez_vous.handlers.send_reminder_email_task',
        'schedule': crontab(hour=7, minute=0),
    },
}
