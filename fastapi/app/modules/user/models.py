from __future__ import annotations
from typing import TYPE_CHECKING
from enum import Enum

from app.core.events import EventBusMixin
from app.modules.user.events import EmailChanged
from app.core.exceptions import AlreadyActivated
from app.core.utils import pwd_context
if TYPE_CHECKING:
    from app.modules.events import Absence
    from app.modules.user import Patient
    from app.modules.events.rendez_vous.models import RendezVous



class User(EventBusMixin):
    def __init__(self, email, firstname, lastname, password=None, subscription_date=None,
                 is_active=False, phone_number=''):
        super().__init__()
        self.subscription_date = subscription_date
        self.firstname = firstname
        self.lastname = lastname
        self.email = email
        self.password = password
        self.is_active = is_active
        self.phone_number = phone_number

    def __eq__(self, other):
        return self.email == other.email

    @property
    def email(self):
        return self._email

    @email.setter
    def email(self, value: str):
        if self.email != value:
            self.event_bus.emit(EmailChanged(value=value))
        self._email = value

    @property
    def firstname(self):
        return self._firstname

    @firstname.setter
    def firstname(self, value: str):
        self._firstname = value.title()

    @property
    def lastname(self):
        return self._lastname

    @lastname.setter
    def lastname(self, value: str):
        self._lastname = value.title()

    def set_password(self, value: str):
        self.password = pwd_context.hash(value)

    def verify_password(self, plain_password: str) -> bool:
        return pwd_context.verify(plain_password, self.password)

    def activate(self):
        if self.is_active is True:
            raise AlreadyActivated()
        self.is_active = True

    def own_absence(self, abs: Absence):
        return False

    def own_patient(self, pat: Patient):
        return False

    def own_rendez_vous(self, rdv: RendezVous):
        return False

class UserType(str, Enum):
    Doctor = 'Doctor'
    Patient = 'Patient'
