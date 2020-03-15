from __future__ import absolute_import, unicode_literals

import os

from celery import Celery
from celery.schedules import crontab

# set the default Django settings module for the 'celery' program.
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Website.settings')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Website.settings')
os.environ['ORTHORESA_SECRET_KEY'] = "k25+9=oi@5i^@_#y@_0(%1e1r_q&_ja8pgvw%01lex6^kab^%&"
os.environ['ORTHORESA_MODE'] = "production"
os.environ['MYSQL_USER'] = "clement"
os.environ['MYSQL_PASSWORD'] = "sisole"
os.environ['MYSQL_HOST'] = "localhost"
os.environ['MYSQL_ORTHORESA'] = "Ortho"

app = Celery('Orthoresa')

# Using a string here means the worker doesn't have to serialize
# the configuration object to child processes.
# - namespace='CELERY' means all celery-related configuration keys
#   should have a `CELERY_` prefix.
app.config_from_object('django.conf:settings', namespace='CELERY')
app.conf.timezone = "Europe/Paris"

# Load task modules from all registered Django app configs.
app.autodiscover_tasks()

app.conf.beat_schedule  = {
 'rappel_email_task': {
       'task': 'Ortho_panel.tasks.rappel_email',
        'schedule': crontab(hour=7,minute=0), 
    },
}

@app.task(bind=True)
def debug_task(self):
    print('Request: {0!r}'.format(self.request))
