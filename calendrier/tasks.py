from smtplib import SMTPException

from celery import shared_task

from Ortho_panel.models.rendez_vous import Rendez_vous
from calendrier.services.emails import RendezVousCanceled


@shared_task(autoretry_for=(SMTPException, Rendez_vous.DoesNotExist,))
def send_rdv_canceled_email(rdv_id, raison):
    rdv = Rendez_vous.objects.select_related("patient__Patient__ortho").get(
        pk=rdv_id)
    context = {
        "patient": rdv.patient,
        "date_rdv": rdv.debut,
        "raison": raison
    }
    if rdv.confirme is True:
        RendezVousCanceled(context=context).send(
            to=[rdv.patient.Patient.ortho.email])
    rdv.delete()
