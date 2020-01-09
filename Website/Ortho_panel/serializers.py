from rest_framework import serializers
from .models import Plage_horaire 

class Plage_horaireSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plage_horaire 
        fields = ['jour','debut','fin'] 


