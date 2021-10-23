from django.contrib import admin

from Ortho_panel.modules.event.absence.models import Absence
from .modules.parametre.models import HoraireJour, ParametreOrtho
from Ortho_panel.modules.event.rendez_vous.models import RendezVous

# Register your models here.
admin.site.register(Absence)
admin.site.register(RendezVous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)