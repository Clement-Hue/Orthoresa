from Ortho_panel.models import Absence, DefaultHoraire
from users.models import User
from .utils import timedelta_to_minutes, time_to_string, time_to_datetime
from datetime import timedelta, datetime
from .querysets import liste_events
from pytz import timezone


def check_overlap_event(*,
                   liste_event: dict, 
                   annee: int,
                   mois: int,
                   jour: int,
                   heure: datetime,
                   patient_rdv_duration:int
                   ) -> datetime:
    """
    Parcour toutes les absences et rendez-vous et décale l'heure si celle-ci chevauche
    une absence ou un rendez-vous
    """
    for event in liste_event:
        # met les heures des absences au timezone de France et enlève l'offset de 1h
        event['debut'] = event['debut'].astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        event['fin'] = event['fin'].astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        if event['debut'] - timedelta(minutes=patient_rdv_duration) < heure < event['fin']:
            heure = event['fin']
    return heure
    

def liste_horaire(*,
                    ortho:User,
                    ortho_horaire: DefaultHoraire,
                    rdv_duration:int,
                    annee:int,
                    mois:int,
                    jour:int
                    ) -> list():
    """
    Créer la liste des heures disponibles en fonctionn du début et fin de journée, de la durée
    de la pause du midi, et des absences ou rendez-vous présent pour un jour et une ortho donnée
    :return: liste d'horaire disponible pour un rendez-vous
    """
    liste_heure = list()
    patient_rdv_duration = timedelta_to_minutes(rdv_duration)
    # On convertie tout en datetime car c'est plus simple
    debut_jour = time_to_datetime(ortho_horaire.debut_jour,annee,mois,jour)
    fin_jour = time_to_datetime(ortho_horaire.fin_jour,annee,mois,jour)
    debut_pause_midi = time_to_datetime(ortho_horaire.debutPause_midi, annee,mois,jour)
    fin_pause_midi = time_to_datetime(ortho_horaire.finPause_midi,annee,mois,jour)

    liste_RdvAbs = liste_events(ortho=ortho,annee=annee,mois=mois,jour=jour)

    heure = debut_jour
    while heure <= fin_jour - timedelta(minutes= patient_rdv_duration):
        heure = check_overlap_event(liste_event=liste_RdvAbs ,annee=annee,mois=mois,jour=jour,heure=heure,patient_rdv_duration=patient_rdv_duration)
        if debut_pause_midi - timedelta(minutes=patient_rdv_duration) < heure < fin_pause_midi:
            heure = fin_pause_midi
        if heure <= fin_jour - timedelta(minutes= patient_rdv_duration):
            liste_heure.append(time_to_string(heure))
            
        heure = heure + timedelta(minutes=patient_rdv_duration)
    return liste_heure
            