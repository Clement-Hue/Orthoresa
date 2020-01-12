from rest_framework import serializers
from .models import Absence,Rendez_vous

class AbsenceSerializer(serializers.ModelSerializer):
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    class Meta:
        model = Absence 
        fields = ['debut','fin'] 

    def validate(self,data):
        if data['debut'] > data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        user =  self.context['request'].user
        # get number of items that have an overlapping start date
        absence_overlap_start = Absence.objects.filter(debut__gte=data['debut'], debut__lte=data['fin'],ortho=user).count()
        # get number of items that have an overlapping end date
        absence_overlap_end = Absence.objects.filter(fin__gte=data['debut'], fin__lte=data['fin'],ortho=user).count()
        overlap_inside = Absence.objects.filter(debut__lte=data['debut'],fin__gte=data['fin'],ortho=user).count()
        overlap = absence_overlap_start > 0 or absence_overlap_end > 0 or overlap_inside
        if overlap:
            raise serializers.ValidationError('les dates se chevauchent')
        return data



class Rendez_vousSerializer(serializers.ModelSerializer):
    class Meta:
        model = Rendez_vous 
        fields = '__all__'

