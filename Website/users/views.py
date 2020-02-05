from django.shortcuts import  get_object_or_404
from rest_framework.views import APIView 
from rest_framework.generics import ListAPIView
from rest_framework import serializers
from rest_framework import generics,permissions,viewsets,status,mixins
from rest_framework.response import Response
from .models import User,Patient
from .services import create_patient, initiate_reset_password, reset_password 
from Website.mixins import ApiErrorsMixin


class PatientRegistrationView(ApiErrorsMixin,APIView):
    """
    Endpoint pour l'inscription des patients 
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
        return Response(status=status.HTTP_201_CREATED)
        


class ListeOrthoView(ApiErrorsMixin,ListAPIView):
    """
    Liste des orthophoniste disponible que le patient doit selectionner lors
    de l'inscription
    """
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ['id','nom','prenom']
    
    serializer_class = OutputSerializer
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.filter(is_ortho=True)
    


class InitiateResetPasswordView(ApiErrorsMixin,APIView):
    """
    Check si l'email envoyé est correct si oui envoie un mail de rénitialisation 
    de mot de passe
    """
    permission_classes = [permissions.AllowAny]
    class InputSerializer(serializers.Serializer):
        email = serializers.EmailField()

        def get_user(self ):
            user = get_object_or_404(User,email=self.data.get('email'))
            if not user.has_usable_password():
                raise serializers.ValidationError('password invalide')
            return user
    
    def post(self,request,*args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        initiate_reset_password(request=request,**serializer.validated_data)
        return Response(status=status.HTTP_202_ACCEPTED)

class ResetPasswordView(ApiErrorsMixin,APIView):
    """
    Permet à l'utilisateur de rentrer son nouveau mot de passe.
    Check si l'uid et le token envoyé sont correct.
    """
    permission_classes = [permissions.AllowAny]
    class InputSerializer(serializers.Serializer):
        password = serializers.CharField()
        uid = serializers.CharField()
        token = serializers.CharField()

    def post(self,request,*args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reset_password(**serializer.validated_data)
        return Response(status=status.HTTP_202_ACCEPTED)
        
