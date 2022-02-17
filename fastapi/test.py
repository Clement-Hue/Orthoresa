from jinja2 import Template

from app.core.email import email_service
from settings import settings

settings.CELERY_BROKER_URL = 'memory://'
settings.CELERY_TASK_ALWAYS_EAGER = True
settings.CELERY_TASK_EAGER_PROPAGATES = True
to = "clementhue@hotmail.fr"
template = Template("""
{% block subject  %}sujet du message{% endblock %}
{% block html_body %}<p>body du message</p>{% endblock %}
""")
email_service.send(to=to, template=template)
