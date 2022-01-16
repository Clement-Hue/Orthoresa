from celery import Celery

from app.core.encoder import dumps, loads
from settings import settings
from kombu.serialization import register

register('event_serializer', dumps, loads,
    content_type='application/event-json',
    content_encoding='utf-8')



worker = Celery(settings.PROJECT_NAME)
worker.config_from_object(settings, namespace="CELERY")
# Tell celery to use your new serializer:
worker.conf.CELERY_ACCEPT_CONTENT = ['event-json']
worker.conf.CELERY_TASK_SERIALIZER = 'event_serializer'
worker.conf.CELERY_RESULT_SERIALIZER = 'event_serializer'
