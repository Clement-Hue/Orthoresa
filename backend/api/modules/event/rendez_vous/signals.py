from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver

from api.modules.event.rendez_vous.models import RendezVous


def rdv_notif(rdv: RendezVous):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        rdv.patient.details.ortho.group_name,
        {
            "type": "counters",
            "counters": ["rdv"]
        }
    )


@receiver([post_save, pre_delete], sender=RendezVous,
          dispatch_uid="rdv_counter")
def rdv_counter(sender, instance, **kwargs):
    transaction.on_commit(lambda: rdv_notif(instance))
