from app.core import event_bus
from app.core.email import email_service
from app.modules.events.rendez_vous.events import RdvConfirmed, StartConfirmedRdvChanged, ConfirmedRdvDeleted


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
def send_start_changed_confirmed_rdv_email(e: StartConfirmedRdvChanged):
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


@event_bus.async_handler(events=ConfirmedRdvDeleted)
def send_deleted_rdv_email(e: ConfirmedRdvDeleted):
    email_service.send(to=e.patient.email, template_name="deleted_confirmed_rdv_email.html", data={
        "patient": {
            "firstname": e.patient.firstname,
            "lastname": e.patient.lastname
        }, "doctor": {
            "firstname": e.doctor.firstname,
            "lastname": e.doctor.lastname
        },
        "rdv_start": e.start,
        "reason": e.reason
    })
