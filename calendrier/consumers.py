import json
import asyncio
from channels.db import database_sync_to_async
from channels.consumer import SyncConsumer ,AsyncConsumer
from channels.generic.websocket import AsyncJsonWebsocketConsumer
from users.models import User
from .querysets import get_patients_ortho

DELETE_RDV = "DELETE_RDV"

class OrthoConsumer(AsyncJsonWebsocketConsumer):

    async def connect(self):
        user = self.scope['user']
        if user.is_anonymous:
            await self.close()
        else:
            await self.accept()
            await self.user_connected(group_name=user.group_name)

    async def receive_json(self, content):
        pass


    async def user_connected(self,group_name):
        await self.channel_layer.group_add(
            group_name,
            self.channel_name
        )



    async def ortho_notification(self,message):
        event = message.get("event")
        if event == DELETE_RDV:
            await self.send_json(
                {
                    "event": DELETE_RDV,
                    "rdv_id": message.get("rdv_id")
                }
            )

    async def disconnect(self,code):
        await self.channel_layer.group_discard(
            self.scope['user'].group_name,
            self.channel_name
        )