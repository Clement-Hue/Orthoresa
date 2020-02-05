from django.db import transaction
from django.shortcuts import  get_object_or_404
from django.core.exceptions import ValidationError 
from users.models import User,Patient
from users.emails import ActivationEmail


def active_patient(*,
                    ortho: User,
                    patient_id:int,
                    ) -> User:
    patient = get_object_or_404(User,id=patient_id)
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active")
    patient.is_active = True
    patient.save()
    context = {
        "patient": patient,
        "ortho": ortho
    }
    ActivationEmail(context=context).send(to=[patient.email])


def change_rdv_duration(*,
                        patient_id:int,
                        rdv_duration:int
                        ) -> Patient :
    patient = get_object_or_404(Patient,patient=patient_id)
    # Mettre les vérification ici
    patient.rdv_duration = rdv_duration
    patient.save()
    return patient
    




