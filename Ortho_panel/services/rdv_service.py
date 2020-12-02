from datetime import timedelta

from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.models import Rendez_vous, Absence
from Ortho_panel.models.querysets import overlapping
from Ortho_panel.services.tasks import send_rdv_email, send_rdv_change_email, send_rdv_deleted_email
from users.models import User


def create_rdv(*,
               debut,
               fin,
               confirme: bool,
               commentaire: str,
               patient: User,
               ortho: User,
               pris_par: str
               ) -> Rendez_vous:
    """
    Vérifie si le rendez-vous créer ne chevauche pas d'événement et envoie un mail
    si ce rendez-vous et confirmé
    """
    if overlapping(Rendez_vous, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Un rendez-vous est déjà présent à cette heure'})
    if overlapping(Absence, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Une absence est déjà présente à cette heure'})
    rendez_vous = Rendez_vous.objects.create(debut=debut, fin=fin, confirme=confirme,
                                             commentaire=commentaire, patient=patient,
                                             pris_par=pris_par)
    if confirme is True:
        send_rdv_email.delay(rendez_vous.id)
    return rendez_vous


def update_rdv(*,
               debut,
               fin,
               confirme: bool,
               commentaire: str,
               ortho: User,
               raison='',
               rendez_vous: Rendez_vous
               ) -> Rendez_vous:
    """
    Vérfiie si les modifications sont valides et envoie un mail si le rendez-vous n'était pas confirmé
    et le devient ou si il était confirmé et sa date de début à changé
    """
    if rendez_vous.confirme is True and confirme is False:
        raise ValidationError('On ne peut déconfirmer un rendez-vous')
    if overlapping(Absence, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Une absence est déjà présente à cette heure'})
    if overlapping(Rendez_vous, debut, fin, ortho, rendez_vous):
        raise ValidationError(
            {'date': 'Un rendez-vous est déjà présent à cette heure'})
    # on récupére l'ancienne date avant de mettre à jour
    date_ancien_rdv = rendez_vous.debut
    # on récupére l'état du rendez-vous avant de mettre à jour
    was_confirmed = rendez_vous.confirme
    rendez_vous.fin = fin
    rendez_vous.debut = debut
    rendez_vous.commentaire = commentaire
    rendez_vous.confirme = confirme
    rendez_vous.save()
    # on envoie le mail une fois la mise à jour en bdd faite
    send_rdv_change_email.delay(rdv_id=rendez_vous.id, was_confirmed=was_confirmed,
                                date_ancien_rdv=date_ancien_rdv, raison=raison)
    return rendez_vous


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
    send_rdv_deleted_email.delay(
        rdv_id=rdv_id, ortho_id=ortho.id, raison=raison)
    return


@transaction.atomic
def renew_rdv(*,
              ortho: User,
              rendez_vous: Rendez_vous,
              nbRenew: int
              ) -> Rendez_vous:
    listRdv = []
    for i in range(nbRenew):
        listRdv.append(create_rdv(debut=rendez_vous.debut + timedelta(weeks=i + 1),
                                  fin=rendez_vous.fin + timedelta(weeks=i + 1),
                                  commentaire='', confirme=False, patient=rendez_vous.patient,
                                  ortho=ortho,
                                  pris_par=Rendez_vous.Role.ORTHO))
    return listRdv
