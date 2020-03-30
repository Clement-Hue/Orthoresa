from celery import  task
from .models import Rendez_vous
from .emails import (RendezVousRappelEmail, RendezVousEmail)
from datetime import datetime, timedelta
from pytz import timezone
from smtplib import SMTPException

@task(autoretry_for=(SMTPException,))
def send_rdv_email(rdv_id):
    rdv = Rendez_vous.objects.select_related("patient").get(pk=rdv_id)
    context = {
    "patient": rdv.patient,
    "ortho": rdv.patient.Patient.ortho,
    "date_rdv": rdv.debut
    }
    RendezVousEmail(context=context).send(to=[rdv.patient.email]) 
    return None


@task
def rappel_email():
    today = datetime.now(tz=timezone('Europe/Paris')).replace(hour=0,minute=0)
    tomorrow = today + timedelta(days=1) 
    queryset = Rendez_vous.objects.filter(debut__gte=tomorrow,debut__lte=tomorrow+timedelta(days=1),confirme=True)
    for rdv in queryset:
        send_rappelRdv_email.delay(rdv.id)
    return None


@task(autoretry_for=(SMTPException,))
def send_rappelRdv_email(rdv_id):
    rdv = Rendez_vous.objects.select_related("patient").get(pk=rdv_id)
    context = {
    "patient": rdv.patient,
    "ortho": rdv.patient.Patient.ortho,
    "date_rdv": rdv.debut
    }
    RendezVousRappelEmail(context=context).send(to=[rdv.patient.email])
    return None

