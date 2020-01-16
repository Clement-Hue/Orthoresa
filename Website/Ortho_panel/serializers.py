from rest_framework import serializers
from .models import Absence,Rendez_vous
from users.serializers import UserSerializer
from django.db.models import Q

def overlapping(Model,validated_data,user,instance=None):
    """Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho"""
    if Model is Absence:
        ortho = Q(ortho=user)
    elif Model is Rendez_vous:
        ortho = Q(patient__Patient__ortho=user)
    if instance is None:
        overlapping = Model.objects.filter(
            ortho,
            Q(debut__gt=validated_data['debut'], debut__lt=validated_data['fin']) |
            Q(fin__gt=validated_data['debut'], fin__lt=validated_data['fin']) |
            Q(debut__lte=validated_data['debut'],fin__gte=validated_data['fin'])).count()
    else:
        overlapping = Model.objects.filter(
            ortho,
            Q(debut__gt=validated_data['debut'], debut__lt=validated_data['fin']) |
            Q(fin__gt=validated_data['debut'], fin__lt=validated_data['fin']) |
            Q(debut__lte=validated_data['debut'],fin__gte=validated_data['fin'])
            ).exclude(id=instance.id).count()
    return overlapping > 0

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


    def create(self,validated_data):
        #ovrelapping test 
        user =  self.context['request'].user
        if overlapping(Absence,validated_data,user):
            raise serializers.ValidationError('les dates se chevauchent')
        return Absence.objects.create(**validated_data)



class Rendez_vousSerializer(serializers.ModelSerializer):
    patient =  UserSerializer(read_only=True)
    patient_id = serializers.IntegerField()
    confirme = serializers.BooleanField(required=False)
    class Meta:
        model = Rendez_vous 
        fields = ['id','debut','fin','commentaire','patient_id',"confirme",'patient']

    def validate(self,data):
        user =  self.context['request'].user
        if overlapping(Absence,data,user):
            raise serializers.ValidationError('les dates se chevauchent')
        if data['debut'] >= data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        return data 

    def update(self,instance,validated_data):
        if instance.confirme == True and validated_data.get('confirme') == False:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        [setattr(instance, key, value) for key, value in validated_data.items()]

        user =  self.context['request'].user
        if overlapping(Rendez_vous,validated_data,user,instance):
            raise serializers.ValidationError('les dates se chevauchent')
        instance.save()
        return instance
        
        

    def create(self,validated_data):
        user =  self.context['request'].user
        if overlapping(Rendez_vous,validated_data,user):
            raise serializers.ValidationError('les dates se chevauchent')
        return Rendez_vous.objects.create(**validated_data)
