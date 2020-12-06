# (generated with --quick)

import Ortho_panel.models.rendez_vous
import pytz
from typing import Any, Type, Union
import users.models.user

RDV_CANCELED: str
RDV_CREATED: str
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
User: Type[users.models.user.User]
ValidationError: Any
async_to_sync: Any
datetime: Type[datetime.datetime]
get_channel_layer: Any
send_rdv_canceled_email: Any
timedelta: Type[datetime.timedelta]

def cancel_rdv(*, rendez_vous: Ortho_panel.models.rendez_vous.Rendez_vous, raison = ...) -> None: ...
def create_rdv(*, debut, fin, confirme: bool, commentaire: str, patient: users.models.user.User, ortho: users.models.user.User, pris_par: str) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def prise_de_rdv(*, ortho: users.models.user.User, patient: users.models.user.User, rdv_duration: datetime.timedelta, debut: datetime.datetime) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
