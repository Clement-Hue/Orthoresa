from rest_framework import serializers
from .models import Rendez_vous

class Rendez_vousSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rendez_vous 
        fields = ["jour",'debut','fin','commentaire','patient'] 

