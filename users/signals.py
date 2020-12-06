from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.dispatch import Signal
from django.dispatch import receiver

from Ortho_panel.consumers import NEW_PATIENT

patient_subscribe_event = Signal(providing_args=["ortho, patient"])


@receiver(patient_subscribe_event)
def notif_patient_subscribe(sender, **kwargs):
    ortho, patient = kwargs.get("ortho"), kwargs.get("patient")
    channel_layer = get_channel_layer()
    patient_data = {
        "id": patient.id, "rdvDuration": str(patient.Patient.rdv_duration),
        "pseudo": patient.Patient.pseudo, "isActive": patient.is_active,
    }
    async_to_sync(channel_layer.group_send)(
        ortho.group_name, {
            "type": "ortho_notification",
            "event": NEW_PATIENT,
            "patient": patient_data
        }
    )
