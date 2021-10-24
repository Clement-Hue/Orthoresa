from django.apps import AppConfig


class OrthoPanelConfig(AppConfig):
    name = 'Ortho_panel'

    def ready(self):
        from .modules.event.rendez_vous import signals
        from .modules.patient import signals
