from django.shortcuts import  get_object_or_404
from rest_framework import generics,permissions,viewsets,status,mixins
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import UserSerializer,UserCreateSerializer,SendEmailResetSerializer
from .models import User,Patient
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
    serializer_class = SendEmailResetSerializer 
    permission_classes = [permissions.AllowAny]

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
        """
        sujet = "Rénitialisation de mot de passe"
        html_message = render_to_string("email_resetPassword.html", {'user': user})
        email = EmailMessage(sujet,html_message,to=[user.email])
        email.content_subtype = 'html'
        return email.send()






#class UserProfileListCreateView(generics.ListCreateAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[permissions.IsAuthenticated]
#
#    def perform_create(self, serializer):
#        user=self.request.user
#        serializer.save(user=user)
#
#
#class userProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
#    queryset=User.objects.all()
#    serializer_class=UserSerializer
#    permission_classes=[IsOwnerProfileOrReadOnly,permissions.IsAuthenticated]