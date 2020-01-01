from django.urls import path
from .views import *

urlpatterns = [
    path('',CalendrierView.as_view(),name='calendrier'),
]
