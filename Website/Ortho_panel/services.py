from django.db import transaction
from django.core.exceptions import ValidationError 
from users.models import User,Patient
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
    




