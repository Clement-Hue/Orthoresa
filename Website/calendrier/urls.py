from django.urls import path
from .views import *

urlpatterns = [
    path('Rendez_vous',Rendez_vousView.as_view(),name='rendez_vous'),
]
