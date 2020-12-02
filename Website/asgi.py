"""
ASGI config for Website project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/3.0/howto/deployment/asgi/
"""
import os
from channels.routing import ProtocolTypeRouter, URLRouter
from django.core.asgi import get_asgi_application
from channels.auth import AuthMiddlewareStack

from django.urls import path
from Ortho_panel.consumers import OrthoConsumer
from .channelsmiddleware import TokenAuthMiddleware

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Website.settings')
os.environ['ORTHORESA_MODE'] = "production"
application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": AuthMiddlewareStack(TokenAuthMiddleware(
            URLRouter([
                path("", OrthoConsumer.as_asgi())
            ])
    ))
})
