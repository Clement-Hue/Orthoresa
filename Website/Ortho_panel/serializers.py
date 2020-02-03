from rest_framework import serializers
from .models import Absence,Rendez_vous,DefaultHoraire
from users.models import User,Patient
from .utils import overlapping
from django.db.models import Q

class ModelPatientSerializer(serializers.ModelSerializer):
    """
    Serializer par défault du modèle Patient
    """
    class Meta:
        model = Patient
        fields = "__all__"


class ListePatientSerializer(serializers.ModelSerializer):
    """
    Serializer pour l'affichage de la liste des patients que possède l'orthophoniste
    connecté dans l'agenda
    """
    class Meta:
        model = User
        fields = ['id','nom',"prenom","email","numero_tel"]
        read_only_fields = ["id","nom","prenom"]


class PatientManagementSerializer(serializers.ModelSerializer):
    """
    Serialiser utilisé pour gérer les patients de l'orthophoniste connecté
    Notamment leur durée de rendez-vous par défault
    """
    Patient = ModelPatientSerializer()

    class Meta:
        model =  User
        fields = ["id",'nom','prenom',"is_active","Patient"] 
        read_only_fields = ["id","nom","prenom"]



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
    patient = ListePatientSerializer(read_only=True) 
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
        fields = "__all__"


    def validate(self,data):
        """
        Vérifie si la date de début, fin de jour et la pause du midi sont bien dans 
        le bon ordre
        """
        if not data['debut_jour'] < data['debutPause_midi'] < data['finPause_midi'] < data['fin_jour']:
            raise serializers.ValidationError('Heures incorrectes')
        return data 





