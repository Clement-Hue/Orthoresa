from axes.decorators import axes_dispatch
from django.utils.decorators import method_decorator
from jwt import decode
from rest_framework import permissions, status
from rest_framework import serializers
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import UntypedToken, RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView, TokenVerifyView

from Ortho_panel.models.querysets import get_notifications
from Website import settings
from users.models.user import User
from users.services.user_service import (create_patient, create_ortho)


@method_decorator(axes_dispatch, name='dispatch')
class MyTokenObtainPairView(TokenObtainPairView):
    """
    Permet l'authentification et renvoie le token, le refresh token et le role de l'utilisateur
    """

    class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
        errorMessage = "Adresse email ou mot de passe incorrect"
        default_error_messages = {
            'no_active_account': {"email": errorMessage, "password": errorMessage}
        }

    serializer_class = MyTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.user
        data = serializer.validated_data
        data["isOrtho"] = user.is_ortho
        if user.is_ortho:
            data['notifications'] = get_notifications(ortho=user)
        return Response(data=data, status=status.HTTP_200_OK)


class MyTokenVerifyView(TokenVerifyView):
    class InputSerializer(serializers.Serializer):
        token = serializers.CharField()

        # nouveau refresh token a chaque refresh de apge
        def validate(self, attrs):
            refresh = RefreshToken(attrs['token'])
            refresh.set_jti()
            refresh.set_exp()

            UntypedToken(attrs['token'])
            data = decode(attrs['token'],
                          settings.SECRET_KEY, algorithms=['HS256'])
            data['refresh'] = str(refresh)
            return data

    def post(self, request, *args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
        except TokenError as e:
            raise InvalidToken(e.args[0])
        user_id = serializer.validated_data.get("user_id")
        data = {
            'notifications': get_notifications(ortho=user_id),
            "refresh": serializer.validated_data.get('refresh'),
            "isOrtho": User.objects.get(pk=user_id).is_ortho
        }
        return Response(data=data, status=status.HTTP_200_OK)


class PatientRegistrationView(APIView):
    """
    Endpoint pour l'inscription des patients 
    """
    permission_classes = [permissions.AllowAny]

    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        numero_tel = serializers.CharField(required=False, allow_blank=True)
        email = serializers.EmailField()
        password = serializers.CharField()
        ortho = serializers.PrimaryKeyRelatedField(queryset=User.objects.filter(is_ortho=True),
                                                   error_messages={
                                                       "null": "Veuillez selectionner une orthophoniste"})

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        create_patient(**serializer.validated_data)
        return Response(status=status.HTTP_201_CREATED)


class OrthoRegistrationView(APIView):
    """
    Endpoint pour l'inscription des orthos
    """
    permission_classes = [permissions.AllowAny]

    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        numero_tel = serializers.CharField(required=False, allow_blank=True)
        email = serializers.EmailField()
        password = serializers.CharField()

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        create_ortho(**serializer.validated_data)
        return Response(status=status.HTTP_201_CREATED)


class ListeOrthoView(ListAPIView):
    """
    Liste des orthophoniste disponible que le patient doit selectionner lors
    de l'inscription
    """

    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ['id', 'nom', 'prenom']

    serializer_class = OutputSerializer
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.filter(is_ortho=True, is_active=True)
