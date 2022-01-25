from fastapi import APIRouter

from app.modules.user import service
from .schemas import Tokens, LoginInput

router = APIRouter()


@router.post('/tokens', response_model=Tokens,
             description="Get an access and refresh token for the user. "
                         "The user must be registered in the application",
             responses={
                 401: {"description": "Email or password invalid"}
             })
def get_tokens(input: LoginInput):
    return service.get_access_and_refresh_token(**input.dict())
