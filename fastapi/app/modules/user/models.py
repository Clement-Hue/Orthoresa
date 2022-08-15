from __future__ import annotations

from enum import Enum
from typing import TYPE_CHECKING

from fast_sqlalchemy.event_bus import emit
from sqlalchemy.ext.hybrid import hybrid_property

from datetime import datetime, timezone
from app.core.exceptions import AlreadyActivated
from app.modules.user.password_service import pwd_context
from app.modules.user.events import EmailChanged

if TYPE_CHECKING:
    from app.modules.events.absence.models import Absence
    from app.modules.user.doctor.models import Doctor
    from app.modules.user.patient.models import Patient
    from app.modules.events.rendez_vous.models import RendezVous


class User:
    def __init__(self, email, firstname, lastname, password=None, subscription_date=datetime.now(tz=timezone.utc),
                 is_active=False, phone_number=''):
        self.subscription_date = subscription_date
        self.firstname = firstname
        self.lastname = lastname
        self.email = email
        self.password = password
        self.is_active = is_active
        self.phone_number = phone_number
        self.last_login = None

    def __eq__(self, other: User):
        return self.email == other.email

    @hybrid_property
    def email(self):
        return self._email

    @email.setter
    def email(self, email):
        if email != self.email:
            emit(EmailChanged(email=email))
        self._email = email

    @hybrid_property
    def firstname(self):
        return self._firstname

    @firstname.setter
    def firstname(self, value: str):
        self._firstname = value.title()

    @hybrid_property
    def lastname(self):
        return self._lastname

    @lastname.setter
    def lastname(self, value: str):
        self._lastname = value.title()

    def set_password(self, raw_password: str):
        self.password = pwd_context.hash(raw_password)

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

    def own_doctor(self, doctor: Doctor):
        return False


class UserType(str, Enum):
    Doctor = 'Doctor'
    Patient = 'Patient'
