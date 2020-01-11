from rest_framework import serializers
from .models import Absence,Rendez_vous

class AbsenceSerializer(serializers.ModelSerializer):
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    class Meta:
        model = Absence 
        fields = ['debut','fin'] 


class Rendez_vousSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rendez_vous 
        fields = ["jour",'debut','fin','commentaire','patient'] 

