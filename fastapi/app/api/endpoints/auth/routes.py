from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter
from fastapi.params import Depends

from app.modules.user import UserService
from .schemas import Tokens, LoginInput

router = APIRouter()


@router.post('/login', response_model=Tokens,
             description="Get an access and refresh token for the user."
                         " The user must be registered in the application")
@inject
def login(input: LoginInput, user_service: UserService = Depends(Provide['user_service'])):
    return user_service.login(**input.dict())
