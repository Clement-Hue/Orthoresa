from channels.auth import AuthMiddlewareStack
from channels.routing import ProtocolTypeRouter, URLRouter
from django.core.asgi import get_asgi_application
from django.urls import path

from api.modules.ortho.consumers import OrthoConsumer
from orthoresa.channelsmiddleware import TokenJwtMiddleware

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": AuthMiddlewareStack(TokenJwtMiddleware(
        URLRouter([
            path("", OrthoConsumer.as_asgi())
        ])
    ))
})
