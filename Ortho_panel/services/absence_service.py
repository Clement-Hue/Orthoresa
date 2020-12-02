from datetime import timedelta, datetime

from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.models.absence import Absence
from Ortho_panel.models.querysets import overlapping
from Ortho_panel.models.rendez_vous import Rendez_vous
from users.models.user import User


def create_absence(*,
                   debut: datetime,
                   fin: datetime,
                   raison: str,
                   ortho: User
                   ) -> Absence:
    if overlapping(Rendez_vous, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Un rendez-vous est déjà présent à cette date'})
    if overlapping(Absence, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Une absence est déjà présente à cette date'})
    absence = Absence.objects.create(
        debut=debut, fin=fin, ortho=ortho, raison=raison)
    return absence


def update_absence(*,
                   debut: datetime,
                   fin: datetime,
                   raison: str,
                   ortho: User,
                   absence: Absence
                   ) -> Absence:
    if overlapping(Rendez_vous, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Un rendez-vous est déjà présent à cette date'})
    if overlapping(Absence, debut, fin, ortho, absence):
        raise ValidationError(
            {'date': 'Une absence est déjà présente à cette date'})
    absence.debut = debut
    absence.fin = fin
    absence.raison = raison
    absence.save()
    return absence


def supprime_absence(*,
                     absence: Absence
                     ):
    absence.delete()
    return


@transaction.atomic
def renew_absence(*,
                  ortho: User,
                  absence: Absence,
                  nbRenew: int
                  ) -> Absence:
    listAbs = []
    for i in range(nbRenew):
        listAbs.append(create_absence(debut=absence.debut + timedelta(weeks=i + 1),
                                      fin=absence.fin + timedelta(weeks=i + 1),
                                      raison=absence.raison, ortho=ortho))
    return listAbs
