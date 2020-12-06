# (generated with --quick)

import Ortho_panel.models.absence
import Ortho_panel.models.parametre_ortho
import Ortho_panel.models.rendez_vous
import pytz
from typing import Any, Dict, Type, Union
import users.models.user

Absence: Type[Ortho_panel.models.absence.Absence]
ParametreOrtho: Type[Ortho_panel.models.parametre_ortho.ParametreOrtho]
Q: Any
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
database_sync_to_async: Any
datetime: Type[datetime.datetime]
get_patients_ortho: Any
timedelta: Type[datetime.timedelta]

def date_with_timezone(annee: int, mois: int, jour: int) -> datetime.datetime: ...
def get_jour_ouvert(*, ortho: users.models.user.User) -> dict: ...
def get_param_ortho(*, ortho: users.models.user.User, jour: int, mois: int, annee: int) -> Dict[str, Any]: ...
def get_patient_rdv(*, patient: users.models.user.User) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def liste_daily_absences(*, ortho: users.models.user.User, annee: int, mois: int, jour: int) -> Ortho_panel.models.absence.Absence: ...
def liste_daily_rdv(*, ortho: users.models.user.User, annee: int, mois: int, jour: int) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def liste_events(*, ortho: users.models.user.User, annee: int, mois: int, jour: int) -> Any: ...
def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
