from datetime import timedelta

from factory.django import DjangoModelFactory
import factory

from Ortho_panel.modules.parametre.factories import ParametreFactory
from users.models import User, PatientDetails



class UserFactory(DjangoModelFactory):
    class Meta:
        model = User

    nom = factory.Faker("last_name")
    prenom = factory.Faker("first_name")
    numero_tel = ""
    password = factory.PostGenerationMethodCall('set_password', 'password123!')
    email = factory.Faker("email")
    is_active = True


class OrthoFactory(UserFactory):
    is_ortho = True
    parametre = factory.RelatedFactory(
        ParametreFactory,
        factory_related_name="ortho",
    )

class PatientFactory(UserFactory):
    details = factory.RelatedFactory(
        "users.factories.DetailsPatientFactory",
        factory_related_name="patient"
    )

class DetailsPatientFactory(DjangoModelFactory):
    class Meta:
        model = PatientDetails

    ortho = factory.SubFactory(OrthoFactory)
    patient = factory.SubFactory(PatientFactory)
    pseudo = factory.LazyAttribute(lambda obj: f"{obj.patient.prenom} {obj.patient.nom}")


