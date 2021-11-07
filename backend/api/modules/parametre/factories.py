import factory
from factory.django import DjangoModelFactory

from .models import ParametreOrtho, HoraireJour


class HoraireFactory(DjangoModelFactory):
    class Meta:
        model = HoraireJour


class ParametreFactory(DjangoModelFactory):
    class Meta:
        model = ParametreOrtho

    lundi = factory.SubFactory(HoraireFactory)
    mardi = factory.SubFactory(HoraireFactory)
    mercredi = factory.SubFactory(HoraireFactory)
    jeudi = factory.SubFactory(HoraireFactory)
    vendredi = factory.SubFactory(HoraireFactory)
    samedi = factory.SubFactory(HoraireFactory)
