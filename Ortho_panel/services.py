from datetime import timedelta, datetime
from typing import List

from django.core.exceptions import ValidationError
from django.db import transaction

from users.models import User, PatientDetails
from users.services import create_patient
from Ortho_panel.modules.patient.tasks import send_create_patient_email, send_activation_email
from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.shared.querysets import overlapping
from .modules.rendez_vous.tasks import (send_rdv_email, send_rdv_change_email)
from Ortho_panel.shared.utils import generate_password


def active_patient(*,
                   ortho: User,
                   patient: User,
                   ) -> User:
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active")
    patient.is_active = True
    patient.save()
    send_activation_email.delay(patient_id=patient.id, ortho_id=ortho.id)
    return patient


def supprime_patient(*,
                     patient: User
                     ) -> None:
    patient.delete()
    return


@transaction.atomic
def ajout_patient(*,
                  email: str,
                  nom: str,
                  prenom: str,
                  numero_tel: str,
                  ortho: User,
                  ) -> User:
    password = generate_password()
    patient = create_patient(self_inscription=False, email=email, nom=nom, prenom=prenom,
                             numero_tel=numero_tel, ortho=ortho, password=password, is_active=True)
    send_create_patient_email.delay(
        patient_id=patient.id, ortho_id=ortho.id, password=password)
    return patient


def update_patient(*,
                   patient: PatientDetails,
                   rdv_duration=None,
                   pseudo=None
                   ) -> PatientDetails:
    durations = [
        timedelta(minutes=15),
        RendezVous.DUREE_RDV_DEFAULT,
        timedelta(minutes=45),
        timedelta(minutes=60),
        timedelta(hours=1, minutes=15),
        timedelta(hours=1, minutes=30),
        timedelta(hours=1, minutes=45),
        timedelta(hours=2)
    ]
    if pseudo is not None:
        patient.pseudo = pseudo
    if rdv_duration is not None:
        if rdv_duration not in durations:
            raise ValidationError({"rdv_duration": "Durée invalide"})
        patient.rdv_duration = rdv_duration
    patient.save()
    return patient


def create_absence(*,
                   debut: datetime,
                   fin: datetime,
                   raison: str,
                   ortho: User
                   ) -> Absence:
    if overlapping(RendezVous, debut, fin, ortho):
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
    if overlapping(RendezVous, debut, fin, ortho):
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


@transaction.atomic
def renew_absence(*,
                  ortho: User,
                  absence: Absence,
                  nb_renew: int
                  ) -> List[Absence]:

    list_abs = []
    for i in range(nb_renew):
        list_abs.append(create_absence(debut=absence.debut + timedelta(weeks=i+1), fin=absence.fin + timedelta(weeks=i+1),
                                      raison=absence.raison, ortho=ortho))
    return list_abs


def create_rendezVous(*,
                      debut,
                      fin,
                      confirme: bool,
                      commentaire: str,
                      patient: User,
                      ortho: User,
                      pris_par: str
                      ) -> RendezVous:
    """
    Vérifie si le rendez-vous créer ne chevauche pas d'événement et envoie un mail
    si ce rendez-vous et confirmé
    """
    if overlapping(RendezVous, debut, fin, ortho):
        raise ValidationError(message= 'Un rendez-vous est déjà présent à cette heure', code='overlap')
    if overlapping(Absence, debut, fin, ortho):
        raise ValidationError(message= 'Une absence est déjà présente à cette heure', code='overlap')
    rendez_vous = RendezVous.objects.create(debut=debut, fin=fin, confirme=confirme,
                                            commentaire=commentaire, patient=patient, pris_par=pris_par)
    if confirme is True:
        send_rdv_email.delay(rendez_vous.id)
    return rendez_vous


def update_rendezVous(*,
                      debut,
                      fin,
                      confirme: bool,
                      commentaire: str,
                      ortho: User,
                      raison='',
                      rendez_vous: RendezVous
                      ) -> RendezVous:
    """
    Vérfiie si les modifications sont valides et envoie un mail si le rendez-vous n'était pas confirmé
    et le devient ou si il était confirmé et sa date de début à changé
    """
    if rendez_vous.confirme is True and confirme is False:
        raise ValidationError('On ne peut déconfirmer un rendez-vous')
    if overlapping(Absence, debut, fin, ortho):
        raise ValidationError(
            {'date': 'Une absence est déjà présente à cette heure'})
    if overlapping(RendezVous, debut, fin, ortho, rendez_vous):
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


