# (generated with --quick)

import Ortho_panel.models.absence
import Ortho_panel.models.rendez_vous
from typing import Any, Type, Union
import users.models.user

Absence: Type[Ortho_panel.models.absence.Absence]
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
ValidationError: Any
datetime: Type[datetime.datetime]
random: module

def overlapping(Model: Union[Ortho_panel.models.absence.Absence, Ortho_panel.models.rendez_vous.Rendez_vous], debut: datetime.datetime, fin: datetime.datetime, ortho: users.models.user.User, event = ...) -> bool: ...
def overlapping_validation(debut: datetime.datetime, fin: datetime.datetime, ortho: users.models.user.User, event: Union[Ortho_panel.models.absence.Absence, Ortho_panel.models.rendez_vous.Rendez_vous] = ...) -> None: ...
