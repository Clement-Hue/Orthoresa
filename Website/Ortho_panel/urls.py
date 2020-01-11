from django.urls import path
from .views import *

urlpatterns = [
    path('Agenda',AbsenceView.as_view(),name='agenda'),
]
