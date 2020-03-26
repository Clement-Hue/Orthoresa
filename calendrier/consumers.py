import json
import asyncio
from channels.db import database_sync_to_async
from channels.consumer import SyncConsumer ,AsyncConsumer
from channels.generic.websocket import AsyncJsonWebsocketConsumer
from users.models import User
from .querysets import get_patients_ortho

class OrthoConsumer(AsyncJsonWebsocketConsumer):

    async def connect(self):
        if self.scope['user'].is_anonymous:
            await self.close()
        else:
            await self.accept()
        patient = self.scope['user']
        ortho = await get_patients_ortho(patient=patient)
        self.room = set()

    async def receive_json(self, content):
        print(content)
        await self.send_json(
            content
        )

