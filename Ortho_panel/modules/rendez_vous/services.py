from .tasks import send_rdvSupprime_email
from users.models import User


def supprime_rdv(*,
                 rdv_id: int,
                 ortho: User,
                 raison=''
                 ):
    """
    L'envoie de mail et la suppression ce font de manière asyncrhone via celery.
    Si une erreur s'est produite durant l'envoie de mail, le rendez-vous ne sera pas
    supprimé, tout du moins aux premiers essaie.
    """
    send_rdvSupprime_email.delay(
        rdv_id=rdv_id, ortho_id=ortho.id, raison=raison)
    return