from typing import List


class User:
    def __init__(self,  password, email, firstname, lastname, subscription_date=None,
                 is_active=False, phone_number='', id =None,):
        self.id = id
        self.subscription_date = subscription_date
        self.firstname = firstname
        self.lastname = lastname
        self.email = email
        self.password = password
        self.is_active = is_active
        self.phone_number = phone_number


class Ortho(User):
    def __init__(self, absences: List['Absences'] =None, rdv: List['RendezVous']=None,
                 patients: List['Details'] = None, setting: 'Setting' = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.patients = [] if patients is None else patients
        self.rdv = [] if rdv is None else rdv
        self.absences = [] if absences is None else absences
        self.setting = setting


class Patient(User):
    def __init__(self, rdv=None, details=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = details


class Details():
    def __init__(self, rdv_duration, pseudo, patient: Patient, ortho: Ortho):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.ortho = ortho