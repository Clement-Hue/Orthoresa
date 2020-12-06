# (generated with --quick)

import Ortho_panel.models.absence
import Ortho_panel.models.rendez_vous
from typing import Any, Type, Union
import users.models.user

Absence: Type[Ortho_panel.models.absence.Absence]
User: Type[users.models.user.User]
datetime: Type[datetime.datetime]
renew_absence: Any
timedelta: Type[datetime.timedelta]
transaction: module

def create_absence(*, debut: datetime.datetime, fin: datetime.datetime, raison: str, ortho: users.models.user.User) -> Ortho_panel.models.absence.Absence: ...
def overlapping_validation(debut: datetime.datetime, fin: datetime.datetime, ortho: users.models.user.User, event: Union[Ortho_panel.models.absence.Absence, Ortho_panel.models.rendez_vous.Rendez_vous] = ...) -> None: ...
def supprime_absence(*, absence: Ortho_panel.models.absence.Absence) -> None: ...
def update_absence(*, debut: datetime.datetime, fin: datetime.datetime, raison: str, ortho: users.models.user.User, absence: Ortho_panel.models.absence.Absence) -> Ortho_panel.models.absence.Absence: ...
