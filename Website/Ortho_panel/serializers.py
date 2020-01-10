from rest_framework import serializers
from .models import Absence 

class AbsenceSerializer(serializers.ModelSerializer):
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    class Meta:
        model = Absence 
        fields = ['debut','fin'] 


