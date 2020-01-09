from rest_framework import serializers
from .models import Absence 

class AbsenceSerializer(serializers.ModelSerializer):
    debut = serializers.DateTimeField(format="%Y-%m-%d-%H-%M-%S")
    fin = serializers.DateTimeField(format="%Y-%m-%d-%H-%M-%S")
    class Meta:
        model = Absence 
        fields = ['debut','fin'] 


