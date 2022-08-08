from __future__ import annotations

from typing import List, TYPE_CHECKING

from app.modules.user.models import User

if TYPE_CHECKING:
    from app.modules.events.absence.models import Absence
    from app.modules.events.rendez_vous.models import RendezVous
    from app.modules.user.patient.models import Details, Patient
    from .setting import Setting


class Doctor(User):
    def __init__(self, absences: List[Absence] = None, rdv: List[RendezVous] = None,
                 patients: List[Details] = None, setting: Setting = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.patients = [] if patients is None else patients
        self.rdv = [] if rdv is None else rdv
        self.absences = [] if absences is None else absences
        self.setting = setting

    def own_absence(self, abs: Absence):
        return abs.doctor == self

    def own_patient(self, pat: Patient):
        return pat.own_doctor(self)

    def own_rendez_vous(self, rdv: RendezVous):
        return rdv.doctor == self

    def __str__(self):
        return "Doctor"


