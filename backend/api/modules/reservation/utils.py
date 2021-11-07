from datetime import datetime

import pytz


def time_to_datetime(time_object, annee, mois, jour):
    """
    Convertie un total de seconde en datetime en spécifiant une date
    :param total_secondes: total de seconde à convertir
    :param annee: annee de l'objet datetime
    :param mois: mois de l'objet datetime
    :param jour: jour de l'objet datetime
    :return: objet datetime avec heure déduit des secondes et date déduit de l'année, mois et jour
    passé en paramètre
    """
    return pytz.timezone("Europe/Paris").localize(datetime(
        year=annee,
        month=mois,
        day=jour,
        hour=time_object.hour,
        minute=time_object.minute,
        second=time_object.second,
    )).astimezone(pytz.UTC)
