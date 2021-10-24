from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db.models.signals import post_save,  pre_delete
from django.dispatch import receiver

from Ortho_panel.modules.patient.models import Patient
from users.models import PatientDetails


@receiver(post_save, sender=Patient, dispatch_uid="patient_counter")
@receiver(pre_delete, sender=Patient, dispatch_uid="patient_counter")
def patient_counter(sender, instance, **kwargs):
    try:
        details = PatientDetails.objects.get(patient=instance)
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)(
            details.ortho.group_name,
            {
                "type": "counters",
                "counters": ["patient"]
            }
        )
    except PatientDetails.DoesNotExist:
        pass
