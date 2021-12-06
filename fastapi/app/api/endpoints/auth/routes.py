from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter
from fastapi.params import Depends

from app.modules.user import UserService
from .schemas import Tokens, LoginInput

router = APIRouter()


@router.post('/login', response_model=Tokens, description="Login the user to the app", )
@inject
def login(input: LoginInput,user_service: UserService = Depends(Provide['user_service']) ):
    return user_service.login(**input.dict())
