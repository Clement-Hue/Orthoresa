from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter
from fastapi.params import Depends

from app.core.commands import CommandBus
from app.modules.user.commands import Login
from .schemas import Tokens, LoginInput

router = APIRouter()


@router.post('/login', response_model=Tokens,
             description="Get an access and refresh token for the user."
                         " The user must be registered in the application",
             responses={
                 401: {"description": "Email or password invalid"}
             })
@inject
def login(input: LoginInput, bus: CommandBus = Depends(Provide['command_bus'])):
    return bus.dispatch(Login(**input.dict()))
