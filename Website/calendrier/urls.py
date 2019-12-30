from django.urls import path
from .views import *

urlpatterns = [
    path('Rendez_vous/',calendrier_view,name='calendrier'),
]
