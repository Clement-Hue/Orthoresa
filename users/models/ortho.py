from datetime import datetime
from typing import Dict

from django.db import models
from pytz import timezone

from Ortho_panel.models import Rendez_vous
from users.models.user import User, UserManager


class OrthoManager(UserManager):
    def get_queryset(self):
        return super().get_queryset().filter(is_ortho=True)


    def create_ortho(self, nom, prenom, email, password, numero_tel):
        ortho_user = self.create_user(
            nom=nom, prenom=prenom, email=email, password=password,
            numero_tel=numero_tel, is_ortho=True, is_active=False)
        return ortho_user

    def nb_notif(self, ortho: User) -> Dict[str, int]:
        """
        Renvoie le nombre de rendez-vous non confirmé dans le futur et le nombre de patients
        non activé
        """
        today = datetime.now(tz=timezone('Europe/Paris'))
        nb_new_rdv = Rendez_vous.objects.filter(patient__Patient__ortho=ortho,
                                                confirme=False,
                                                debut__gte=today).count()
        nb_new_patient = User.objects.filter(is_active=False,
                                             Patient__ortho=ortho).count()
        list_notifications = {
            "nb_newRdv": nb_new_rdv,
            "nb_newPatient": nb_new_patient
        }
        return list_notifications


class Ortho(User):
    objects = OrthoManager()

    class Meta:
        proxy = True
