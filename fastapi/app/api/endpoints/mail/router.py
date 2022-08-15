from typing import List

from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.mail.schemas import MailOutput
from app.core.unit_of_work import uow
from app.modules.user.doctor.models import Doctor

router = APIRouter()

@router.get('/', response_model=List[MailOutput],
            dependencies=[Depends(AuthRoute(Doctor))],
            description="Get all mails sent by the doctor"
            )
def get_all_mails(doctor: Doctor = Depends(get_user)):
    list_mail = uow.mail.get_all(sender=doctor)
    return [MailOutput.serialize(mail) for mail in list_mail]

@router.get('/{patient_id}', response_model=List[MailOutput],
            dependencies=[Depends(AuthRoute(Doctor))],
            description="Get all mails sent by the doctor to the patient "
             )
def get_all_patient_mails(patient_id: int, doctor: Doctor = Depends(get_user)):
    patient = uow.user.patient.get_by_pk(patient_id)
    list_mail = uow.mail.get_all(sender=doctor, receiver=patient)
    return [MailOutput.serialize(mail) for mail in list_mail]

