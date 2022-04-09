from datetime import datetime, timezone, timedelta
from typing import List

from app.api.endpoints.events.rendez_vous.schemas import RendezVousOutput
from app.api.sockets import sio
from app.core import event_bus
from app.core.email import email_service
from app.core.unit_of_work import uow
from app.modules.events.rendez_vous.events import RdvConfirmed, ConfirmedRdvChanged, RdvDeleted, RdvTaken, \
    RdvCancelled
from app.celery import app as celery
from app.modules.events.rendez_vous.models import RendezVous


@event_bus.async_handler(events=RdvConfirmed)
def send_confirmed_rdv_mail(e: RdvConfirmed):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send(to=patient.email, template="confirmed_rdv_email.html",
                       data={
                           "patient": {"firstname": patient.firstname, "lastname": patient.lastname},
                           "doctor": {"firstname": doctor.firstname, "lastname": doctor.lastname},
                           "rdv": {"start": e.rdv.period.start}
                       })


@event_bus.async_handler(events=ConfirmedRdvChanged)
def send_start_changed_confirmed_rdv_mail(e: ConfirmedRdvChanged):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send(to=patient.email, template="confirmed_rdv_changed.html", data={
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


@event_bus.async_handler(events=RdvDeleted)
def send_deleted_rdv_mail(e: RdvDeleted):
    if e.rdv.confirm is True:
        email_service.send(to=e.patient.email, template="deleted_rdv_email.html", data={
            "patient": {
                "firstname": e.patient.firstname,
                "lastname": e.patient.lastname
            }, "doctor": {
                "firstname": e.doctor.firstname,
                "lastname": e.doctor.lastname
            },
            "rdv_start": e.rdv.period.start,
            "reason": e.reason
        })

@event_bus.async_handler(events=RdvCancelled)
def send_rdv_cancelled_mail(e: RdvCancelled):
    if e.rdv.confirm is True:
        email_service.send(to=e.doctor.email, template="cancelled_rdv_email.html", data={
            "patient": {
                "firstname": e.patient.firstname,
                "lastname": e.patient.lastname
            },
            "rdv_start": e.rdv.period.start,
            "reason": e.reason
        })

@event_bus.async_handler(events=RdvTaken)
async def notification_rdv_taken(e: RdvTaken):
    await sio.emit("new_rdv", {**RendezVousOutput.serialize(e.rdv).dict(),
                               "start": e.rdv.period.start.isoformat(),
                               "end": e.rdv.period.end.isoformat()} , room=e.doctor.id)

@event_bus.async_handler(events=RdvCancelled)
async def notification_rdv_cancelled(e: RdvCancelled):
    await sio.emit("cancelled_rdv", {**RendezVousOutput.serialize(e.rdv).dict(), "reason": e.reason,
                                     "start": e.rdv.period.start.isoformat(),
                                     "end": e.rdv.period.end.isoformat()}, room=e.doctor.id)


@celery.task()
def send_reminder_email():
    tomorrow = datetime.now(tz=timezone.utc) + timedelta(days=1)
    rdv_list: List[RendezVous] = uow.event.rendez_vous.get_all(start=tomorrow, end=tomorrow + timedelta(days=1), confirm=True)
    for rdv in rdv_list:
        email_service.send(to=rdv.patient.email, template="reminder_rdv_email.html", data={
            "patient": {
                "firstname": rdv.patient.firstname,
                "lastname": rdv.patient.lastname,
            },
            "doctor": {
                "firstname": rdv.doctor.firstname,
                "lastname": rdv.doctor.lastname,
            },
            "rdv_start": rdv.period.start
        })