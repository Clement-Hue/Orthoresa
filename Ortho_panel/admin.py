from django.contrib import admin

from Ortho_panel.models.absence import Absence
from Ortho_panel.models.horaire_jour import HoraireJour
from Ortho_panel.models.parametre_ortho import ParametreOrtho
from Ortho_panel.models.rendez_vous import Rendez_vous

# Register your models here.
admin.site.register(Absence)
admin.site.register(Rendez_vous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)
