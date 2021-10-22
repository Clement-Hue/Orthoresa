from datetime import datetime, timezone

import pytz
from pytz import timezone


def time_to_seconds(time_object):
    """
    Convertie un objet datetime.time en nombre de seconde total
    :param time_object: datetime.time object
    :return: time object en seconde 
    """
    return int(time_object.hour) * 3600 + int(time_object.minute) * 60 + int(time_object.second) 



def seconds_to_time(total_secondes):
    """
    Convertie un total de seconde en objet datetime.time
    :param total_secondes: nombre de seconde total
    :return: objet time
    """
    return datetime.fromtimestamp(total_secondes).time()


def seconds_to_string(total_secondes):
    """
    Convertie un total de seconde en chaine de caractère formaté
    :param total_secondes: nombre de seconde total
    :return:  chaine de caractère formaté en heure:minute:seconde dans le timezone de la France
    """
    return datetime.fromtimestamp(total_secondes).strftime("%H:%M:%S")

def time_to_string(time_object):
    return time_object.strftime("%H:%M:%S")

def date_with_timezone(annee,mois,jour):
    """
    Créer à partir d'une année,mois et jour un objet datetime avec le timezone de France
    :param annee: annee du datetime
    :param mois: mois du datetime
    :param jour: jour du datetime
    :return: datetime objet dans le timezone de France
    """
    return  datetime(year=annee,month=mois,day=jour,tzinfo=timezone('Europe/Paris'))



def time_to_datetime(time_object,annee,mois,jour):
    """
    Convertie un total de seconde en datetime en spécifiant une date
    :param total_secondes: total de seconde à convertir
    :param annee: annee de l'objet datetime 
    :param mois: mois de l'objet datetime 
    :param jour: jour de l'objet datetime 
    :return: objet datetime avec heure déduit des secondes et date déduit de l'année, mois et jour
    passé en paramètre
    """
    return  pytz.timezone("Europe/Paris").localize(datetime(
                    year=annee,
                    month=mois,
                    day=jour,
                    hour=time_object.hour,
                    minute=time_object.minute,
                    second=time_object.second,
                    )).astimezone(pytz.UTC)


def seconds_to_datetime(total_secondes,annee,mois,jour):
    """
    Convertie un total de seconde en datetime en spécifiant une date
    :param total_secondes: total de seconde à convertir
    :param annee: annee de l'objet datetime 
    :param mois: mois de l'objet datetime 
    :param jour: jour de l'objet datetime 
    :return: objet datetime avec heure déduit des secondes et date déduit de l'année, mois et jour
    passé en paramètre
    """
    time_object = seconds_to_time(total_secondes)
    return  datetime(
                    year=annee,
                    month=mois,
                    day=jour,
                    hour=time_object.hour,
                    minute=time_object.minute,
                    second=time_object.second,
                    tzinfo=timezone('Europe/Paris'))


def timedelta_to_minutes(timedelta):
    """
    Convertie un timedelta en nombre de minute
    :param timedleta
    :return: nombre de minutes
    """
    return timedelta.seconds // 60 