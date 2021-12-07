from dependency_injector.wiring import inject, Provide
from fastapi import Depends
from jwt import DecodeError
from fastapi.requests import Request

from app.core.exceptions import UnAuthorized
from app.core.tokens import token_factory
from app.core.unit_of_work import UnitOfWork
from app.modules.user import User
from fastapi.security import HTTPBearer


def get_user(request: Request) -> User:
    return request.state.user

class JWTBearer(HTTPBearer):
    @inject
    def __call__(self, request: Request, uow: UnitOfWork = Depends(Provide['uow'])):
        try:
            auth_header = request.headers['Authorization']
        except KeyError:
            raise UnAuthorized(message="Authorization header manquant", type="missing.header")
        try:
            bearer, token = auth_header.split()
            if bearer != "Bearer":
                raise ValueError
        except ValueError:
            raise UnAuthorized(message="En tête Authorization invalide, Bearer <token> attendu", type="invalid.header")
        try:
            token = token_factory(token)
            user = uow.user.get_user(token.payload['sub'])
            request.state.user = user
            if not user:
                raise UnAuthorized(message="Utilisateur inconnu", type="unknown.user")
        except DecodeError:
            raise UnAuthorized(message="Token invalide", type="invalid.token")
