from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver

from users.models import User


@receiver(post_save, sender=User, dispatch_uid="patient_counter")
@receiver(post_delete, sender=User, dispatch_uid="patient_counter")
def patient_counter(sender, instance, **kwargs):
    if not hasattr(instance, "details"): return
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        instance.details.ortho.group_name,
        {
            "type": "counters",
            "counters": ["patient"]
        }
    )
