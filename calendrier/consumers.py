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
        if self.scope['user'].is_anonymous:
            await self.close()
        else:
            await self.accept()
        user = self.scope['user']
        if user.is_ortho:
            await self.ortho_connected(ortho=user)
        else:
            ortho = await get_patients_ortho(patient=user)
            await self.patient_connected(ortho=ortho)
        self.room = set()

    async def receive_json(self, content):
        pass

    async def patient_connected(self,ortho):
        ortho_channel = f"ortho_{ortho.id}"
        await self.channel_layer.group_add(
            ortho_channel,
            self.channel_name
        )

    async def ortho_connected(self,ortho):
        ortho_channel = f"ortho_{ortho.id}"
        await self.channel_layer.group_add(
            ortho_channel,
            self.channel_name
        )



    async def ortho_received(self,message):
        event = message.get("event")
        if event == DELETE_RDV:
            await self.send_json(
                {
                    "event": DELETE_RDV,
                    "rdv_id": message.get("rdv_id")
                }
            )