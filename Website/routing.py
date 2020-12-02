from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path
from channels.security.websocket import AllowedHostsOriginValidator
from Website.channelsmiddleware import token_jwt_middleware
from Ortho_panel.consumers import OrthoConsumer

application = ProtocolTypeRouter({
    "websocket": AllowedHostsOriginValidator(
        token_jwt_middleware(
            URLRouter([
                path("", OrthoConsumer.as_asgi())
            ])
        )
    )
})
