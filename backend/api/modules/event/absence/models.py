from django.db import models

from api.modules.event.models import EventModel
from api.modules.ortho.models import Ortho


class Absence(EventModel):
    class Meta:
        db_table = "absence"

    raison = models.CharField(max_length=50, blank=True, error_messages={
        "max_length": "La raison est trop longue"
    })
    ortho = models.ForeignKey(Ortho, on_delete=models.CASCADE, default=1)

    def get_owner(self):
        return self.ortho

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')
