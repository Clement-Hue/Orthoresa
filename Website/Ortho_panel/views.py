from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets,mixins,status
from rest_framework.views import APIView 
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from .serializers import  Rendez_vousSerializer,\
DefaultHoraireSerializer,PatientManagementSerializer,ModelPatientSerializer, ListePatientSerializer
from Website.permissions import IsOrthoPermission
from .models import Rendez_vous, Absence, DefaultHoraire
from users.models import User, Patient
from .emails import RendezVousEmail,RendezVousChangeEmail,RendezVousSupprime
from rest_framework import serializers
from users.emails import ActivationEmail
from Website.mixins import ApiErrorsMixin
from Website.utils import inline_serializer
from .services import (active_patient, change_rdv_duration, supprime_patient, 
    create_absence, update_absence, supprime_absence)
from .selectors import get_absence


class AbsenceListeView(ApiErrorsMixin,ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id","debut","fin"]

    serializer_class = OutputSerializer 
    permission_classes  = [IsOrthoPermission]

    def get_queryset(self):
        return get_absence(ortho=self.request.user)   

class AbsenceDetailView(ApiErrorsMixin,APIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id","debut","fin"]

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

    permission_classes  = [IsOrthoPermission]

    def put(self,request,abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(Absence,pk=abs_id)
        self.check_object_permissions(request,absence)
        update_absence(ortho=self.request.user,absence=absence,**serializer.validated_data)
        data = {"id":abs_id}
        return Response(data=data,status=status.HTTP_200_OK)


class AbsenceSupprimeView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def delete(self,request,abs_id):
        absence = get_object_or_404(Absence,pk=abs_id)
        self.check_object_permissions(request,absence)
        supprime_absence(absence=absence,ortho=self.request.user)
        return Response(status=status.HTTP_200_OK)



class Rendez_vousView(viewsets.ModelViewSet):
    """
    Permet l'affichage, la modification et la création de rendez-vous
    dans l'agenda de l'orthophoniste connecté
    """
    serializer_class = Rendez_vousSerializer
    permission_classes  = [IsOrthoPermission]

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related('patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def perform_create(self,serializer):
        """
        Créer un rendez-vous et envoie un maill lors de sa création si celui-ci est confirmé
        """
        rdv = serializer.save()
        if rdv.confirme is True:
            context = {
                "patient": rdv.patient,
                "ortho": self.request.user,
                "date_rdv": rdv.debut
            }
            RendezVousEmail(self.request,context).send(to=[rdv.patient.email])

    def perform_update(self, serializer):
        """
        Modifie un rendez-vous existant.
        Envoie un mail si la date de début du rendez-vous a été changé et que le rendez-vous été 
        confirmé.
        Ou envoie un mail si le rendez-vous vient d'être confirmé
        """
        instance = self.get_object()
        rdv = serializer.save()
        context = {
            "ortho": self.request.user,
            "patient": rdv.patient,
            "date_rdv": rdv.debut,
            "date_ancien_rdv":instance.debut
        }
        if rdv.confirme is True and instance.confirme is False:
            RendezVousEmail(self.request,context).send(to=[rdv.patient.email])
        elif rdv.confirme is True and instance.debut != rdv.debut:
            RendezVousChangeEmail(self.request,context).send(to=[rdv.patient.email])

    def perform_destroy(self, instance):
        """
        Supprime le rendez-vous et envoie un mail au patient pour le prévenir, si ce 
        rendez-vous avait été confirmé
        """
        instance.delete()
        if instance.confirme is True:
            context = {
                "ortho": self.request.user,
                "patient": instance.patient,
                "date_rdv": instance.debut,
            }
            RendezVousSupprime(self.request,context).send(to=[instance.patient.email])
        

    def get_serializer_context(self):
        """
        Extra context provided to the serializer class.
        """
        return {
            'request': self.request,
            'format': self.format_kwarg,
            'view': self,
            'ortho':self.request.user
        }

class HoraireView(generics.ListCreateAPIView):
    """
    GET: affiche les horaires de l'ortho connecté
    POST: Créer de nouveau horaire pour l'ortho connecté
    """
    serializer_class = DefaultHoraireSerializer 
    permission_classes = [IsOrthoPermission]

    def get_queryset(self):
        queryset = get_object_or_404(DefaultHoraire,ortho=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)

    def list(self, request):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)


class HoraireUpdateView(generics.UpdateAPIView):
    """
    PUT: permet de mettre à jour les horaires
    """
    serializer_class = DefaultHoraireSerializer 

    def get_object(self):
        obj = get_object_or_404(DefaultHoraire, ortho=self.request.user)
        self.check_object_permissions(self.request, obj)
        return obj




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
        patient = get_object_or_404(User,id=patient_id)
        self.check_object_permissions(request,patient)
        active_patient(ortho=self.request.user,patient=patient)
        return Response(status=status.HTTP_200_OK)
        

class PatientSupprimeView(ApiErrorsMixin,APIView):
    permission_classes  = [IsOrthoPermission]

    def delete(self,request,patient_id):
        patient = get_object_or_404(User,id=patient_id)
        self.check_object_permissions(request,patient)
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
        patient = get_object_or_404(Patient,patient=patient_id)
        self.check_object_permissions(request,patient)
        change_rdv_duration(patient=patient,**serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


