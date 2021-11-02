import datetime
from datetime import timedelta

import factory
import pytz
from factory.django import DjangoModelFactory

from api.modules.event.absence.models import Absence
from api.modules.ortho.factories import OrthoFactory


class AbsenceFactory(DjangoModelFactory):
    class Meta:
        model = Absence

    class Params:
        duration = 30

    debut = factory.Faker(
        "date_time_between_dates",
        datetime_start=datetime.datetime(2020, 1, 1),
        tzinfo=pytz.UTC
    )
    fin = factory.lazy_attribute(
        lambda obj: obj.debut + timedelta(minutes=obj.duration))
    raison = ""
    ortho = factory.SubFactory(OrthoFactory)
