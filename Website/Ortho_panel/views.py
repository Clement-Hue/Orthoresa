from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import  AbsenceSerializer,Rendez_vousSerializer,DefaultHoraireSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence, DefaultHoraire
from users.models import User
from .emails import RendezVousEmail,RendezVousChangeEmail,RendezVousSupprime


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


