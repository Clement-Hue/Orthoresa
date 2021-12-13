from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter
from fastapi.params import Depends

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.schemas import UserInput, UserOutput
from app.core.unit_of_work import UnitOfWork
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
