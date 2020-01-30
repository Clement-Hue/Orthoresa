from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import  AbsenceSerializer,Rendez_vousSerializer,DefaultHoraireSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence, DefaultHoraire
from users.models import User
from django.core.mail import send_mail 
from django.template.loader import render_to_string
from django.core.mail import EmailMessage
import datetime ,locale
from pytz import timezone

# Create your views here.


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
            patient = User.objects.get(id=rdv.patient_id)
            self.email_patient('email_rdv.html',patient,rdv.debut,self.request.user)

    def perform_update(self, serializer):
        """
        Envoie un mail si la date de début du rendez-vous a été changé.
        Ou envoie un mail si le rendez-vous vient d'être confirmé
        """
        instance = self.get_object()
        rdv = serializer.save()
        if instance.confirme is False and rdv.confirme is True:
            patient = User.objects.get(id=rdv.patient_id)
            self.email_patient("email_rdv.html",patient,rdv.debut,self.request.user)
        elif instance.confirme is True and instance.debut != rdv.debut:
            patient = User.objects.get(id=rdv.patient_id)
            self.email_patient("email_rdvChange.html",patient,rdv.debut,self.request.user)

    def email_patient(self,template,patient,date_rdv,ortho):
        """
        Envoie un mail au patient pour le prévenir du rendez-vous quand l'ortophoniste valide ou 
        créer un rendez-vous
        """
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        sujet = "Rendez-vous avec votre orthophoniste"
        # formatage de la date de rendez-vous
        date_rdv = date_rdv.astimezone(timezone('Europe/Paris')) 
        date_rdv = date_rdv.strftime('%A %d %B %Y à %H:%M')
        html_message = render_to_string(template, {'patient': patient,"ortho":ortho, "date_rdv":date_rdv})
        email = EmailMessage(sujet,html_message,to=[patient.email])
        email.content_subtype = 'html'
        return email.send()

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
        queryset = DefaultHoraire.objects.get(ortho=self.request.user)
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


