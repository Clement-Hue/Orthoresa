from django.contrib import admin

from .models import Absence, Rendez_vous, ParametreOrtho, HoraireJour

# Register your models here.
admin.site.register(Absence)
admin.site.register(Rendez_vous)
admin.site.register(ParametreOrtho)
admin.site.register(HoraireJour)
