from django.contrib import admin

from Ortho_panel.modules.absence.models import Absence
from .modules.parametre.models import HoraireJour, ParametreOrtho
from Ortho_panel.modules.rendez_vous.models import Rendez_vous

# Register your models here.
admin.site.register(Absence)
admin.site.register(Rendez_vous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)