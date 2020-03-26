import json
import asyncio
from channels.db import database_sync_to_async
from channels.consumer import SyncConsumer ,AsyncConsumer
from channels.generic.websocket import AsyncWebsocketConsumer
from django.contrib.auth.models import AnonymousUser
from users.models import User
from .querysets import get_patients_ortho

class OrthoConsumer(AsyncConsumer):

    async def websocket_connect(self, event):
        await self.send({
            "type": "websocket.accept",
        })
        patient = self.scope['user']
        ortho = await get_patients_ortho(patient=patient)
        chat_room = f"patient_{patient.id}"
        self.chat_room = chat_room
        await self.channel_layer.group_add(
            chat_room,
            self.channel_name
        )
        print("connected",event)

    async def websocket_receive(self, event):
        text = event.get("text",None)
        if text is not None:
            await self.send({
                "type": "websocket.send",
                "text": text 
            })

    async def websocket_disconnect(self,event):
        print("disconnected",event)

