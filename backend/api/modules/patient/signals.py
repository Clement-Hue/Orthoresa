from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver

from api.modules.ortho.models import Ortho
from api.modules.patient.models import Patient


def patient_notif(ortho: Ortho):
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name,
        {
            "type": "counters",
            "counters": ["patient"]
        }
    )


@receiver([pre_delete, post_save], sender=Patient,
          dispatch_uid="patient_counter")
def patient_counter(sender, instance, **kwargs):
    if not hasattr(instance, "details"): return
    ortho = instance.ortho
    transaction.on_commit(lambda: patient_notif(ortho))
