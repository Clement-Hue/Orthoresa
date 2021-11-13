from enum import Enum

from .event import Event

class UserType(Enum):
    Doctor = 'Doctor' # TODO Don't forget to update value 'Ortho' of column 'pris_par' in database
    Patient = 'Patient'

class RendezVous(Event):
    def __init__(self,  take_by: UserType, patient: 'Patient', doctor: 'Doctor'= None,
                 confirm = False, comment = '', *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient
        self.doctor = doctor