from datetime import timedelta

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.consumers import NEW_PATIENT
from Ortho_panel.shared.utils import generate_password
from Website.utils import DynamicFieldsModelSerializer
from users.models import Patient, User
from Ortho_panel.modules.user.serializers import UserSerializer
from ..patient.tasks import send_create_patient_email


class DetailsPatientSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = Patient
        fields = ["rdv_duration", "pseudo"]

    def validate_rdv_duration(self, value):
        durations = [
            timedelta(minutes=15), timedelta(minutes=30),
            timedelta(minutes=45), timedelta(minutes=60),
            timedelta(hours=1, minutes=15), timedelta(hours=1, minutes=30),
            timedelta(hours=1, minutes=45), timedelta(hours=2)
        ]
        if value not in durations:
            raise ValidationError("Durée invalide")
        return value


class PatientSerializer(UserSerializer):
    details = DetailsPatientSerializer(source="Patient", required=False)
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    class Meta:
        model = UserSerializer.Meta.model
        fields = ["id", "is_active", "email", "numero_tel", "details",
                  "nom", "prenom", "ortho"]
        read_only_fields = ["is_active"]
        flat_fields = ["details"]

    def create(self, validated_data):
        password = generate_password()
        ortho = validated_data.pop("ortho")
        details = validated_data.get("Patient", {})
        pat = User.objects.create_patient(email=validated_data.get("email"),
                                          password=password, numero_tel=validated_data.get("numero_tel"),
                                          nom=validated_data.get("nom"), ortho=ortho,
                                          prenom=validated_data.get("prenom"),
                                          is_active=True, details=details)
        send_create_patient_email.delay(
            patient_id=pat.id, ortho_id=ortho.id, password=password)
        return pat

    @transaction.atomic()
    def update(self, instance, validated_data):
        instance.prenom = validated_data.get("prenom", instance.prenom)
        instance.nom = validated_data.get("nom", instance.nom)
        instance.email = validated_data.get("email", instance.email)
        instance.numero_tel = validated_data.get("numero_tel", instance.numero_tel)
        instance.save()
        details = validated_data.get("Patient", instance.Patient)
        instance.Patient.rdv_duration = details.get("rdv_duration", instance.Patient.rdv_duration)
        instance.Patient.pseudo = details.get("pseudo", instance.Patient.pseudo)
        instance.Patient.save()
        return instance


class RegistrationPatientSerializer(UserSerializer):
    ortho = serializers.PrimaryKeyRelatedField(write_only=True, queryset=User.objects.all())

    class Meta:
        model = User
        fields = ["nom", "prenom", "numero_tel", "password", "email", "ortho"]
        extra_kwargs = {
            'password': {'write_only': True},
        }

    def save(self):
        assert self.instance is None, "This serializer doesn't update an existing instance"
        ortho = self.validated_data.get("ortho")
        self.instance = User.objects.create_patient(email=self.validated_data.get("email"),
                                          password=self.validated_data.get("password"),
                                          numero_tel=self.validated_data.get("numero_tel"),
                                          nom=self.validated_data.get("nom"),
                                          ortho=ortho,
                                          prenom=self.validated_data.get("prenom"),
                                          is_active=False)

        channel_layer = get_channel_layer()
        serializer = PatientSerializer(self.instance)
        async_to_sync(channel_layer.group_send)(
            ortho.group_name, {
                "type": "ortho_notification",
                "event": NEW_PATIENT,
                "patient": serializer.data
            }
        )
        return self.instance
