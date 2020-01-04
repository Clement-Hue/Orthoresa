from rest_framework import serializers
from calendrier.models import Rendez_vous

class RendezVousSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rendez_vous
        field = '__all__'