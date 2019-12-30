from django.urls import path
from .views import *

urlpatterns = [
    path('',calendrier_view,name='calendrier'),
]
