from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path
from Website.channelsmiddleware import TokenJwtMiddleware
from channels.auth import AuthMiddlewareStack
from Ortho_panel.consumers import OrthoConsumer

application = ProtocolTypeRouter({
    "websocket": AuthMiddlewareStack(TokenJwtMiddleware(
            URLRouter([
                path("",OrthoConsumer.as_asgi())
            ])
    ))
})