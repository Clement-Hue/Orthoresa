from django.db import transaction
from django.core.exceptions import ValidationError 
from users.models import User,Patient
from .models import Absence, Rendez_vous, ParametreOrtho, HoraireJour
from .querysets import overlapping
from users.emails import ActivationEmail
from .emails import RendezVousEmail, RendezVousChangeEmail,RendezVousSupprime, CreatePatientEmail
from datetime import timedelta,datetime, time
from users.services import create_patient
from .utils import generate_password



def active_patient(*,
                    ortho: User,
                    patient: User,
                    ) -> User:
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active")
    patient.is_active = True
    patient.save()
    context = {
        "patient": patient,
        "ortho": ortho
    }
    ActivationEmail(context=context).send(to=[patient.email])
    return patient

def supprime_patient(*,
                    ortho: User,
                    patient: User
                    ) -> User:
    patient.delete()
    return ortho
    
@transaction.atomic
def ajout_patient(*,
                    email: str,
                    nom: str,
                    prenom:str,
                    numero_tel:str,
                    ortho:User,
                    ) -> User:
    password = generate_password()
    patient = create_patient(self_inscription=False,email=email,nom=nom,prenom=prenom,
            numero_tel=numero_tel,ortho=ortho, password=password,is_active=True)
    context = {
        "ortho":ortho,
        "patient":patient,
        "email_patient":email,
        "password": password
    }
    CreatePatientEmail(context=context).send(to=[email])
    return patient 


def change_rdv_duration(*,
                        patient:Patient,
                        rdv_duration:timedelta
                        ) -> Patient :
    durations = [
        timedelta(minutes=15),
        Rendez_vous.DUREE_RDV_DEFAULT,
        timedelta(minutes=45),
        timedelta(minutes=60),
        timedelta(hours=1, minutes=15),
        timedelta(hours=1, minutes=30),
        timedelta(hours=1, minutes=45),
        timedelta(hours=2)
    ]
    if  rdv_duration not in durations:
        raise ValidationError({"rdv_duration":"Durée invalide"})
    patient.rdv_duration = rdv_duration
    patient.save()
    return patient
    

def create_absence(*,
                    debut: datetime,
                    fin: datetime,
                    raison:str,
                    ortho: User
                    ) -> Absence:
    if overlapping(Rendez_vous,debut,fin,ortho):
        raise ValidationError({'date':'Un rendez-vous est déjà présent à cette date'})
    if overlapping(Absence,debut,fin,ortho):
        raise ValidationError({'date':'Une absence est déjà présente à cette date'})
    absence = Absence.objects.create(debut=debut,fin=fin,ortho=ortho,raison=raison)
    return absence 

def update_absence(*,
                    debut: datetime,
                    fin: datetime,
                    raison:str,
                    ortho:User,
                    absence: Absence 
                    ) -> Absence:
    if overlapping(Rendez_vous,debut,fin,ortho):
        raise ValidationError({'date':'Un rendez-vous est déjà présent à cette date'})
    if overlapping(Absence,debut,fin,ortho,absence):
        raise ValidationError({'date':'Une absence est déjà présente à cette date'})
    absence.debut = debut
    absence.fin = fin 
    absence.raison = raison
    absence.save()
    return absence 


def supprime_absence(*,
                    absence: Absence 
                    ) :
    absence.delete()
    return 

def create_rendezVous(*,
                        debut,
                        fin,
                        confirme:bool,
                        commentaire:str,
                        patient: User,
                        ortho: User,
                        pris_par: str
                        ) -> Rendez_vous:
    if overlapping(Rendez_vous,debut,fin,ortho):
        raise ValidationError({'date':'Un rendez-vous est déjà présent à cette heure'})
    if overlapping(Absence,debut,fin,ortho):
        raise ValidationError({'date':'Une absence est déjà présente à cette heure'})
    rendez_vous = Rendez_vous.objects.create(debut=debut,fin=fin,confirme=confirme,
        commentaire=commentaire,patient=patient,pris_par=pris_par)
    if confirme is True:
        context = {
        "patient": patient,
        "ortho": ortho,
        "date_rdv": rendez_vous.debut
        }
        RendezVousEmail(context=context).send(to=[patient.email])
    return rendez_vous

def update_rendezVous(*,
                        debut,
                        fin,
                        confirme:bool,
                        commentaire:str,
                        ortho:User,
                        rendez_vous: Rendez_vous
                        ) -> Rendez_vous:
    if rendez_vous.confirme is True and confirme is False:
        raise ValidationError('On ne peut déconfirmer un rendez-vous')
    if overlapping(Absence,debut,fin,ortho):
        raise ValidationError({'date':'Une absence est déjà présente à cette heure'})
    if overlapping(Rendez_vous,debut,fin,ortho,rendez_vous):
        raise ValidationError({'date':'Un rendez-vous est déjà présent à cette heure'})
    context = {
    "ortho": ortho,
    "patient": rendez_vous.patient,
    "date_rdv": debut,
    "date_ancien_rdv": rendez_vous.debut 
    }
    if rendez_vous.confirme is False and confirme is True: # vérifie si le rdv n'était pas confirmé
        RendezVousEmail(context=context).send(to=[rendez_vous.patient.email])
    elif rendez_vous.confirme is True and rendez_vous.debut != debut:  # vérifie si la date de début à changé
        RendezVousChangeEmail(context=context).send(to=[rendez_vous.patient.email])
    rendez_vous.fin = fin
    rendez_vous.debut = debut
    rendez_vous.commentaire = commentaire
    rendez_vous.confirme = confirme
    rendez_vous.save()
    return rendez_vous


def supprime_rendezVous(*,
                        rendez_vous: Rendez_vous,
                        ortho: User
                        ): 
    rendez_vous.delete()
    if rendez_vous.confirme is True or rendez_vous.pris_par == Rendez_vous.Role.PATIENT: # Si le rdv était confirmé, on envoie un mail pour prévenir le patient, ou si le patient a pris le rdv.
        context = {
            "ortho": ortho,
            "patient": rendez_vous.patient,
            "date_rdv": rendez_vous.debut,
        }
        RendezVousSupprime(context=context).send(to=[rendez_vous.patient.email])
    return

@transaction.atomic
def update_parametre(*,
                    parametre: ParametreOrtho,
                    nb_semaineOuverte_rdv: int,
                    lundi: HoraireJour, 
                    mardi: HoraireJour, 
                    mercredi: HoraireJour,
                    jeudi: HoraireJour, 
                    vendredi: HoraireJour, 
                    samedi: HoraireJour,
                    ) -> ParametreOrtho:
    parametre.nb_semaineOuverte_rdv = nb_semaineOuverte_rdv
    for key,value in lundi.items():
        setattr(parametre.lundi,key,value)
    for key,value in mardi.items():
        setattr(parametre.mardi,key,value)
    for key,value in mercredi.items():
        setattr(parametre.mercredi,key,value)
    for key,value in jeudi.items():
        setattr(parametre.jeudi,key,value)
    for key,value in vendredi.items():
        setattr(parametre.vendredi,key,value)
    for key,value in samedi.items():
        setattr(parametre.samedi,key,value)
    parametre.lundi.save()
    parametre.mardi.save()
    parametre.mercredi.save()
    parametre.jeudi.save()
    parametre.vendredi.save()
    parametre.samedi.save()
    parametre.save()
    return parametre