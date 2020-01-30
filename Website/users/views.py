from django.shortcuts import  get_object_or_404
from django.conf import settings
from rest_framework import generics,permissions,viewsets,status,mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import UserSerializer,UserCreateSerializer,SendEmailResetSerializer
from .models import User,Patient
from .utils import encode_uid
from django.contrib.auth.tokens import default_token_generator
from Website.permissions import IsOrtho
from django.template.loader import render_to_string
from django.core.mail import EmailMessage

class ListPatientView(viewsets.GenericViewSet,mixins.ListModelMixin):
    """
    Liste des patients que l'orthophoniste connecté possède, pour la prise de rendez-vous
    dans l'agenda
    """
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    serializer_class = UserSerializer

    def get_queryset(self):
        queryset = User.objects.filter(is_active=True,Patient__ortho=self.request.user) 
        return queryset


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
    Endpoint pour l'inscription des utilistaeurs (Post uniquement)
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
 #       elif self.action == "reset_password_confirm":
 #           return 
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
        self.email_resetPassword(user)
        return Response(status=status.HTTP_202_ACCEPTED)

    def email_resetPassword(self,user):
        """
        Envoie un email de reset password
        Envoie dans l'url l'id transformé et un token
        """
        sujet = "Rénitialisation de mot de passe"
        context = {}
        context['user'] = user
        context["uid"] = encode_uid(user.pk)
        context["token"] = default_token_generator.make_token(user)
        context["url"] = settings.BASE_URL + 'user/reset_password/{uid}/{token}'.format(**context) 
        html_message = render_to_string("email_resetPassword.html", context)
        email = EmailMessage(sujet,html_message,to=[user.email])
        email.content_subtype = 'html'
        return email.send()

 #   @action(["post"], detail=False)
 #   def reset_password_confirm(self, request, *args, **kwargs):
 #       serializer = self.get_serializer(data=request.data)
 #       serializer.is_valid(raise_exception=True)

 #       serializer.user.set_password(serializer.data["new_password"])
 #       if hasattr(serializer.user, "last_login"):
 #           serializer.user.last_login = now()
 #       serializer.user.save()

 #       if settings.PASSWORD_CHANGED_EMAIL_CONFIRMATION:
 #           context = {"user": serializer.user}
 #           to = [get_user_email(serializer.user)]
 #           settings.EMAIL.password_changed_confirmation(self.request, context).send(to)
 #       return Response(status=status.HTTP_204_NO_CONTENT)

