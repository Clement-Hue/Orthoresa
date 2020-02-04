from django.shortcuts import  get_object_or_404
from rest_framework.views import APIView 
from rest_framework.generics import ListAPIView
from rest_framework import serializers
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
from .services import create_patient 


class PatientRegistrationView(APIView):
    """
    POST: Endpoint pour l'inscription des utilistaeurs 
    """

    permission_classes = [permissions.AllowAny]

    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        numero_tel = serializers.CharField(required=False,allow_blank=True)
        email = serializers.EmailField()
        password = serializers.CharField()
        ortho_id = serializers.IntegerField()

    def post(self,request,*args, **kwargs):
        data = request.data 
        serializer = self.InputSerializer(data=data)
        serializer.is_valid(raise_exception=True) 
        patient = create_patient(**serializer.validated_data)
        data = {
            "nom": patient.nom,
            "prenom": patient.prenom
        }
        return Response(data=data, status=status.HTTP_201_CREATED)
        


class ListeOrthoView(ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ['id','nom','prenom']
    
    serializer_class = OutputSerializer
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.filter(is_ortho=True)
    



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


