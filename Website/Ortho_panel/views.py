from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import  AbsenceSerializer,Rendez_vousSerializer,DefaultHoraireSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence, DefaultHoraire
from django.core.mail import send_mail 
from django.template.loader import render_to_string
from django.utils.html import strip_tags


# Create your views here.

def email_patient(request):
    sujet = "Rendez-vous avec votre orthophoniste"
    html_message = render_to_string('email_patient.html', {'patient': "michel"})
    template_email_text = strip_tags(html_message)
    return send_mail(sujet, template_email_text, 'clementhue@hotmail.fr', ['clementhuee@gmail.com'], html_message=html_message, fail_silently=False)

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
        Envoie l'utilisateur en cours au sérialiser
        """
        return {'ortho':self.request.user}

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

    def create(self,request):
        serializer = self.serializer_class(data=request.data,context=self.get_serializer_context())
        serializer.is_valid(raise_exception=True)
        serializer.save()
        email_patient(request)
        return Response(serializer.data)



    def get_serializer_context(self):
        """
        Envoie l'utilisateur en cours au sérialiser
        """
        return {'ortho':self.request.user}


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

    def create(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(ortho=self.request.user)
        return Response(serializer.data)

    def list(self, request):
        serializer = self.serializer_class(self.get_queryset())
        return Response(serializer.data)


class HoraireUpdateView(generics.UpdateAPIView):
    """
    PUT: permet de mettre à jour les horaires
    """
    serializer_class = DefaultHoraireSerializer 

    def get_object(self):
        obj = get_object_or_404(DefaultHoraire, ortho=self.request.user)
        return obj


