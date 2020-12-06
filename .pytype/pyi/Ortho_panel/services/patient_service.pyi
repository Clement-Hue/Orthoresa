# (generated with --quick)

import Ortho_panel.models.rendez_vous
import datetime
from typing import Any, Type
import users.models.patient
import users.models.user

Patient: Type[users.models.patient.Patient]
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
ValidationError: Any
add_patient: Any
create_patient: Any
send_activation_email: Any
send_createPatient_email: Any
timedelta: Type[datetime.timedelta]
transaction: module

def active_patient(*, ortho: users.models.user.User, patient: users.models.user.User) -> users.models.user.User: ...
def generate_password() -> str: ...
def supprime_patient(*, patient: users.models.user.User) -> None: ...
def update_patient(*, patient: users.models.patient.Patient, rdv_duration = ..., pseudo = ...) -> users.models.patient.Patient: ...
