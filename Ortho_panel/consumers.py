import json
import asyncio
from channels.db import database_sync_to_async
from channels.consumer import SyncConsumer ,AsyncConsumer
from channels.generic.websocket import AsyncWebsocketConsumer
from users.models import User

class OrthoConsumer(SyncConsumer):

    def websocket_connect(self, event):
        self.send({
            "type": "websocket.accept",
        })
        self.send({
            "type": "websocket.send",
            "text":"salut toi"
        })
        print(self.scope['user'])
        print("connected",event)

    def websocket_receive(self, event):
        self.send({
            "type": "websocket.send",
            "text": event["text"],
        })
        print("receive",event)

    def websocket_disconnect(self,event):
        print("disconnected",event)

