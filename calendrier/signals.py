from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.dispatch import Signal
from django.dispatch import receiver

from Ortho_panel.consumers import RDV_CREATED, RDV_CANCELED

pris_de_rdv_event = Signal(providing_args=["rendez_vous, ortho"])
cancel_rdv_event = Signal(providing_args=["rendez_vous, raison"])


@receiver(pris_de_rdv_event)
def notif_prise_de_rdv(sender, **kwargs):
    rendez_vous, ortho = kwargs.get("rendez_vous"), kwargs.get("ortho")
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CREATED,
            "id": rendez_vous.id,
            "debut": str(rendez_vous.debut),
            "fin": str(rendez_vous.fin),
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "prisPar": rendez_vous.pris_par
        }
    )


@receiver(cancel_rdv_event)
def notif_rdv_canceled(sender, **kwargs):
    rendez_vous, raison = kwargs.get("rendez_vous"), kwargs.get("raison")
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        rendez_vous.patient.Patient.ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CANCELED,
            "id": rendez_vous.id,
            "debut": str(rendez_vous.debut),
            "confirme": rendez_vous.confirme,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "raison": raison
        }
    )
