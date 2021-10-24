from asgiref.sync import sync_to_async

from Ortho_panel.core.querysets import get_nb_new_rdv, get_nb_new_patient
from Website.mixins import JsonWebsocket

RDV_CANCELED = "RDV_CANCELED"
RDV_CREATED = "RDV_CREATED"
NEW_PATIENT = "NEW_PATIENT"


class OrthoConsumer(JsonWebsocket):

    async def connect(self):
        user = self.scope['user']
        if user.is_anonymous or not user.is_ortho:
            await self.close()
        else:  # on connecte l'ortho au websocket pour qu'elle puisse recevoir les notifications
            await self.accept()
            await self.ortho_connected(group_name=user.group_name)

    async def receive_json(self, content, **kwargs):
        pass

    async def ortho_connected(self, group_name):
        await self.channel_layer.group_add(
            group_name,
            self.channel_name
        )

    async def rdv_counter(self, *args):
        await self.send_json({
            "counters": {"rdv": await sync_to_async(get_nb_new_rdv)(self.scope["user"]) }
        })

    async def patient_counter(self, *args):
        await self.send_json({
            "counters": { "patient": await sync_to_async(get_nb_new_patient)(self.scope["user"])}
        })

    async def ortho_notification(self, message):
        await self.send_json(message)

    async def disconnect(self, code):
        if not self.scope["user"].is_anonymous:
            await self.channel_layer.group_discard(
                self.scope['user'].group_name,
                self.channel_name
            )
