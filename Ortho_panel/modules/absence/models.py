from django.db import models

from Ortho_panel.modules.ortho.models import Ortho
from Ortho_panel.shared.models import BaseModel
from Ortho_panel.shared.validators.event_validator import event_validator


class Absence(BaseModel):
    class Meta:
        db_table = "absence"

    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)  
    raison = models.CharField(max_length=50,blank= True,error_messages={
        "max_length":"La raison est trop longue"
    })
    ortho = models.ForeignKey(Ortho,on_delete=models.CASCADE, default=1)


    def clean(self):
        event_validator(self.debut, self.fin, self.ortho, self)

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')


