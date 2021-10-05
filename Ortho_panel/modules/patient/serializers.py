from datetime import timedelta

from django.db import transaction
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.utils import generate_password
from Website.utils import DynamicFieldsModelSerializer
from users.models import Patient, User
from users.serializers import UserSerializer
from users.tasks import send_create_patient_email


class DetailsPatientSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = Patient
        fields = ["rdv_duration", "pseudo"]

    def validate_rdv_duration(self, value):
        durations = [
            timedelta(minutes=15),
            timedelta(minutes=30),
            timedelta(minutes=45),
            timedelta(minutes=60),
            timedelta(hours=1, minutes=15),
            timedelta(hours=1, minutes=30),
            timedelta(hours=1, minutes=45),
            timedelta(hours=2)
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
                                          nom=validated_data.get("nom"),
                                          ortho=ortho,
                                          prenom=validated_data.get("prenom"),
                                          is_ortho=False, is_active=True,
                                          details=details)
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
