from app.core import event_bus
from app.core.emails import email_service
from app.core.unit_of_work import uow
from app.modules.user.patient.events import PatientActivated
from app.modules.user.patient.events import PatientCreated


@event_bus.async_handler(events=PatientActivated)
def send_activated_patient_email(e: PatientActivated):
    patient = uow.patient.get_by_pk(e.patient_id)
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


@event_bus.async_handler(events=PatientCreated)
def send_created_patient_email(e: PatientCreated):
    patient = uow.patient.get_by_pk(e.patient_id)
    doctor = uow.doctor.get_by_pk(e.doctor_id)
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
        "password": e.password
    })
