from asgiref.sync import sync_to_async, async_to_sync

from api.modules.ortho.signals import ObjectSerializer
from api.modules.ortho.utils.counters_cache import CountersCache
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
            self.counter_cache = CountersCache(user)
            self.counter_cache.has_changed(
                lambda counters:  self.send_json({"counters": counters})
            )

    def save_value(self, args):
        Class = args.get("class")
        data = args.get("value")
        ObjectSerializer(model=Class, data=data)
        object = Class(**data)
        self.counter_cache.update_cache_value(object)

    def delete_value(self, args):
        self.counter_cache.remove_from_cache(args.get("value"))

    def ortho_notification(self, message):
        self.send_json(message)

    def disconnect(self, code):
        if not self.scope["user"].is_anonymous:
            async_to_sync(self.channel_layer.group_discard)(
                self.scope['user'].group_name,
                self.channel_name
            )
