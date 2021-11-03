from asgiref.sync import sync_to_async, async_to_sync

from api.core.querysets import get_nb_new_rdv, get_nb_new_patient
from orthoresa.mixins import JsonWebsocket

RDV_CANCELED = "RDV_CANCELED"
RDV_CREATED = "RDV_CREATED"
NEW_PATIENT = "NEW_PATIENT"


class OrthoConsumer(JsonWebsocket):

    def connect(self):
        user = self.scope['user']
        if user.is_anonymous or not user.is_ortho:
            self.close()
        else:  # on connecte l'ortho au websocket pour qu'elle puisse recevoir les notifications
            self.accept()
            async_to_sync(self.channel_layer.group_add)(
                user.group_name,
                self.channel_name
            )
            self.counters({"counters": ["rdv", "patient"]})

    def counters(self, args):
        counters = args.get("counters")
        self.send_json({
            "counters": {
                "patient": self.get_patient_counter(
                    "patient" in counters),
                "rdv": self.get_rdv_counter(
                    "rdv" in counters)
            }
        })

    def get_rdv_counter(self, update=True):
        if update or not hasattr(self, "rdv_counter"):
            self.rdv_counter = get_nb_new_rdv(self.scope["user"])
        return self.rdv_counter

    def get_patient_counter(self, update=True):
        if update or not hasattr(self, "patient_counter"):
            self.patient_counter = get_nb_new_patient(self.scope["user"])
        return self.patient_counter

    def ortho_notification(self, message):
        self.send_json(message)

    def disconnect(self, code):
        if not self.scope["user"].is_anonymous:
            async_to_sync(self.channel_layer.group_discard)(
                self.scope['user'].group_name,
                self.channel_name
            )
