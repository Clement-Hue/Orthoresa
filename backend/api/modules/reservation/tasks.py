from smtplib import SMTPException

from celery import shared_task

from api.modules.event.rendez_vous.emails import RendezVousCanceled
from api.modules.event.rendez_vous.models import RendezVous


@shared_task(autoretry_for=(SMTPException, RendezVous.DoesNotExist,))
def send_rdv_cancel_email(rdv_id, raison):
    rdv = RendezVous.objects.select_related("patient__details__ortho").get(
        pk=rdv_id)
    context = {
        "patient": rdv.patient,
        "date_rdv": rdv.debut,
        "raison": raison
    }
    if rdv.confirme is True:
        RendezVousCanceled(context=context).send(
            to=[rdv.patient.details.ortho.email])
    rdv.delete()
