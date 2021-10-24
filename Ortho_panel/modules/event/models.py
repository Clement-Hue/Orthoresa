from abc import abstractmethod

from django.db import models

from Ortho_panel.core.models import BaseModel
from .validators import overlapping_validator, period_validator


class EventModel(BaseModel):
    class Meta:
        abstract = True
    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)

    @abstractmethod
    def get_owner(self):
        pass

    def clean(self):
        period_validator(self.debut, self.fin)
        overlapping_validator(self.debut, self.fin, self.get_owner(), self)


