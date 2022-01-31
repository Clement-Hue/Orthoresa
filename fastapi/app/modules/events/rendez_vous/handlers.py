from app.core import event_bus
from app.core.emails import email_service
from app.modules.events.rendez_vous.events import RdvConfirmed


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
