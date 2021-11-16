from pydantic import BaseModel


class DoctorOutput(BaseModel):
    firstname: str
    lastname: str
    email: str
    phone_number: str

    class Config:
        orm_mode = True