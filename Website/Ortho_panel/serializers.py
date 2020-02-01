from rest_framework import serializers
from .models import Absence,Rendez_vous,DefaultHoraire
from users.serializers import UserSerializer
from django.db.models import Q

def overlapping(Model,validated_data,ortho,instance=None):
    """
    Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho
    :param Model: models de la base de donnée (Absence ou Rendez_vous)
    :param validated_data: data envoyé au serveur lors de création ou update
    :param ortho: orthophoniste lié à l'absence / rendez-vous en question
    :param instance: instance à mettre à jour lors d'update
    :retunrs: True si il y'a overlap, False sinon
    """
    if Model is Absence:
        ortho = Q(ortho=ortho)
    elif Model is Rendez_vous:
        ortho = Q(patient__Patient__ortho=ortho)
    overlapping = Model.objects.filter(
        ortho,
        Q(debut__gt=validated_data['debut'], debut__lt=validated_data['fin']) |
        Q(fin__gt=validated_data['debut'], fin__lt=validated_data['fin']) |
        Q(debut__lte=validated_data['debut'],fin__gte=validated_data['fin']))
    if instance is not None:
        overlapping = overlapping.exclude(id=instance.id)
    return overlapping.count() > 0

class AbsenceSerializer(serializers.ModelSerializer):
    """
    Vérifie si l'absence prise est correct et ne chevauche pas 
    d'autre absence ou d'autre rendez-vous
    """
    class Meta:
        model = Absence 
        fields = ["id",'debut','fin'] 
    
    def validate(self,data):
        ortho =  self.context['ortho']
        if overlapping(Rendez_vous,data,ortho):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        if data['debut'] >= data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        return data 


    def update(self,instance,validated_data):
        [setattr(instance, attr, value) for attr, value in validated_data.items()]
        ortho =  self.context['ortho']

        if overlapping(Absence,validated_data,ortho,instance):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        instance.save()
        return instance


    def create(self,validated_data):
        #ovrelapping test 
        ortho =  self.context['ortho']
        if overlapping(Absence,validated_data,ortho):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        return Absence.objects.create(**validated_data)



class Rendez_vousSerializer(serializers.ModelSerializer):
    """
    Vérifie si le rendez-vous pris est correct et ne chevauche
    pas d'autre rendez-vous ou absence
    """
    patient = UserSerializer(read_only=True) 
    patient_id = serializers.IntegerField()
    confirme = serializers.BooleanField(required=False)

    class Meta:
        model = Rendez_vous 
        fields = ['id','debut','fin','commentaire','patient_id',"confirme",'patient']

    def validate(self,data):
        ortho =  self.context['ortho']
        if overlapping(Absence,data,ortho):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        if data['debut'] >= data['fin']:
            raise serializers.ValidationError('la fin ne peut être avant le début')
        return data 

    def update(self,instance,validated_data):
        if instance.confirme == True and validated_data.get('confirme') == False:
            raise serializers.ValidationError('On ne peut déconfirmer un rendez-vous')
        [setattr(instance, attr, value) for attr, value in validated_data.items()]

        ortho =  self.context['ortho']
        if overlapping(Rendez_vous,validated_data,ortho,instance):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        instance.save()
        return instance
        

    def create(self,validated_data):
        ortho =  self.context['ortho']
        if overlapping(Rendez_vous,validated_data,ortho):
            raise serializers.ValidationError({'dates':'les dates se chevauchent'})
        return Rendez_vous.objects.create(**validated_data)


class DefaultHoraireSerializer(serializers.ModelSerializer):
    """
    Utilisé pour définir les horaires par défault de l'orthophoniste connecté
    """
    class Meta:
        model = DefaultHoraire
        fields = ["debut_jour","fin_jour","debutPause_midi","finPause_midi",
        "lundi","mardi","mercredi","jeudi","vendredi","samedi"] 


    def validate(self,data):
        """
        Vérifie si la date de début, fin de jour et la pause du midi sont bien dans 
        le bon ordre
        """
        if not data['debut_jour'] < data['debutPause_midi'] < data['finPause_midi'] < data['fin_jour']:
            raise serializers.ValidationError('Heures incorrectes')
        return data 