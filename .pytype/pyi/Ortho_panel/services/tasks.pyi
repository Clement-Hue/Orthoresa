# (generated with --quick)

import Ortho_panel.models.rendez_vous
import Ortho_panel.services.emails
import pytz
import smtplib
from typing import Any, Type, Union

RendezVousChangeEmail: Type[Ortho_panel.services.emails.RendezVousChangeEmail]
RendezVousEmail: Type[Ortho_panel.services.emails.RendezVousEmail]
RendezVousRappelEmail: Type[Ortho_panel.services.emails.RendezVousRappelEmail]
RendezVousSupprime: Type[Ortho_panel.services.emails.RendezVousSupprime]
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
SMTPException: Type[smtplib.SMTPException]
datetime: Type[datetime.datetime]
rappel_email: Any
send_rdv_change_email: Any
send_rdv_deleted_email: Any
send_rdv_email: Any
send_rdv_rappel_email: Any
shared_task: Any
timedelta: Type[datetime.timedelta]
utc: pytz._UTCclass

def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
