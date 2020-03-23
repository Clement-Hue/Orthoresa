from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path,re_path
from channels.security.websocket import AllowedHostsOriginValidator
from Website.channelsmiddleware import TokenAuthMiddleware
from channels.auth import AuthMiddlewareStack
from Ortho_panel.consumers import OrthoConsumer

application = ProtocolTypeRouter({
    "websocket":AllowedHostsOriginValidator(
        AuthMiddlewareStack(
            URLRouter([
                re_path("rendez_vous/nouveau/",OrthoConsumer)
            ])
        )
    )
})