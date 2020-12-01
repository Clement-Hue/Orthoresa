from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path
from channels.security.websocket import AllowedHostsOriginValidator
from Website.channelsmiddleware import TokenJwtMiddleware
from Ortho_panel.consumers import OrthoConsumer

application = ProtocolTypeRouter({
    "websocket": AllowedHostsOriginValidator(
        TokenJwtMiddleware(
            URLRouter([
                path("", OrthoConsumer)
            ])
        )
    )
})
