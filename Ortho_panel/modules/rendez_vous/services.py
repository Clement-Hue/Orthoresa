from datetime import timedelta

from django.db import transaction

from .models import RendezVous
from .serializers import RdvSerializer
from .tasks import send_rdv_supprime_email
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
    send_rdv_supprime_email.delay(
        rdv_id=rdv_id, ortho_id=ortho.id, raison=raison)


@transaction.atomic
def renew_rdv(rdv: RendezVous, ortho: User, nb_renew: int):
    list_rdv = []
    for i in range(nb_renew):
        serializer = RdvSerializer(data={
            "debut": rdv.debut + timedelta(weeks=i + 1),
            "fin": rdv.fin + timedelta(weeks=i + 1),
            "commentaire": '', "confirme": False, "patient": rdv.patient.id,
            "ortho": ortho.id,
            "pris_par": RendezVous.Role.ORTHO
        })
        serializer.is_valid(raise_exception=True)
        serializer.save()
        list_rdv.append(serializer.data)
    return list_rdv
