from django.contrib import admin

from api.modules.event.absence.models import Absence
from .modules.parametre.models import HoraireJour, ParametreOrtho
from api.modules.event.rendez_vous.models import RendezVous

# Register your models here.
admin.site.register(Absence)
admin.site.register(RendezVous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)