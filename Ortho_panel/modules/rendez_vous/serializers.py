from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.shared.querysets import overlapping
from users.models import User
from .tasks import send_rdv_email, send_rdv_change_email
from Website.utils import DynamicFieldsModelSerializer
from ...shared.validators import OverlappingValidator, StartEndDateValidator


class CurrentOrtho:
    requires_context = True
    def __call__(self, serializer_field):
        print(serializer_field.attrs)
        return None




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

    def create(self, validated_data):
        rdv = super().create(validated_data)
        if validated_data.get("confirme") is True:
            send_rdv_email.delay(rdv.id)
        return rdv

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

    def update(self, instance, validated_data):
        raison = validated_data.get("raison")
        date_ancien_rdv = instance.debut
        was_confirmed = instance.confirme
        super().update(instance, validated_data)
        send_rdv_change_email.delay(rdv_id=instance.id, was_confirmed=was_confirmed,
                                    date_ancien_rdv=date_ancien_rdv, raison=raison)
        return instance


class DeleteRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)


class RenewRdvSerializer(serializers.Serializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)