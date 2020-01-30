from django.contrib import admin
from .models import Absence,Rendez_vous,DefaultHoraire

# Register your models here.
admin.site.register(Absence)
admin.site.register(Rendez_vous)
admin.site.register(DefaultHoraire)