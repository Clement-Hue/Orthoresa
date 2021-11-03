from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.core.exceptions import ObjectDoesNotExist
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver
from rest_framework import serializers

from api.modules.event.rendez_vous.models import RendezVous
from api.modules.patient.models import Patient

class ObjectSerializer(serializers.ModelSerializer):
    def __init__(self,model=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if not model:
            self.Meta.model = kwargs.get("instance").__class__
    class Meta:
        fields = "__all__"

@receiver(post_save, sender=Patient, dispatch_uid="save_patient_counter")
@receiver(post_save, sender=RendezVous, dispatch_uid="save_rdv_counter")
def save_update_counter(sender, instance, **kwargs):
    try:
        ortho = instance.ortho
        channel_layer = get_channel_layer()
        serializr = ObjectSerializer(instance=instance)
        async_to_sync(channel_layer.group_send)(
            ortho.group_name,
            {
                "type": "save_value",
                "value": serializr.data,
                "class": instance.__class__
            }
        )
    except ObjectDoesNotExist:
        pass


@receiver(pre_delete, sender=Patient, dispatch_uid="delete_patient_counter")
@receiver(pre_delete, sender=RendezVous, dispatch_uid="delete_rdv_counter")
def delete_update_counter(sender, instance, **kwargs):
    try:
        ortho = instance.ortho
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)(
            ortho.group_name,
            {
                "type": "delete_value",
                "value": instance
            }
        )
    except ObjectDoesNotExist:
        pass
