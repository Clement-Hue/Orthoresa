from fastapi.requests import Request
from fastapi.security import HTTPBearer

from app.core.exceptions import UnAuthorized, Forbidden, NotFound, InvalidToken
from app.core.tokens import token_factory, AccessToken
from app.core.unit_of_work import uow
from app.modules.user.models import User


def get_user(request: Request) -> User:
    return request.state.user


class AuthRoute(HTTPBearer):

    def __init__(self, *args):
        super().__init__(bearerFormat="JWT")
        self.user_types = args

    def __call__(self, request: Request):
        try:
            auth_header = request.headers['Authorization']
        except KeyError as e:
            raise UnAuthorized(message="Authorization header manquant", type="missing.header") from e
        try:
            bearer, token = auth_header.split()
            if bearer.lower() != "bearer":
                raise ValueError
        except ValueError as e:
            raise UnAuthorized(message="En-tête Authorization invalide, Bearer <token> attendu",
                               type="invalid.header", ) from e
        try:
            token = token_factory(token)
            if not isinstance(token, AccessToken):
                raise InvalidToken()
            user = uow.user.get_by_pk(token.payload['sub'])
            if not self.is_allowed_user(user):
                raise Forbidden()
            request.state.user = user
        except NotFound as e:
            raise UnAuthorized(message="Utilisateur inconnu", type="unknown.user") from e

    def is_allowed_user(self, user: User):
        if not self.user_types:
            return True
        return any(isinstance(user, user_type) for user_type in self.user_types)
