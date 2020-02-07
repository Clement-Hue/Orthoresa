from rest_framework import serializers
from .models import Absence,Rendez_vous,DefaultHoraire
from users.models import User,Patient
from .utils import overlapping
from django.db.models import Q



class DefaultHoraireSerializer(serializers.ModelSerializer):
    """
    Utilisé pour définir les horaires par défault de l'orthophoniste connecté
    """
    class Meta:
        model = DefaultHoraire
        fields = "__all__"


    def validate(self,data):
        """
        Vérifie si la date de début, fin de jour et la pause du midi sont bien dans 
        le bon ordre
        """
        if not data['debut_jour'] < data['debutPause_midi'] < data['finPause_midi'] < data['fin_jour']:
            raise serializers.ValidationError('Heures incorrectes')
        return data 





