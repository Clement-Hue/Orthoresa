from fastapi import APIRouter

from app.modules.user import service
from .schemas import Tokens, LoginInput, RefreshToken, AccessToken, ForgetPasswordInput, ResetPasswordInput

router = APIRouter()


@router.post('/tokens', response_model=Tokens,
             description="Get an access and refresh token for the user. "
                         "The user must be registered in the application",
             responses={
                 401: {"description": "Email or password invalid"}
             })
def get_tokens(data: LoginInput):
    refresh, access = service.get_access_and_refresh_token(**data.dict())
    return {"access": str(access), "refresh": str(refresh)}


@router.post('/refresh', response_model=AccessToken,
             description="Get an access token for the user who owns the refresh token. "
                         "The user must be registered in the application",
             responses={
                 401: {"description": "invalid refresh token"}
             })
def get_access_token(data: RefreshToken):
    access = service.get_access_token(data.refresh)
    return {"access": str(access)}


@router.post('/verify', response_model=RefreshToken,
             description="Verify the current refresh token validity and generate "
                         "a new refresh token for the user who owns the refresh token. "
                         "The user must be registered in the application",
             responses={
                 401: {"description": "invalid refresh token"}
             })
def verify(data: RefreshToken):
    refresh = service.verify_refresh_token(data.refresh)
    return {"refresh": str(refresh)}


@router.post('/forget-password', status_code=204,
             description="Send a reset password email to the email if this one belong to a user"
                         "in the application",
             )
def forget_password(data: ForgetPasswordInput):
    service.forget_password(email=data.email)


@router.post('/reset-password', status_code=204,
             description="Change the user's password authenticated by a token sent by mail",
             )
def reset_password(data: ResetPasswordInput):
    service.reset_password(token=data.token, password=data.password)
