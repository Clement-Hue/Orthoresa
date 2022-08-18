from datetime import timedelta, time

from factory import Faker, RelatedFactory, SubFactory, LazyAttribute, Factory, PostGenerationMethodCall
from factory.alchemy import SQLAlchemyModelFactory

from app.modules.user.doctor.models import Doctor, Schedule, Setting, DaysSetting
from app.modules.user.models import User
from app.modules.user.password_service import pwd_context
from app.modules.user.patient.models import Patient, Details


class UserFactory(SQLAlchemyModelFactory):
    class Meta:
        model = User

    lastname = Faker("last_name")
    firstname = Faker("first_name")
    phone_number = "0321526325"
    password = 'Password123!'
    email = Faker("email")
    is_active = True

class PatientFactory(UserFactory):
    class Meta:
        model = Patient

    details = RelatedFactory(
        "app.persistence.orm.factories.DetailsFactory",
        factory_related_name="patient"
    )


class ScheduleFactory(SQLAlchemyModelFactory):
    class Meta:
        model = Schedule

    activate = True
    start = time(hour=9)
    end = time(hour=18)
    start_break = time(hour=12)
    end_break = time(hour=14)


class DaysListFactory(Factory):
    class Meta:
        model = DaysSetting

    monday = SubFactory(ScheduleFactory)
    tuesday = SubFactory(ScheduleFactory)
    wednesday = SubFactory(ScheduleFactory)
    thursday = SubFactory(ScheduleFactory)
    friday = SubFactory(ScheduleFactory)
    saturday = SubFactory(ScheduleFactory)


class SettingFactory(SQLAlchemyModelFactory):
    class Meta:
        model = Setting

    nb_open_week = 3
    days = SubFactory(DaysListFactory)


class DoctorFactory(UserFactory):
    class Meta:
        model = Doctor

    setting = RelatedFactory(
        SettingFactory,
        factory_related_name="doctor",
    )


class DetailsFactory(SQLAlchemyModelFactory):
    class Meta:
        model = Details

    doctor = SubFactory(DoctorFactory)
    patient = SubFactory(PatientFactory, details=None)
    rdv_duration = timedelta(minutes=30)
    firstname = LazyAttribute(lambda obj: obj.patient.firstname)
    lastname = LazyAttribute(lambda obj: obj.patient.lastname)
