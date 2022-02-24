import socketio
from settings import settings

sio = socketio.AsyncServer(async_mode="asgi", cors_allowed_origins=settings.CORS_ORIGIN)
