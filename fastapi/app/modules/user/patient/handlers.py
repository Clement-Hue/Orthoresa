from app.core.emails import email_service
from app.core.events import EventBus
from app.core.unit_of_work import uow
from app.modules.user import PatientActivated
from app.modules.user.patient.events import PatientCreated


@EventBus.handler(event=PatientActivated, on_publish=True)
def send_activated_patient_email(event: PatientActivated):
    patient = uow.patient.get_by_pk(event.patient_id)
    email_service.send(to=patient.email, template_name='activated_patient_email.html', data={
        "doctor": {
            "firstname": patient.details.doctor.firstname,
            "lastname": patient.details.doctor.lastname,
        },
        "patient": {
            "firstname": patient.firstname,
            "lastname": patient.lastname
        }
    })


@EventBus.handler(event=PatientCreated, on_publish=True)
def send_created_patient_email(event: PatientCreated):
    patient = uow.patient.get_by_pk(event.patient_id)
    doctor = uow.doctor.get_by_pk(event.doctor_id)
    email_service.send(to=patient.email, template_name="created_patient_email.html", data={
        "doctor": {
            "firstname": doctor.firstname,
            "lastname": doctor.lastname
        },
        "patient": {
            "firstname": patient.firstname,
            "lastname": patient.lastname,
            "email": patient.email
        },
        "password": event.password
    })

