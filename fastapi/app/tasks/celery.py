from celery import Celery, signals
from celery.schedules import crontab
from settings import config


app = Celery(config["project_name"])
app.config_from_object(config["celery"])

app.conf.beat_schedule = {
    'rappel_email_task': {
        'task': 'app.tasks.cron.send_reminder_email_task',
        'schedule': crontab(hour=7, minute=0),
    },
}

@signals.task_failure.connect
def on_task_failure(**kwargs):
    print("----------------task fail---------------")

@signals.task_retry.connect
def on_task_failure(**kwargs):
    print("----------------retry---------------")
