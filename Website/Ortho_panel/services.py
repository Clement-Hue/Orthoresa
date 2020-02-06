from django.db import transaction
from django.core.exceptions import ValidationError 
from users.models import User,Patient
from .models import Absence, Rendez_vous
from .utils import overlapping
from users.emails import ActivationEmail
import datetime

def active_patient(*,
                    ortho: User,
                    patient: User,
                    ) -> User:
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active")
    patient.is_active = True
    patient.save()
    context = {
        "patient": patient,
        "ortho": ortho
    }
    ActivationEmail(context=context).send(to=[patient.email])
    return patient

def supprime_patient(*,
                    ortho: User,
                    patient: User
                    ) -> User:
    if patient.Patient.ortho != ortho:
        raise ValidationError("Vous ne pouvez supprimer que vos patients")
    patient.delete()
    return ortho
    


def change_rdv_duration(*,
                        patient:Patient,
                        rdv_duration:datetime.timedelta
                        ) -> Patient :
    durations = [
        datetime.timedelta(minutes=15),
        datetime.timedelta(minutes=30),
        datetime.timedelta(minutes=45),
        datetime.timedelta(minutes=60)
    ]
    if  rdv_duration not in durations:
        raise ValidationError({"rdv_duration":"Durée invalide"})
    patient.rdv_duration = rdv_duration
    patient.save()
    return patient
    

def create_absence(*,
                    debut,
                    fin,
                    ortho: User
                    ) -> Absence:
    if overlapping(Rendez_vous,debut,fin,ortho):
        raise ValidationError({'dates':'Chevauche un rendez-vous'})
    if overlapping(Absence,debut,fin,ortho):
        raise ValidationError({'dates':'Chevauche une absence'})
    absence = Absence.objects.create(debut=debut,fin=fin)
    return absence 

def update_absence(*,
                    debut,
                    fin,
                    ortho:User,
                    absence: Absence 
                    ) -> Absence:
    if overlapping(Absence,debut,fin,ortho,absence):
        raise ValidationError({'dates':'Chevauche une absence'})
    if overlapping(Rendez_vous,debut,fin,ortho):
        raise ValidationError({'dates':'Chevauche un rendez-vous'})
    absence.debut = debut
    absence.fin = fin 
    absence.save()
    return absence 


def supprime_absence(*,
                    ortho: User,
                    absence: Absence 
                    ) -> User:
    # à changer
    if absence.ortho != ortho:
        raise ValidationError("Vous ne pouvez supprimer que vos absences")
    absence.delete()
    return ortho 