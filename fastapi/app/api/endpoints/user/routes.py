from fastapi import APIRouter
from fastapi.params import Depends

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.schemas import UserInput, UserOutput, ChangePasswordInput, RoleOutput
from app.modules.user import service
from app.modules.user.models import User

router = APIRouter()


@router.put("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Change personal user information of the authenticated user",
            responses={400: {"description": "The email already exists"}})
def change_personal_info(input: UserInput, user: User = Depends(get_user)):
    service.change_user_info(user=user, **input.dict())
    return user


@router.get("/me", response_model=UserOutput, dependencies=[Depends(AuthRoute())],
            description="Get personal user information of the authenticated user")
def get_personal_info(user: User = Depends(get_user)):
    return user


@router.delete("/me", dependencies=[Depends(AuthRoute())], status_code=204,
               description="Delete the account of the authenticated user from the app")
def delete_account(user: User = Depends(get_user)):
    return service.delete_account(user=user)


@router.post("/me/change-password", dependencies=[Depends(AuthRoute())], status_code=204,
             description="Change the user's password. The current password has to "
                         "be provided to enforce security",
             responses={
                 400: {"description": "The current password is incorrect"}
             })
def change_password(input: ChangePasswordInput, user: User = Depends(get_user)):
    service.change_password(user=user, **input.dict())

@router.get("/me/role", response_model=RoleOutput, dependencies=[Depends(AuthRoute())],
            description="Get role of the user")
def get_role(user: User = Depends(get_user)):
    return {"role" : str(user) }
