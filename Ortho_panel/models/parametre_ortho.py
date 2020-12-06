from django.core.validators import MaxValueValidator
from django.db import models

from Ortho_panel.models.horaire_jour import HoraireJour
from users.models.user import User


class ParametreOrtho(models.Model):
    """
    Définie les horaires par défault de l'orthophoniste: début,fin de jouréne / pause du
    midi / jour de travail
    """
    nb_semaineOuverte_rdv = models.PositiveSmallIntegerField(
        MaxValueValidator(8), default=3)
    lundi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                 related_name="lundi")
    mardi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                 related_name="mardi")
    mercredi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                    related_name="mercredi")
    jeudi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                 related_name="jeudi")
    vendredi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                    related_name="vendredi")
    samedi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE,
                                  related_name="samedi")
    ortho = models.OneToOneField(User, on_delete=models.CASCADE,
                                 primary_key=True,
                                 related_name="param")

    def save(self, *args, **kwargs):
        self.full_clean(
            exclude=["ortho", "lundi", "mardi", "mercredi", "jeudi", "vendredi",
                     "samedi"])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.ortho.nom
