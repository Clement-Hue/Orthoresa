import re
from typing import Optional

from dependency_injector.wiring import inject, Provide
from fastapi import Depends, Query
from jwt import DecodeError
from fastapi.requests import Request

from app.core.exceptions import UnAuthorized, Forbidden
from app.core.tokens import token_factory
from app.core.unit_of_work import UnitOfWork
from app.modules.user import User
from fastapi.security import HTTPBearer


def get_user(request: Request) -> User:
    return request.state.user

class AuthRoute(HTTPBearer):

    def __init__(self, *args):
        super().__init__(bearerFormat="JWT")
        self.user_types = args

    @inject
    def __call__(self, request: Request, uow: UnitOfWork = Depends(Provide['uow'])):
        try:
            auth_header = request.headers['Authorization']
        except KeyError:
            raise UnAuthorized(message="Authorization header manquant", type="missing.header")
        try:
            bearer, token = auth_header.split()
            if bearer.lower() != "bearer":
                raise ValueError
        except ValueError:
            raise UnAuthorized(message="En tête Authorization invalide, Bearer <token> attendu", type="invalid.header")
        try:
            token = token_factory(token)
            user = uow.user.get_user(token.payload['sub'])
            if not user:
                raise UnAuthorized(message="Utilisateur inconnu", type="unknown.user")
            if not self.is_allowed_user(user):
                raise Forbidden()
            request.state.user = user
        except DecodeError:
            raise UnAuthorized(message="Token invalide", type="invalid.token")

    def is_allowed_user(self, user: User):
        if not self.user_types:
            return True
        for user_type in self.user_types:
            if isinstance(user, user_type):
                return True
        return False


class Sorting:
    regex = r"^(\w+)\((asc|desc)\)$"
    def __init__(self, sort_by: Optional[str] = Query(None, regex=regex) ):
        self.sorting = None
        if sort_by:
            m = re.compile(self.regex).match(sort_by)
            self.sorting = {"value": m.group(1), "by": m.group(2)}