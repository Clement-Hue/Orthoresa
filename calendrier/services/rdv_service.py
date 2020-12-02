from datetime import timedelta, datetime

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from pytz import timezone
from rest_framework.exceptions import ValidationError

from Ortho_panel.consumers import RDV_CANCELED, RDV_CREATED
from Ortho_panel.models.rendez_vous import Rendez_vous
from Ortho_panel.services.rdv_service import create_rdv
from calendrier.services.tasks import send_rdv_canceled_email
from users.models.user import User


def prise_de_rdv(*,
                 ortho: User,
                 patient: User,
                 rdv_duration: timedelta,
                 debut: datetime
                 ) -> Rendez_vous:
    """
    Créer un rendez-vous non confirmé, lorsque le patient choisit une heure dans le calendrier,
    et la date de fin est calculé à partir
    de la durée de rendez-vous du patient
    :param rdv_duration: durée de rendez-vous d'un patient donné
    :return: rendez-vous créé mais non confirmé
    """
    fin = debut + rdv_duration
    rendez_vous = create_rdv(ortho=ortho, patient=patient, debut=debut,
                             fin=fin, confirme=False, commentaire="",
                             pris_par=Rendez_vous.Role.PATIENT)

    # notification à l'ortho que le patient a pris un rendez-vous
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CREATED,
            "id": rendez_vous.id,
            "debut": str(rendez_vous.debut),
            "fin": str(rendez_vous.fin),
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "prisPar": rendez_vous.pris_par
        }
    )
    return rendez_vous


def cancel_rdv(*,
               rendez_vous: Rendez_vous,
               raison=''
               ):
    """
    Annule un rendez-vous pris par un patient
    """
    if rendez_vous.confirme is True and (
            datetime.now(tz=timezone("Europe/Paris")) + timedelta(days=2)) > rendez_vous.debut:
        raise ValidationError({"annulation": "Vous ne pouvez annuler un rendez-vous confirmé par "
                                             "votre orthophoniste moins de 48h avant. Veuillez "
                                             "contacter directement votre orthophoniste."})

    # notification à l'ortho que le patient a annulé un rendez-vous
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        rendez_vous.patient.Patient.ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CANCELED,
            "id": rendez_vous.id,
            "debut": str(rendez_vous.debut),
            "confirme": rendez_vous.confirme,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "raison": raison
        }
    )
    send_rdv_canceled_email.delay(rdv_id=rendez_vous.id, raison=raison)
