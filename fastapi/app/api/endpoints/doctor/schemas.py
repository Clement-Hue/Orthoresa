from app.core.schema import CamelCaseMdoel


class DoctorOutput(CamelCaseMdoel):
    firstname: str
    lastname: str
    email: str
    phone_number: str

    class Config:
        orm_mode = True