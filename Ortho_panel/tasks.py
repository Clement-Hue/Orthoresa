from datetime import datetime, timedelta
from smtplib import SMTPException

from celery import shared_task
from pytz import timezone, utc

from Ortho_panel.models.rendez_vous import Rendez_vous
from Ortho_panel.services.emails import (RendezVousRappelEmail, RendezVousEmail,
                                         RendezVousSupprime,
                                         RendezVousChangeEmail)


@shared_task(autoretry_for=(SMTPException, Rendez_vous.DoesNotExist,))
def send_rdv_email(rdv_id):
    rdv = Rendez_vous.objects.select_related("patient__Patient__ortho").get(
        pk=rdv_id)
    context = {
        "patient": rdv.patient,
        "ortho": rdv.patient.Patient.ortho,
        "date_rdv": rdv.debut
    }
    RendezVousEmail(context=context).send(to=[rdv.patient.email])


@shared_task(autoretry_for=(SMTPException, Rendez_vous.DoesNotExist,))
def send_rdv_change_email(rdv_id, was_confirmed, date_ancien_rdv, raison):
    rdv = Rendez_vous.objects.select_related("patient__Patient__ortho").get(
        pk=rdv_id)
    date_ancien_rdv = datetime.strptime(date_ancien_rdv,
                                        '%Y-%m-%dT%H:%M:%SZ').replace(
        tzinfo=utc)  # on formate pour pouvoir comparer les 2 dates et date_ancien_rdv est un str
    context = {
        "patient": rdv.patient,
        "ortho": rdv.patient.Patient.ortho,
        "date_rdv": rdv.debut,
        "date_ancien_rdv": date_ancien_rdv,
        "raison": raison
    }
    if was_confirmed is False and rdv.confirme is True:  # vérifie si le rdv n'était pas confirmé
        RendezVousEmail(context=context).send(to=[rdv.patient.email])
    elif was_confirmed is True and date_ancien_rdv != rdv.debut:  # vérifie si la date de début à changé
        RendezVousChangeEmail(context=context).send(to=[rdv.patient.email])


@shared_task(autoretry_for=(SMTPException, Rendez_vous.DoesNotExist,))
def send_rdv_deleted_email(rdv_id, ortho_id, raison):
    rdv = Rendez_vous.objects.select_related("patient__Patient__ortho").get(
        pk=rdv_id,
        patient__Patient__ortho=ortho_id)
    context = {
        "patient": rdv.patient,
        "ortho": rdv.patient.Patient.ortho,
        "date_rdv": rdv.debut,
        "raison": raison
    }
    if rdv.confirme is True or rdv.pris_par == Rendez_vous.Role.PATIENT:  # Si le rdv était confirmé, on envoie un mail pour prévenir le patient, ou si le patient a pris le rdv.
        RendezVousSupprime(context=context).send(to=[rdv.patient.email])
    rdv.delete()


# -------------Periodic tasks----------------#

@shared_task
def rappel_email():
    today = datetime.now(tz=timezone('Europe/Paris')).replace(hour=0, minute=0)
    tomorrow = today + timedelta(days=1)
    queryset = Rendez_vous.objects.filter(debut__gte=tomorrow,
                                          debut__lte=tomorrow + timedelta(
                                              days=1), confirme=True)
    for rdv in queryset:
        send_rdv_rappel_email.delay(rdv.id)


@shared_task(autoretry_for=(SMTPException, Rendez_vous.DoesNotExist,))
def send_rdv_rappel_email(rdv_id):
    rdv = Rendez_vous.objects.select_related("patient__Patient__ortho").get(
        pk=rdv_id)
    context = {
        "patient": rdv.patient,
        "ortho": rdv.patient.Patient.ortho,
        "date_rdv": rdv.debut
    }
    RendezVousRappelEmail(context=context).send(to=[rdv.patient.email])
