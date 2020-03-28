from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path,re_path
from django.conf.urls import url
from channels.security.websocket import AllowedHostsOriginValidator
from Website.channelsmiddleware import TokenJwtMiddleware 
from channels.auth import AuthMiddlewareStack
from Ortho_panel.consumers import OrthoConsumer

application = ProtocolTypeRouter({
    "websocket":AllowedHostsOriginValidator(
        TokenJwtMiddleware(
            URLRouter([
                path("",OrthoConsumer)
            ])
        )
    )
})