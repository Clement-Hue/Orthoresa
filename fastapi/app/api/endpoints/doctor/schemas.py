from pydantic import BaseModel


class DoctorModel(BaseModel):
    firstname: str
    lastname: str
    email: str
    phone_number: str

    class Config:
        orm_mode = True