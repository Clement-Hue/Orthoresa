from app.api.endpoints.user.patient.schemas import PatientOutput
from app.api.sockets import sio
from app.core import event_bus
from app.core.email import email_service
from app.modules.user.patient.events import PatientActivated, PatientRegistered
from app.modules.user.patient.events import PatientCreated


@event_bus.async_handler(events=PatientActivated)
def send_activated_patient_mail(e: PatientActivated):
    patient = e.patient
    email_service.send(to=patient.email, template='activated_patient_email.html', data={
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
def send_created_patient_mail(e: PatientCreated):
    patient = e.patient
    doctor = e.doctor
    email_service.send(to=patient.email, template="created_patient_email.html", data={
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


@event_bus.async_handler(events=PatientRegistered)
async def notification_patient_registered(e: PatientRegistered):
    await sio.emit("new_patient", {**PatientOutput.serialize(e.patient).dict(),
                                   "rdv_duration": e.patient.details.rdv_duration.total_seconds()}, room=e.doctor.id)
