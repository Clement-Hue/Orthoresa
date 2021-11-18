from typing import List

from app.modules.user.models import User


class Doctor(User):
    def __init__(self, absences: List['Absence'] =None, rdv: List['RendezVous']=None,
                 patients: List['Details'] = None, setting: 'Setting' = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.patients = [] if patients is None else patients
        self.rdv = [] if rdv is None else rdv
        self.absences = [] if absences is None else absences
        self.setting = setting