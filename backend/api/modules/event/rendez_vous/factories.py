import datetime
from datetime import timedelta

import factory
import pytz
from factory.django import DjangoModelFactory

from api.modules.event.rendez_vous.models import RendezVous
from api.modules.patient.factories import PatientFactory


class RdvFactory(DjangoModelFactory):
    class Meta:
        model = RendezVous

    class Params:
        duration = 30

    debut = factory.Faker(
        "date_time_between_dates",
        datetime_start=datetime.datetime(2020, 1, 1),
        tzinfo=pytz.UTC
    )
    fin = factory.lazy_attribute(
        lambda obj: obj.debut + timedelta(minutes=obj.duration))
    commentaire = ""
    pris_par = RendezVous.Role.ORTHO
    confirme = False
    patient = factory.SubFactory(PatientFactory)
