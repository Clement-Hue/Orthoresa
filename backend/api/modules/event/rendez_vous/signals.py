from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver

from api.modules.event.rendez_vous.models import RendezVous
from api.modules.ortho.models import Ortho
from api.modules.patient.models import Patient


def rdv_notif(rdv: RendezVous, ortho: Ortho):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name,
        {
            "type": "counters",
            "counters": ["rdv"]
        }
    )


@receiver([post_save, pre_delete], sender=RendezVous,
          dispatch_uid="rdv_counter")
def rdv_counter(sender, instance, **kwargs):
    ortho = instance.patient.details.ortho
    transaction.on_commit(lambda: rdv_notif(instance, ortho))
