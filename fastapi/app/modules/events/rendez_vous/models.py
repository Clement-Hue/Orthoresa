from fast_sqlalchemy.event_bus import emit
from sqlalchemy.ext.hybrid import hybrid_property

from app.core.exceptions import UnconfirmedRdv
from app.modules.events.rendez_vous.events import RdvConfirmed
from app.modules.events.models import Event
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient


class RendezVous(Event):
    def __init__(self, take_by: UserType, patient: Patient=None,
                 confirm=False, comment='', *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient

    @hybrid_property
    def confirm(self):
        return self._confirm

    @confirm.setter
    def confirm(self, confirm: bool):
        if self.confirm and not confirm:
            raise UnconfirmedRdv()
        if not self.confirm and confirm:
            emit(RdvConfirmed(rdv=self))
        self._confirm = confirm

    def __copy__(self):
        return RendezVous(doctor=self.doctor, take_by=UserType.Doctor, patient=self.patient,
                          confirm=False, comment="")
