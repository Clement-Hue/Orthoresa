from django.contrib import admin

from api.modules.event.absence.models import Absence
from api.modules.event.rendez_vous.models import RendezVous
from .modules.parametre.models import HoraireJour, ParametreOrtho
from .modules.patient.models import PatientDetails
from .modules.user.models import User

# Register your models here.

admin.site.register(Absence)
admin.site.register(RendezVous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)
admin.site.register(User)
admin.site.register(PatientDetails)
