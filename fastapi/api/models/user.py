from typing import List

from api.models.absence import Absence
from api.models.rendez_vous import RendezVous


class User:
    def __init__(self,  password, email, firstname, lastname, subscription_date=None,
                 is_active=False, phone_number='', id =None,):
        self.id = id
        self.subscription_date = subscription_date
        self.firstname = firstname
        self.lastname = lastname
        self.email = email
        self.password = password
        self.is_active = is_active
        self.phone_number = phone_number


class Ortho(User):
    def __init__(self, absences: List[Absence], *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.absences = absences


class Patient(User):
    def __init__(self, rdv=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if rdv is None:
            rdv = []
        self.rdv = rdv