from django.apps import AppConfig


class ApiConfig(AppConfig):
    name = 'api'

    def ready(self):
        from .modules.event.rendez_vous import signals
        from .modules.patient import signals
