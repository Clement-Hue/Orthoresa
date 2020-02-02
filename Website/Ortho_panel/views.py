from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets,mixins,status
from rest_framework.response import Response
from rest_framework.decorators import action
from .serializers import  AbsenceSerializer,Rendez_vousSerializer,DefaultHoraireSerializer,PatientManagementSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence, DefaultHoraire
from users.models import User
from users.serializers import PatientSerializers,UserSerializer
from .emails import RendezVousEmail,RendezVousChangeEmail,RendezVousSupprime
from users.emails import ActivationEmail


class AbsenceView(viewsets.ModelViewSet):
    """
    Permet l'affichage, la modification et la création d'absence
    dans l'agenda de l'orthophoniste connecté
    """
    serializer_class = AbsenceSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    
    def get_queryset(self):
        queryset = Absence.objects.filter(ortho=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)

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

class Rendez_vousView(viewsets.ModelViewSet):
    """
    Permet l'affichage, la modification et la création de rendez-vous
    dans l'agenda de l'orthophoniste connecté
    """
    serializer_class = Rendez_vousSerializer
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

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
    permission_classes = [permissions.IsAuthenticated & IsOrtho]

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



class PatientManagementView(viewsets.ModelViewSet):
    """
    Vue permettant d'activer ou de supprimé des patients (voir fichie patient dans le future)
    dans le panel de l'orthophoniste connecté
    Plus modification de la duré de rendez-vous par défault pour chaque patient
    """
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    serializer_class = PatientManagementSerializer 

    def get_serializer_class(self):
        if self.action == 'rdv_patient_duration':
            return PatientSerializers 
        elif self.action == "liste_Patient_active":
            return UserSerializer
        return self.serializer_class

    def get_queryset(self):
        queryset = User.objects.select_related("Patient").filter(Patient__ortho=self.request.user)
        return queryset

    @action(['post'],detail=False)
    def active_patient(self,request,*args, **kwargs):
        """
        Permet d'activer le patient envoyé en data
        Et lui envoie un mail pour l'avertir
        """
        patient = get_object_or_404(User,id=request.data['patient_id'])
        if patient.is_active is True:
            return Response(status=status.HTTP_400_BAD_REQUEST)
        patient.is_active = True
        patient.save()
        context = {
            "patient": patient,
            "ortho": self.request.user
        }
        ActivationEmail(self.request,context).send(to=[patient.email])
        return Response(status=status.HTTP_202_ACCEPTED)


    @action(["put",'patch'],detail=True)
    def rdv_patient_duration(self, request, *args, **kwargs):
        """
        Permet de modifier la duré par défault de rendez-vous pour un patient donné
        """
        partial = kwargs.pop('partial', False)
        patient = get_object_or_404(Patient,patient=kwargs['pk'])
        serializer = self.get_serializer(patient, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    @action(['get'],detail=False)
    def liste_Patient_active(self,request,*args,**kwargs):
        """
        Permet d'afficher les patient active pour la prise de rendez-vous 
        dans l'agenda
        """
        queryset = User.objects.filter(is_active=True,Patient__ortho=self.request.user) 
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

