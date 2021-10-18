from datetime import timedelta, time

from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.rendez_vous.models import RendezVous
from .tasks import send_rdv_email, send_rdv_change_email, send_rdv_supprime_email
from users.models import User
from ..patient.models import Patient
from ...shared.services import renew_event


def add_rdv(debut, fin, confirme: bool, commentaire: str, patient: Patient,
            pris_par: str) -> RendezVous:
    rdv = RendezVous(debut=debut, fin=fin, confirme=confirme, commentaire=commentaire,
                     patient=patient, pris_par=pris_par)
    rdv.clean_and_insert()
    if confirme is True:
        send_rdv_email.delay(rdv.id)
    return rdv


def update_rdv(rdv: RendezVous, debut: time, fin: time, confirme: bool, commentaire: str, raison=''):
    if rdv.confirme is True and confirme is False:
        raise ValidationError('On ne peut déconfirmer un rendez-vous', code='unconfirmed')
    date_ancien_rdv = rdv.debut
    was_confirmed = rdv.confirme
    rdv.debut = debut
    rdv.fin = fin
    rdv.confirme = confirme
    rdv.commentaire = commentaire
    rdv.clean_and_save()
    send_rdv_change_email.delay(rdv_id=rdv.id, was_confirmed=was_confirmed,
                                date_ancien_rdv=date_ancien_rdv, raison=raison)


@renew_event
def renew_rdv(event: RendezVous, time: int) -> RendezVous:
    return add_rdv(debut=event.debut + timedelta(weeks=time + 1),
                   fin=event.fin + timedelta(weeks=time + 1),
                   confirme=False,
                   commentaire='', patient=event.patient, pris_par=RendezVous.Role.ORTHO)


def delete_rdv(rdv: RendezVous, ortho: User, raison=''):
    send_rdv_supprime_email.delay( rdv_id=rdv.id, ortho_id=ortho.id, raison=raison)
