from django.shortcuts import  get_object_or_404
from django.utils.timezone import now
from django.conf import settings
from rest_framework import generics,permissions,viewsets,status,mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import UserSerializer,UserCreateSerializer,SendEmailResetSerializer, PasswordResetConfirmSerializer,PatientSerializers,PatientManagementSerializer
from .models import User,Patient
from Website.permissions import IsOrtho
from .emails import PasswordResetEmail,ActivationEmail

class ListPatientAgendaView(viewsets.GenericViewSet,mixins.ListModelMixin):
    """
    Liste des patients activé que l'orthophoniste connecté possède, pour la prise de rendez-vous
    dans l'agenda
    """
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    serializer_class = UserSerializer

    def get_queryset(self):
        queryset = User.objects.filter(is_active=True,Patient__ortho=self.request.user) 
        return queryset

class PatientManagementView(viewsets.ModelViewSet):
    """
    Vue permettant d'activer ou de supprimé des patients (voir fichie patient dans le future)
    dans le panel de l'orthophoniste connecté
    """
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    serializer_class = PatientManagementSerializer 

    def get_serializer_class(self):
        if self.action == 'rdv_patient_duration':
            return PatientSerializers 
        return self.serializer_class

    def get_queryset(self):
        queryset = User.objects.filter(Patient__ortho=self.request.user)
        return queryset

    def perform_update(self, serializer):
        """
        Permet d'activer le patient est envoie un mail pour l'avertir
        """
        instance = self.get_object()
        patient = serializer.save()
        context = {
            "patient": patient,
            "ortho": self.request.user
        }
        if instance.is_active is False and patient.is_active is True:
            ActivationEmail(self.request,context).send(to=[patient.email])


    @action(["put",'patch'],detail=True)
    def rdv_patient_duration(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        patient = get_object_or_404(Patient,patient=kwargs['pk'])
        serializer = self.get_serializer(patient, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

class ListOrthoView(viewsets.GenericViewSet,mixins.ListModelMixin):
    """
    Liste des orthophonistes disponilbe pour l'inscription
    """
    permission_classes  = [permissions.AllowAny]
    serializer_class = UserSerializer

    def get_queryset(self):
        queryset = User.objects.filter(is_ortho=True)
        return queryset



class UserRegistrationView(viewsets.GenericViewSet,mixins.CreateModelMixin):
    """
    POST: Endpoint pour l'inscription des utilistaeurs 
    """
    permission_classes = [permissions.AllowAny]
    serializer_class = UserCreateSerializer 

    def perform_create(self, serializer):
        user = serializer.save()
        Patient.objects.create(patient=user,ortho_id=self.request.data['ortho'])


class PasswordResetView(viewsets.GenericViewSet):
    permission_classes = [permissions.AllowAny]

    def get_serializer_class(self):
        if self.action == 'reset_password':
            return SendEmailResetSerializer
        elif self.action == "reset_password_confirm":
            return PasswordResetConfirmSerializer
        return self.serializer_class

    @action(['post'],detail=False,url_name="reset_password")
    def reset_password(self, request, *args, **kwargs):
        """
        Route: /api/user/password/reset_password/
        Check si l'email envoyé est correct si oui envoie un mail de rénitialisation 
        de mot de passe
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.get_user()
        context = {"user":user}
        PasswordResetEmail(request,context).send(to=[user.email])
        return Response(serializer.data)

    @action(["post"], detail=False)
    def reset_password_confirm(self, request, *args, **kwargs):
        """
        Permet à l'utilisateur de rentrer son nouveau mot de passe.
        Check si l'uid et le token envoyé sont correct.
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        serializer.user.set_password(serializer.data["new_password"])
        serializer.user.last_login = now()
        serializer.user.save()

        return Response(status=status.HTTP_204_NO_CONTENT)


