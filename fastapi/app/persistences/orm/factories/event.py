from datetime import timedelta, datetime, timezone

from factory import Faker, SubFactory, LazyAttribute, Factory
from factory.alchemy import SQLAlchemyModelFactory

from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.persistences.orm.factories import DoctorFactory, PatientFactory


class PeriodFactory(Factory):
    class Meta:
        model = Period

    class Params:
        duration = 30

    start = Faker(
        "date_time_between_dates",
        datetime_start=datetime(2020, 1, 1),
        tzinfo=timezone.utc
    )
    end = LazyAttribute(
        lambda obj: obj.start + timedelta(minutes=obj.duration)
    )


class EventFactory(SQLAlchemyModelFactory):
    class Meta:
        abstract = True

    period = SubFactory(PeriodFactory)


class RdvFactory(EventFactory):
    class Meta:
        model = RendezVous

    comment = ""
    take_by = UserType.Doctor
    confirm = False
    patient = LazyAttribute(lambda rdv: PatientFactory(details__doctor=rdv.doctor))
    doctor = SubFactory(DoctorFactory)


class AbsenceFactory(EventFactory):
    class Meta:
        model = Absence

    reason = ""
    doctor = SubFactory(DoctorFactory)
