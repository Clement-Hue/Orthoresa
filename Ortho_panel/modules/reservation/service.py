from datetime import datetime, timedelta
from pytz import timezone

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.rendez_vous.serializers import RdvSerializer
from Ortho_panel.modules.rendez_vous.services import add_rdv
from Ortho_panel.modules.reservation.tasks import send_rdv_cancel_email
from users.models import User

RDV_CREATED = "RDV_CREATED"
RDV_CANCELED = "RDV_CANCELED"

def prise_de_rdv(patient: User, debut: datetime) -> RendezVous:
    rdv = add_rdv(pris_par=RendezVous.Role.PATIENT, confirme=False,
                  debut=debut, commentaire='', patient=patient,
                     fin=debut + patient.details.rdv_duration)
    rdv.full_clean()
    rdv.save()
    ortho = patient.details.ortho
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

def annulation_rdv( rdv: RendezVous, raison='' ):
    if rdv.confirme is True and (
            datetime.now(tz=timezone("Europe/Paris")) + timedelta(days=2)) > rdv.debut:
        raise ValidationError("Vous ne pouvez annuler un rendez-vous confirmé par votre orthophoniste moins de 48h avant.\
            Veuillez contacter directement votre orthophoniste.", code='late-cancel')

    # notification à l'ortho que le patient a annulé un rendez-vous
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        rdv.patient.details.ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CANCELED,
            **RdvSerializer(rdv).data,
            "raison": raison
        }
    )
    send_rdv_cancel_email.delay(rdv_id=rdv.id, raison=raison)
