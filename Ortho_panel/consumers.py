from channels.generic.websocket import AsyncJsonWebsocketConsumer

from Website.mixins import ConsumerCamelCaseMixin

RDV_CANCELED = "RDV_CANCELED"
RDV_CREATED = "RDV_CREATED"
NEW_PATIENT = "NEW_PATIENT"


class OrthoConsumer(ConsumerCamelCaseMixin, AsyncJsonWebsocketConsumer):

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

    async def ortho_notification(self, message):
        await self.send_json(message)

    async def disconnect(self, code):
        if not self.scope["user"].is_anonymous:
            await self.channel_layer.group_discard(
                self.scope['user'].group_name,
                self.channel_name
            )
