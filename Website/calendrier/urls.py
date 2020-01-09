from django.urls import path
from .views import *

urlpatterns = [
    path('',CalendrierView.as_view(),name='calendrier'),
    path('Rendez_vous',Rendez_vousView.as_view(),name='rendez_vous'),
]
