from django.db import close_old_connections
from channels.db import database_sync_to_async
from django.contrib.auth.models import AnonymousUser
from rest_framework_simplejwt.tokens import   UntypedToken
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from channels.middleware import BaseMiddleware
from api.modules.user.models import User
from urllib.parse import parse_qs


def decode_query_string(qs, param):
    return parse_qs(qs.decode("utf8"))[param]


@database_sync_to_async
def get_user(scope):
    """
    Return the user model instance associated with the given scope.
    If no user is retrieved, return an instance of `AnonymousUser`.
    """
    close_old_connections()
    token = decode_query_string(scope["query_string"], "token")[0]
    try:
        # This will automatically validate the token and raise an error if token is invalid
        token = UntypedToken(token)
        return User.objects.get(id=token["user_id"])
    except (InvalidToken, TokenError) as e:
        return AnonymousUser()


class TokenAuthMiddleware(BaseMiddleware):
    """
    Custom token auth middleware
    """

    async def __call__(self, scope, receive, send):
        # Copy scope to stop changes going upstream
        scope["user"] = await get_user(scope)
        return await self.inner(scope, receive, send)


def TokenJwtMiddleware(inner):
    return TokenAuthMiddleware(inner)
