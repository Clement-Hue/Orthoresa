from datetime import datetime, timezone, timedelta
from typing import List

from fast_alchemy.event_bus import local_event_bus
from fastapi.encoders import jsonable_encoder

from app.api.endpoints.events.rendez_vous.schemas import RendezVousOutput, CancelledRendezVousOutput
from app.api.sockets import sio
from app.core.email import email_service
from app.core.unit_of_work import uow
from app.modules.events.rendez_vous.events import RdvConfirmed, ConfirmedRdvChanged, RdvDeleted, RdvTaken, \
    RdvCancelled
from app.celery import app as celery
from app.modules.events.rendez_vous.models import RendezVous


@local_event_bus.async_handler(RdvConfirmed)
def send_confirmed_rdv_mail(e: RdvConfirmed):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send_and_save(from_user=doctor, to_user=patient, template="confirmed_rdv_email.html",
                       data={
                           "patient": {"firstname": patient.firstname, "lastname": patient.lastname},
                           "doctor": {"firstname": doctor.firstname, "lastname": doctor.lastname},
                           "rdv": {"start": e.rdv.period.start}
                       })


@local_event_bus.async_handler(ConfirmedRdvChanged)
def send_start_changed_confirmed_rdv_mail(e: ConfirmedRdvChanged):
    patient = e.rdv.patient
    doctor = e.rdv.doctor
    email_service.send_and_save(from_user=doctor, to_user=patient, template="confirmed_rdv_changed.html", data={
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


@local_event_bus.async_handler(RdvDeleted)
def send_deleted_rdv_mail(e: RdvDeleted):
    if e.rdv.confirm is True:
        email_service.send_and_save(from_user=e.doctor, to_user=e.patient, template="deleted_rdv_email.html", data={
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


@local_event_bus.async_handler(RdvCancelled)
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


@local_event_bus.async_handler(RdvTaken)
async def notification_rdv_taken(e: RdvTaken):
    await sio.emit("new_rdv", jsonable_encoder(RendezVousOutput.serialize(e.rdv)), room=e.doctor.id)


@local_event_bus.async_handler(RdvCancelled)
async def notification_rdv_cancelled(e: RdvCancelled):
    data = CancelledRendezVousOutput.serialize(e.rdv)
    data.reason = e.reason
    await sio.emit("cancelled_rdv", jsonable_encoder(data), room=e.doctor.id)


@celery.task()
def send_reminder_email_task():
    tomorrow = datetime.now(tz=timezone.utc) + timedelta(days=1)
    rdv_list: List[RendezVous] = uow.event.rendez_vous.get_all(start=tomorrow, end=tomorrow + timedelta(days=1),
                                                               confirm=True)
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
