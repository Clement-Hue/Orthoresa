from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db.models.signals import post_save,  post_delete
from django.dispatch import receiver

from Ortho_panel.modules.event.rendez_vous.models import RendezVous


@receiver(post_save, sender=RendezVous, dispatch_uid="rdv_counter")
@receiver(post_delete, sender=RendezVous, dispatch_uid="rdv_counter")
def rdv_counter(sender, instance, **kwargs):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        instance.patient.details.ortho.group_name,
        {
            "type": "counters",
            "counters": ["rdv"]
        }
    )