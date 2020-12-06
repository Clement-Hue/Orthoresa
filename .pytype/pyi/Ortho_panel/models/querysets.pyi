# (generated with --quick)

import Ortho_panel.models.absence
import Ortho_panel.models.rendez_vous
import pytz
from typing import Any, Dict, List, Type, Union
import users.models.user

Absence: Type[Ortho_panel.models.absence.Absence]
Q: Any
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
datetime: Type[datetime.datetime]

def get_absence(*, ortho: users.models.user.User, date_debut: str, date_fin: str) -> List[Ortho_panel.models.absence.Absence]: ...
def get_notifications(ortho: users.models.user.User) -> Dict[str, int]: ...
def get_rdv(*, ortho: users.models.user.User, date_debut: str, date_fin: str) -> List[Ortho_panel.models.rendez_vous.Rendez_vous]: ...
def overlapping(Model: Union[Ortho_panel.models.absence.Absence, Ortho_panel.models.rendez_vous.Rendez_vous], debut: datetime.datetime, fin: datetime.datetime, ortho: users.models.user.User, event = ...) -> bool: ...
def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
