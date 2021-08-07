from django.db import close_old_connections
from channels.db import database_sync_to_async
from django.contrib.auth.models import AnonymousUser
from rest_framework_simplejwt.tokens import UntypedToken
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from jwt import decode as jwt_decode
from channels.middleware import BaseMiddleware
from django.conf import settings
from users.models import User
from urllib.parse import parse_qs


@database_sync_to_async
def get_user(scope):
    """
    Return the user model instance associated with the given scope.
    If no user is retrieved, return an instance of `AnonymousUser`.
    """
    close_old_connections()
    user = None
    token = parse_qs(scope["query_string"].decode("utf8"))["token"][0]
    try:
        # This will automatically validate the token and raise an error if token is invalid
        UntypedToken(token)
    except (InvalidToken, TokenError) as e:
        # Token is invalid
        print(e)
    else:
        #  Then token is valid, decode it
        decoded_data = jwt_decode(token, settings.SECRET_KEY,
                                  algorithms=["HS256"])
        print(decoded_data)
        # Get the user using ID
        user = User.objects.get(id=decoded_data["user_id"])

    # Return the inner application directly and let it run everything else
    return user or AnonymousUser()


class TokenAuthMiddleware(BaseMiddleware):
    """
    Custom token auth middleware
    """
    async def resolve_scope(self, scope):
        scope["user"]._wrapped = await get_user(scope)

    async def __call__(self, scope, receive, send):
        # Copy scope to stop changes going upstream
        scope = dict(scope)
        await self.resolve_scope(scope)
        return await super().__call__(scope, receive, send)


def TokenJwtMiddleware(inner):
    return TokenAuthMiddleware(inner)
