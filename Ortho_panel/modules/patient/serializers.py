from Website.utils import DynamicFieldsModelSerializer
from users.models import Patient, User


class UserSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = User
        fields = ["nom", "prenom", "is_active", "is_ortho", "email", "numero_tel"]

class PatientSerializer(DynamicFieldsModelSerializer):
    patient = UserSerializer(fields=["id", "is_active", "email", "numero_tel"])

    class Meta:
        model = Patient
        fields= ["rdv_duration", "pseudo", "patient"]

    def to_representation(self, instance):
        return {
            "id": instance.patient.id, "is_active": instance.patient.is_active, "rdv_duration": str(instance.rdv_duration),
            "pseudo": instance.pseudo, "email": instance.patient.email, "numeroTel": instance.patient.numero_tel
        }

