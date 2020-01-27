from django.urls import path,re_path, include
from .views import HoraireView, HoraireUpdateView


urlpatterns = [
    path("ortho/Horaire/Update/",HoraireUpdateView.as_view(),name="horaire_update"),
    path("ortho/Horaire/",HoraireView.as_view(),name="horaire")
]
