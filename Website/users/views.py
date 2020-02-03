from django.shortcuts import  get_object_or_404
from django.utils.timezone import now
from django.conf import settings
from rest_framework import generics,permissions,viewsets,status,mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import ListeOrthoSerializer,UserCreateSerializer,SendEmailResetSerializer, PasswordResetConfirmSerializer,\
    PatientCreateSerializer
from .models import User,Patient
from Website.permissions import IsOrtho
from .emails import PasswordResetEmail,ActivationEmail


class PatientRegistrationView(viewsets.GenericViewSet,mixins.CreateModelMixin):
    """
    POST: Endpoint pour l'inscription des utilistaeurs 
    """
    permission_classes = [permissions.AllowAny]
    serializer_class = UserCreateSerializer 
    queryset = User.objects.filter(is_ortho=True)

    def get_serializer_class(self):
        if self.action == 'liste_ortho':
            return ListeOrthoSerializer
        return self.serializer_class


    def perform_create(self, ModelUser_serializer):
        """
        Enregistre le patient dans la table User et la table Patient
        """
        ortho = self.request.data['ortho']
        ModelPatient_serializer = PatientCreateSerializer(data={"ortho":ortho})
        ModelPatient_serializer.is_valid(raise_exception=True)
        user = ModelUser_serializer.save()
        ModelPatient_serializer.save(patient=user)

    @action(['get'],detail=False)
    def liste_ortho(self,request,*args,**kwargs):
        """
        Liste des orthophonistes disponilbe pour l'inscription
        """
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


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


