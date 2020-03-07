from celery import  task
from .models import Rendez_vous
from .emails import RendezVousRappelEmail 
from datetime import datetime, timedelta
from pytz import timezone

@task
def rappel_email():
    today = datetime.now(tz=timezone('Europe/Paris')).replace(hour=0,minute=0)
    tomorrow = today + timedelta(days=1) 
    queryset = Rendez_vous.objects.filter(debut__gte=tomorrow,debut__lte=tomorrow+timedelta(days=1),confirme=True)
    for rdv in queryset:
        send_rdv_mail.delay(rdv.id)
    return None


@task
def send_rdv_mail(rdv_id):
    rdv = Rendez_vous.objects.get(pk=rdv_id)
    context = {
    "patient": rdv.patient,
    "ortho": rdv.patient.Patient.ortho,
    "date_rdv": rdv.debut
    }
    RendezVousRappelEmail(context=context).send(to=[rdv.patient.email])
    return None

