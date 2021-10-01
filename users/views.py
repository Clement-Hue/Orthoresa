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

from Ortho_panel.shared.querysets import get_notifications
from Website import settings
from Website.mixins import ApiErrorsMixin
from .models import User
from .querysets import get_user_from_email
from .services import (create_patient, create_ortho, initiate_reset_password,
                       reset_password,
                       update_user, change_password, supprime_user)


@method_decorator(axes_dispatch, name='dispatch')
class MyTokenObtainPairView(TokenObtainPairView):
    """
    Permet l'authentification et renvoie le token, le refresh token et le role de l'utilisateur
    """
    class MyTokenObtainPairSerializer (TokenObtainPairSerializer):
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


class UserDetailView(ApiErrorsMixin, ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ['nom', 'prenom', 'email', "numero_tel"]

    serializer_class = OutputSerializer

    def get(self, request, *args, **kwargs):
        serializer = self.OutputSerializer(request.user)
        return Response(serializer.data)


class UserUpdateView(ApiErrorsMixin, APIView):
    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        email = serializers.EmailField()
        numero_tel = serializers.CharField(required=False, allow_blank=True)

    def put(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = update_user(user=request.user, **serializer.validated_data)
        data = {
            "nom": user.nom, "prenom": user.prenom, "email": user.email, "numero_tel": user.numero_tel
        }
        return Response(data=data, status=status.HTTP_200_OK)


class UserChangePasswordView(ApiErrorsMixin, APIView):
    class InputSerializer(serializers.Serializer):
        old_password = serializers.CharField()
        new_password = serializers.CharField()

    def put(self, request, *args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        change_password(user=request.user, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


class PatientRegistrationView(ApiErrorsMixin, APIView):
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
                                                   error_messages={"null": "Veuillez selectionner une orthophoniste"})

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        create_patient(**serializer.validated_data)
        return Response(status=status.HTTP_201_CREATED)


class OrthoRegistrationView(ApiErrorsMixin, APIView):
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


class ListeOrthoView(ApiErrorsMixin, ListAPIView):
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


class InitiateResetPasswordView(ApiErrorsMixin, APIView):
    """
    Check si l'email envoyé est correct si oui envoie un mail de rénitialisation 
    de mot de passe
    """
    permission_classes = [permissions.AllowAny]

    class InputSerializer(serializers.Serializer):
        email = serializers.EmailField()

    def post(self, request, *args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data.pop('email')
        user = get_user_from_email(email=email)
        initiate_reset_password(user=user)
        return Response(status=status.HTTP_202_ACCEPTED)


class ResetPasswordView(ApiErrorsMixin, APIView):
    """
    Permet à l'utilisateur de rentrer son nouveau mot de passe.
    Check si l'uid et le token envoyé sont correct.
    """
    permission_classes = [permissions.AllowAny]

    class InputSerializer(serializers.Serializer):
        password = serializers.CharField()
        uid = serializers.CharField()
        token = serializers.CharField()

    def post(self, request, *args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reset_password(**serializer.validated_data)
        return Response(status=status.HTTP_202_ACCEPTED)


class UserSupprimeView(ApiErrorsMixin, APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        supprime_user(user=request.user)
        return Response(status=status.HTTP_200_OK)
