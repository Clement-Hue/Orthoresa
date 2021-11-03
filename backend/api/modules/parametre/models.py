from django.core.validators import MaxValueValidator
from django.db import models
from rest_framework.exceptions import ValidationError

from api.core.models import BaseModel
from api.modules.user.models import User


class HoraireJour(BaseModel):
    class Meta:
        db_table = "horaire"

    jour_on_off = models.BooleanField(default=True)
    debut_jour = models.TimeField(default='09:00:00')
    fin_jour = models.TimeField(default='18:00:00')
    debut_pause_midi = models.TimeField(default='12:00:00')
    fin_pause_midi = models.TimeField(default='14:00:00')

    def __str__(self):
        return str(self.id)

    def clean(self):
        if not self.debut_jour <= self.debut_pause_midi <= self.fin_pause_midi <= self.fin_jour:
            raise ValidationError('Heures incorrectes')


class ParametreOrtho(BaseModel):
    class Meta:
        db_table = "parametre"

    """
    Définie les horaires par défault de l'orthophoniste: début,fin de jouréne / pause du
    midi / jour de travail
    """
    nb_semaine_ouverte_rdv = models.PositiveSmallIntegerField(
        validators=[MaxValueValidator(8)], default=3)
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
                                 primary_key=True, related_name="param")

    def owner(self, user: User):
        return self.ortho_id == user.id

    def __str__(self):
        return self.ortho.nom
