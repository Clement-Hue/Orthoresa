from app.tasks.celery import app as celery
from app.core.email import email_service
from app.core.globals import db
from app.modules.events.rendez_vous.models import RendezVous
from app.core.unit_of_work import uow
from datetime import datetime, timezone, timedelta
from typing import List

@celery.task()
def send_reminder_email_task():
    with db.session_ctx():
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
