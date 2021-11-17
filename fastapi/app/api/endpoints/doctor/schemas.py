from typing import Optional

from app.core.schema import CamelCaseMdoel


class DoctorOutput(CamelCaseMdoel):
    id: int
    firstname: str
    lastname: str
    email: str
    phone_number: Optional[str] = None

    class Config:
        orm_mode = True

class DoctorRegistrationInput(CamelCaseMdoel):
    firstname: str
    lastname: str
    email: str
    phone_number: Optional[str] = None
    password: str
