from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter
from fastapi.params import Depends

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.schemas import UserInput, UserOutput, ChangePasswordInput
from app.modules.user import User, ChangePassword
from app.modules.user.commands import DeleteAccount, ChangeUserInfo
from app.core.commands import CommandBus

router = APIRouter()


@router.put("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Change personal user information of the authenticated user",
            responses={400: {"description": "The email already exists"}})
@inject
async def change_personal_info(input: UserInput, user: User = Depends(get_user),
                         bus: CommandBus = Depends(Provide['command_bus']), ):
    await bus.dispatch(ChangeUserInfo(user=user, **input.dict()))
    return user


@router.get("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Get personal user information of the authenticated user")
def get_personal_info(user: User = Depends(get_user)):
    return user


@router.delete("/me", dependencies=[Depends(AuthRoute())], status_code=204,
               description="Delete the account of the authenticated user from the app")
@inject
async def delete_account(user: User = Depends(get_user), bus: CommandBus = Depends(Provide['command_bus'])):
    return await bus.dispatch(DeleteAccount(user=user))

@router.post("/me/change_password", dependencies=[Depends(AuthRoute())], status_code=204,
               description="Change the user's password. The current password has to "
                           "be provided to enforce security",
             responses={
                400: {"description": "The current password is incorrect"}
             })
@inject
async def change_password(input: ChangePasswordInput, bus: CommandBus = Depends(Provide["command_bus"]),
                    user: User = Depends(get_user)):
    await bus.dispatch(ChangePassword(user=user ,**input.dict()))