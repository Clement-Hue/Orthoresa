from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter
from fastapi.params import Depends

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.schemas import UserInput, UserOutput
from app.modules.user import UserService, User

router = APIRouter()


@router.put("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Change personal user information of the authenticated user")
@inject
def change_personal_info(input: UserInput, user: User = Depends(get_user),
                         user_service: UserService = Depends(Provide["user_service"])):
    user_service.change_user_info(user=user, **input.dict())
    return user


@router.get("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Get personal user information of the authenticated user")
def get_personal_info(user: User = Depends(get_user)):
    return user


@router.delete("/me", dependencies=[Depends(AuthRoute())], status_code=204,
               description="Delete the account of the authenticated user from the app")
@inject
def delete_account(user: User = Depends(get_user), user_service: UserService = Depends(Provide['user_service'])):
    user_service.delete_account(user)
