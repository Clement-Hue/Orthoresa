from app.core import event_bus
from app.core.emails import email_service
from app.modules.events.rendez_vous.events import RdvConfirmed, StartConfirmedRdvChanged


@event_bus.async_handler(events=RdvConfirmed)
def send_confirmed_rdv_email(e: RdvConfirmed):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send(to=patient.email, template_name="confirmed_rdv_email.html",
                       data={
                           "patient": {"firstname": patient.firstname, "lastname": patient.lastname},
                           "doctor": {"firstname": doctor.firstname, "lastname": doctor.lastname},
                           "rdv": {"start": e.rdv.period.start}
                       })

@event_bus.async_handler(events=StartConfirmedRdvChanged)
def send_start_changed_confirmed_rdv(e: StartConfirmedRdvChanged):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send(to=patient.email, template_name="start_confirmed_rdv_changed.html", data={
        "doctor": {
            "firstname": doctor.firstname, "lastname": doctor.lastname
        },
        "patient": {
            "firstname": patient.firstname, "lastname": patient.lastname
        },
        "old_start": e.old_start,
        "new_start": e.new_start,
        "reason": e.reason
    })