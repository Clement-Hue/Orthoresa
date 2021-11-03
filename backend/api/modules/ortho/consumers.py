from asgiref.sync import async_to_sync

from api.modules.ortho.Counters import Counters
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
            self._counters = Counters(user)
            self._counters.has_changed(
                lambda counters: self.send_json({"counters": counters})
            )

    def counters(self, args):
        self._counters.refresh(args.get("counters"))

    def ortho_notification(self, message):
        self.send_json(message)

    def disconnect(self, code):
        if not self.scope["user"].is_anonymous:
            async_to_sync(self.channel_layer.group_discard)(
                self.scope['user'].group_name,
                self.channel_name
            )
