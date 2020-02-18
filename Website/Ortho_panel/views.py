from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets,mixins,status
from rest_framework.views import APIView 
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from Website.permissions import IsOrthoPermission
from .models import Rendez_vous, Absence, ParametreOrtho
from users.models import User, Patient
from .emails import RendezVousEmail,RendezVousChangeEmail,RendezVousSupprime
from rest_framework import serializers
from users.emails import ActivationEmail
from Website.mixins import ApiErrorsMixin
from Website.utils import inline_serializer
from .services import (active_patient, change_rdv_duration, supprime_patient, 
    create_absence, update_absence, supprime_absence, create_rendezVous,update_rendezVous,
    supprime_rendezVous, update_parametre)
from .querysets import get_absence


class AbsenceListeView(ApiErrorsMixin,ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id","debut","fin","raison"]

    serializer_class = OutputSerializer 
    permission_classes  = [IsOrthoPermission]

    def get_queryset(self):
        return get_absence(ortho=self.request.user)   


class AbsenceDetailView(ApiErrorsMixin,APIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id","debut","fin","raison"]

    serializer_class = OutputSerializer 
    permission_classes  = [IsOrthoPermission]

    def get_queryset(self):
        return get_absence(ortho=self.request.user)   

    def get(self,request,abs_id):
        absence = get_object_or_404(self.get_queryset(),pk=abs_id)
        serializer = self.OutputSerializer(absence)
        return Response(serializer.data)


class AbsenceCreateView(ApiErrorsMixin,APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    permission_classes  = [IsOrthoPermission]

    def post(self,request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = create_absence(ortho=self.request.user,**serializer.validated_data)
        data = {"id":absence.id}
        return Response(data=data,status=status.HTTP_201_CREATED)
 

class AbsenceUpdateView(ApiErrorsMixin,APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    permission_classes  = [IsOrthoPermission]

    def put(self,request,abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(Absence,pk=abs_id,ortho=self.request.user)
        update_absence(ortho=self.request.user,absence=absence,**serializer.validated_data)
        data = {"id":abs_id}
        return Response(data=data,status=status.HTTP_200_OK)


class AbsenceSupprimeView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def delete(self,request,abs_id):
        absence = get_object_or_404(Absence,pk=abs_id,ortho=self.request.user)
        supprime_absence(absence=absence)
        return Response(status=status.HTTP_200_OK)


class Rendez_vousListeView(ApiErrorsMixin,ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        patient = inline_serializer(many= False, fields={
            "nom": serializers.CharField(),
            "prenom": serializers.CharField(),
        })
        class Meta:
            model = Rendez_vous
            fields = ['id','debut','fin',"confirme",'patient']

    permission_classes = [IsOrthoPermission]
    serializer_class = OutputSerializer

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related('patient').filter(patient__Patient__ortho=self.request.user)
        return queryset


class Rendez_vousDetailView(ApiErrorsMixin,ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        patient = inline_serializer(many= False, fields={
            "nom": serializers.CharField(),
            "prenom": serializers.CharField(),
        })
        class Meta:
            model = Rendez_vous
            fields = ['id','debut','fin','commentaire',"confirme",'patient']

    permission_classes = [IsOrthoPermission]
    serializer_class = OutputSerializer

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related('patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def get(self,request,rdv_id):
        rendez_vous = get_object_or_404(self.get_queryset(),pk=rdv_id)
        serializer = self.OutputSerializer(rendez_vous)
        return Response(serializer.data)


class Rendez_vousCreateView(ApiErrorsMixin,APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
        commentaire = serializers.CharField(allow_blank= True)
        confirme = serializers.BooleanField()

    permission_classes = [IsOrthoPermission]

    def post(self,request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = create_rendezVous(ortho=self.request.user,**serializer.validated_data)
        data = {"id":rendez_vous.id}
        return Response(data=data,status=status.HTTP_201_CREATED)


class Rendez_vousUpdateView(ApiErrorsMixin,APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        commentaire = serializers.CharField(allow_blank= True)
        confirme = serializers.BooleanField()

    permission_classes  = [IsOrthoPermission]

    def put(self,request,rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous,pk=rdv_id,patient__Patient__ortho=self.request.user)
        update_rendezVous(ortho=self.request.user,rendez_vous=rendez_vous,**serializer.validated_data)
        data = {"id":rdv_id}
        return Response(data=data,status=status.HTTP_200_OK)


class Rendez_vousSupprimeView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def delete(self,request,rdv_id):
        rendez_vous = get_object_or_404(Rendez_vous,pk=rdv_id,patient__Patient__ortho=self.request.user)
        supprime_rendezVous(rendez_vous=rendez_vous,ortho=request.user)
        return Response(status=status.HTTP_200_OK)


class ParametreListView(ApiErrorsMixin,ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = ParametreOrtho
            fields = ["debut_jour","fin_jour","debutPause_midi","finPause_midi","nb_semaineOuverte_rdv",
                    "lundi","mardi","mercredi","jeudi","vendredi","samedi"]

    serializer_class = OutputSerializer 
    permission_classes = [IsOrthoPermission]

    def list(self, request, *args, **kwargs):
        queryset = get_object_or_404(ParametreOrtho,ortho=self.request.user)
        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)

class ParametreUpdateView(ApiErrorsMixin,APIView):
    class InputSerializer(serializers.Serializer):
        debut_jour = serializers.TimeField()
        fin_jour = serializers.TimeField()
        debutPause_midi = serializers.TimeField()
        finPause_midi = serializers.TimeField()
        nb_semaineOuverte_rdv = serializers.IntegerField(min_value=0,max_value=4)
        lundi = serializers.BooleanField()
        mardi = serializers.BooleanField()
        mercredi = serializers.BooleanField()
        jeudi = serializers.BooleanField()
        vendredi = serializers.BooleanField()
        samedi = serializers.BooleanField()

    permission_classes  = [IsOrthoPermission]

    def put(self,request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        parametre = get_object_or_404(ParametreOrtho,ortho=self.request.user)
        paramaetre = update_parametre(parametre=parametre,**serializer.validated_data)
        return Response(status=status.HTTP_200_OK)




class PatientListeView(ApiErrorsMixin,ListAPIView):
    """
    Affichage des patient et de leur duré de rendez-vous par défault dans le panel ortho
    """
    class OutputSerializer(serializers.ModelSerializer):
        details = inline_serializer(source="Patient",many=False, fields={
            "rdv_duration": serializers.DurationField()
        })
        class Meta:
            model = User
            fields = ['id','nom',"prenom","is_active","details"]
    
    permission_classes  = [IsOrthoPermission]
    serializer_class = OutputSerializer

    def get_queryset(self):
        return User.objects.select_related("Patient").filter(Patient__ortho=self.request.user)
    

class PatientActiveListeView(ApiErrorsMixin,ListAPIView):
    """
    Liste des patient active pour prendre rendez-vous dans l'agenda
    """
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ["id","nom","prenom"]
        
    permission_classes  = [IsOrthoPermission]
    serializer_class = OutputSerializer
     
    def get_queryset(self):
        return User.objects.filter(is_active=True,Patient__ortho=self.request.user) 
     

class PatientActivationView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def put(self,request,patient_id):
        patient = get_object_or_404(User,id=patient_id,Patient__ortho=self.request.user)
        active_patient(ortho=self.request.user,patient=patient)
        return Response(status=status.HTTP_200_OK)
        

class PatientSupprimeView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def delete(self,request,patient_id):
        patient = get_object_or_404(User,id=patient_id,Patient__ortho=self.request.user)
        supprime_patient(ortho=self.request.user,patient=patient)
        return Response(status=status.HTTP_200_OK)



class PatientUpdateView(ApiErrorsMixin,APIView):
    """
    Permet de changer les infos du patient du model patient
    """
    class InputSerializer(serializers.Serializer):
        rdv_duration = serializers.DurationField()

    permission_classes  = [IsOrthoPermission]

    def put(self,request,patient_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = get_object_or_404(Patient,patient=patient_id,ortho=self.request.user)
        change_rdv_duration(patient=patient,**serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


