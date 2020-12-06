from datetime import timedelta, datetime
from typing import List

from django.db import transaction

from Ortho_panel.models import Rendez_vous
from Ortho_panel.models.absence import Absence
from users.models.user import User


def create_absence(*,
                   debut: datetime,
                   fin: datetime,
                   raison: str,
                   ortho: User
                   ) -> Absence:
    Rendez_vous.objects.overlapping_validation(debut=debut, fin=fin,
                                               ortho=ortho)
    Absence.objects.overlapping_validation(debut=debut, fin=fin, ortho=ortho)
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
    Rendez_vous.objects.overlapping_validation(event=absence, debut=debut
                                               , fin=fin, ortho=ortho)
    Absence.objects.overlapping_validation(event=absence, debut=debut, fin=fin,
                                           ortho=ortho)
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
                  nb_renew: int
                  ) -> List[Absence]:
    list_abs = []
    for i in range(nb_renew):
        list_abs.append(
            create_absence(debut=absence.debut + timedelta(weeks=i + 1),
                           fin=absence.fin + timedelta(weeks=i + 1),
                           raison=absence.raison, ortho=ortho))
    return list_abs
