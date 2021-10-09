from datetime import timedelta

from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.rendez_vous.models import RendezVous
from users.models import User
from .tasks import send_rdv_email, send_rdv_change_email, send_rdv_supprime_email
from Website.utils import DynamicFieldsModelSerializer
from ...shared.serializers import RenewSerializer
from Ortho_panel.shared.validators.date_validators import OverlappingValidator, StartEndDateValidator


class RdvSerializer(DynamicFieldsModelSerializer):
    pseudo = serializers.SerializerMethodField()
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    class Meta:
        model = RendezVous
        fields = ["debut", "fin", "id", "commentaire", "patient","pris_par",
                  "confirme", "pseudo", "ortho" ]
        validators = [OverlappingValidator(), StartEndDateValidator()]

    def get_pseudo(self, rdv):
        return rdv.patient.Patient.pseudo

    def save(self):
        assert self.instance is None, "This serializer doesn't update an existing instance"
        self.instance = super().create(self.validated_data)
        if self.validated_data.get("confirme") is True:
            send_rdv_email.delay(self.instance.id)
        return self.instance

    def validate(self, attrs):
        attrs.pop('ortho')
        confirme = attrs.get("confirme")
        if getattr(self.instance, "confirme", False) is True and confirme is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous')
        return attrs


class UpdateRdvSerializer(RdvSerializer):
    raison = serializers.CharField(allow_blank=True, write_only=True)
    class Meta(RdvSerializer.Meta):
        fields = RdvSerializer.Meta.fields + ["raison"]
        read_only_fields = ['patient']

    def save(self):
        assert self.instance is not None, "This serializer only update an existing instance"
        raison = self.validated_data.pop("raison")
        date_ancien_rdv = self.instance.debut
        was_confirmed = self.instance.confirme
        super().update(self.instance, self.validated_data)
        send_rdv_change_email.delay(rdv_id=self.instance.id, was_confirmed=was_confirmed,
                                    date_ancien_rdv=date_ancien_rdv, raison=raison)
        return self.instance


class DeleteRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    def save(self, **kwargs):
        """
        L'envoie de mail et la suppression ce font de manière asyncrhone via celery.
        Si une erreur s'est produite durant l'envoie de mail, le rendez-vous ne sera pas
        supprimé
        """
        assert self.instance is not None, "An instance must be provided"
        send_rdv_supprime_email.delay(
            rdv_id=self.instance.id,
            ortho_id=self.validated_data.get("ortho").id,
            raison=self.validated_data.get("raison"))


class RenewRdvSerializer(RenewSerializer):
    def get_serializer(self, instance, week=0):
        return RdvSerializer(data={
            "debut": instance.debut + timedelta(weeks=week + 1),
            "fin": instance.fin + timedelta(weeks=week + 1),
            "commentaire": '', "confirme": False, "patient": instance.patient.id,
            "ortho": self.validated_data.get("ortho").id,
            "pris_par": RendezVous.Role.ORTHO
        })
