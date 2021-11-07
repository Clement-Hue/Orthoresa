import factory
from factory.django import DjangoModelFactory

from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.models import Patient, PatientDetails
from api.modules.user.factories import UserFactory


class PatientFactory(UserFactory):
    class Meta:
        model = Patient

    details = factory.RelatedFactory(
        "api.modules.patient.factories.DetailsPatientFactory",
        factory_related_name="patient"
    )


class DetailsPatientFactory(DjangoModelFactory):
    class Meta:
        model = PatientDetails

    ortho = factory.SubFactory(OrthoFactory)
    patient = factory.SubFactory(PatientFactory)
    pseudo = factory.LazyAttribute(
        lambda obj: f"{obj.patient.prenom} {obj.patient.nom}")
