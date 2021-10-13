from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from rest_framework import serializers

from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.rendez_vous.serializers import RdvSerializer
from Website.utils import DynamicFieldsModelSerializer
from users.models import User

RDV_CREATED = "RDV_CREATED"


class ReservationSerializer(DynamicFieldsModelSerializer):
    patient = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    class Meta:
        model = RendezVous
        fields = ['id', "debut", "fin", "confirme", "pris_par", "patient"]
        read_only_fields = ['confirme', 'pris_par', "fin"]

    def create(self, validated_data):
        patient = validated_data.get("patient")
        rdv = RendezVous(pris_par=RendezVous.Role.PATIENT, confirme=False,
                                        fin=validated_data.get("debut") + patient.Patient.rdv_duration,
                                        **validated_data)
        rdv.clean()
        rdv.save()
        ortho = patient.Patient.ortho
        # notification à l'ortho que le patient a pris un rendez-vous
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)(
            ortho.group_name,
            {
                "type": "ortho_notification",
                "event": RDV_CREATED,
                **RdvSerializer(rdv).data
            }
        )
        return rdv
