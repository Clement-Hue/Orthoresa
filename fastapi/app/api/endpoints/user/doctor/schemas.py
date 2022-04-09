from app.api.endpoints.user.schemas import BaseUser
from app.api.validators import Password


class DoctorRegistrationInput(BaseUser):
    password: Password
