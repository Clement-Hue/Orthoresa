from datetime import datetime, time, timedelta

from pytz import timezone


def time_to_seconds(time_object: time) -> int:
    """
    Convertie un objet datetime.time en nombre de seconde total
    :param time_object: datetime.time object
    :return: time object en seconde 
    """
    return int(time_object.hour) * 3600 + int(time_object.minute) * 60 + int(
        time_object.second)


def seconds_to_time(total_secondes: int) -> time:
    """
    Convertie un total de seconde en objet datetime.time
    :param total_secondes: nombre de seconde total
    :return: objet time
    """
    return datetime.fromtimestamp(total_secondes).time()


def seconds_to_string(total_secondes: int) -> str:
    """
    Convertie un total de seconde en chaine de caractère formaté :param
    total_secondes: nombre de seconde total :return:  chaine de caractère
    formaté en heure:minute:seconde dans le timezone de la France
    """
    return datetime.fromtimestamp(total_secondes).strftime("%H:%M:%S")


def datetime_to_string(time_object: datetime) -> str:
    return time_object.strftime("%H:%M:%S")


def date_with_timezone(annee: int, mois: int, jour: int) -> datetime:
    """
    Créer à partir d'une année,mois et jour un objet datetime avec le
    timezone de France :param annee: annee du datetime :param mois: mois du
    datetime :param jour: jour du datetime :return: datetime objet dans le
    timezone de France
    """
    return datetime(year=annee, month=mois, day=jour,
                    tzinfo=timezone('Europe/Paris'))


def time_to_datetime(time_object: time, annee: int, mois: int,
                     jour: int) -> datetime:
    """
    Convertie un total de seconde en datetime en spécifiant une date
    :param annee: annee de l'objet datetime
    :param mois: mois de l'objet datetime 
    :param jour: jour de l'objet datetime 
    :return: objet datetime avec heure déduit des secondes et date
    déduit de l'année, mois et jour passé en paramètre
    """
    return datetime(
        year=annee,
        month=mois,
        day=jour,
        hour=time_object.hour,
        minute=time_object.minute,
        second=time_object.second,
        tzinfo=timezone('Europe/Paris'))


def seconds_to_datetime(total_secondes: int, annee: int, mois: int,
                        jour: int) -> datetime:
    """
    Convertie un total de seconde en datetime en spécifiant une date
    :param total_secondes: total de seconde à convertir
    :param annee: annee de l'objet datetime 
    :param mois: mois de l'objet datetime 
    :param jour: jour de l'objet datetime 
    :return: objet datetime avec heure déduit des secondes et date déduit de
     l'année, mois et jour passé en paramètre
    """
    time_object = seconds_to_time(total_secondes)
    return datetime(
        year=annee,
        month=mois,
        day=jour,
        hour=time_object.hour,
        minute=time_object.minute,
        second=time_object.second,
        tzinfo=timezone('Europe/Paris'))


def timedelta_to_minutes(time_delta: timedelta) -> int:
    """
    Convertie un timedelta en nombre de minute
    :param timedleta
    :return: nombre de minutes
    """
    return time_delta.seconds // 60
