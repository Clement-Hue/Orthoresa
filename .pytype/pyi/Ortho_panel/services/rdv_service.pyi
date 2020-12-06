# (generated with --quick)

import Ortho_panel.models.absence
import Ortho_panel.models.rendez_vous
import datetime
from typing import Any, Type
import users.models.user

Absence: Type[Ortho_panel.models.absence.Absence]
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
ValidationError: Any
renew_rdv: Any
send_rdv_change_email: Any
send_rdv_deleted_email: Any
send_rdv_email: Any
timedelta: Type[datetime.timedelta]
transaction: module

def create_rdv(*, debut, fin, confirme: bool, commentaire: str, patient: users.models.user.User, ortho: users.models.user.User, pris_par: str) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def overlapping(Model: Type[Ortho_panel.models.absence.Absence], debut: datetime.datetime, fin: datetime.datetime, ortho: users.models.user.User, instance = ...) -> bool: ...
def supprime_rdv(*, rdv_id: int, ortho: users.models.user.User, raison = ...) -> None: ...
def update_rdv(*, debut, fin, confirme: bool, commentaire: str, ortho: users.models.user.User, raison = ..., rendez_vous: Ortho_panel.models.rendez_vous.Rendez_vous) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
