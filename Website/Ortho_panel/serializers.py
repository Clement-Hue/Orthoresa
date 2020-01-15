from rest_framework import serializers
from .models import Absence,Rendez_vous
from users.serializers import UserSerializer

class AbsenceSerializer(serializers.ModelSerializer):
    """Vérifie si l'absence prise ne chevauche pas d'autre absence dans l'agenda de l'ortho
    utilisatrice"""
    class Meta:
        model = Absence 
        fields = ["id",'debut','fin'] 
    
    def validate(self,data):
        if data['debut'] >= data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        return data


    def create(self,data):
        #Check en cas de mise à jour de duré par drag and drop
        user =  self.context['request'].user
        absence_overlap_start = Absence.objects.filter(debut__gte=data['debut'], debut__lte=data['fin'],ortho=user).count()
        absence_overlap_end = Absence.objects.filter(fin__gte=data['debut'], fin__lte=data['fin'],ortho=user).count()

        overlap_inside = Absence.objects.filter(debut__lte=data['debut'],fin__gte=data['fin'],ortho=user).count()
        overlap = absence_overlap_start > 0 or absence_overlap_end > 0 or overlap_inside
        if overlap:
            raise serializers.ValidationError('les dates se chevauchent')
        return Absence.objects.create(**data)



class Rendez_vousSerializer(serializers.ModelSerializer):
    """ Vérifie si le rendez vous pris ne chevauche pas un rendez vous existant
    présent dans l'agenda de l'ortho utilisatrice"""
    patient =  UserSerializer(read_only=True)
    patient_id = serializers.IntegerField()
    confirme = serializers.BooleanField(required=False)
    class Meta:
        model = Rendez_vous 
        fields = ['id','debut','fin','commentaire','patient_id',"confirme",'patient']

    def validate(self,data):
        if data['debut'] >= data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        return data


        

    def create(self,data):
        user =  self.context['request'].user

        rdv_overlap_start = Rendez_vous.objects.filter(debut__gte=data['debut'], debut__lte=data['fin'],patient__Patient__ortho=user).count()
        rdv_overlap_end = Rendez_vous.objects.filter(fin__gte=data['debut'], fin__lte=data['fin'],patient__Patient__ortho=user).count()
        
        rdv_inside = Rendez_vous.objects.filter(debut__lte=data['debut'],fin__gte=data['fin'],patient__Patient__ortho=user).count()
        overlap = rdv_overlap_start > 0 or rdv_overlap_end > 0 or rdv_inside
        if overlap:
            raise serializers.ValidationError('les dates se chevauchent')
        return Rendez_vous.objects.create(**data)
