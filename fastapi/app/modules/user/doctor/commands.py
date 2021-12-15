from dataclasses import dataclass


@dataclass
class RegisterDoctor:
    firstname: str
    lastname: str
    email: str
    password: str
    phone_number: str