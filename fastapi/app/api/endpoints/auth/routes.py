from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, HTTPException
from fastapi.params import Depends

from app.core.container import Container
from app.core.exceptions import UnAuthorized
from app.core.tokens import RefreshToken
from .schemas import Tokens, LoginInput
from app.core.unit_of_work import UnitOfWork

router = APIRouter()


@router.post('/login', response_model=Tokens, description="Login to the app", )
@inject
def login(input: LoginInput,uow: UnitOfWork = Depends(Provide[Container.uow]) ):
    user = uow.user.get_user(email=input.email)
    if not user:
        raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
    if not user.verify_password(input.password):
        raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
    refresh = RefreshToken.create(user)
    return {"refresh": str(refresh), 'access': str(refresh.access_token)}
