import json
import asyncio
from channels.db import database_sync_to_async
from channels.consumer import SyncConsumer ,AsyncConsumer
from channels.generic.websocket import AsyncWebsocketConsumer
from django.contrib.auth.models import AnonymousUser
from users.models import User

class OrthoConsumer(SyncConsumer):

    def websocket_connect(self, event):
        self.send({
            "type": "websocket.accept",
        })
        print(self.scope['user'])
        print("connected",event)

    def websocket_receive(self, event):
        text = event.get("text",None)
        if text is not None:
            self.send({
                "type": "websocket.send",
                "text": text 
            })

    def websocket_disconnect(self,event):
        print("disconnected",event)

