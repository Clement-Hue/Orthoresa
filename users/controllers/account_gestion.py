from rest_framework import serializers, status, permissions
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from users.models.querysets import get_user_from_email
from users.models.user import User
from users.services.user_service import update_user, change_password, \
    initiate_reset_password, \
    reset_password, supprime_user


class UserDetailView(ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = User
            fields = ['nom', 'prenom', 'email', "numero_tel"]

    serializer_class = OutputSerializer

    def get(self, request, *args, **kwargs):
        serializer = self.OutputSerializer(request.user)
        return Response(serializer.data)


class UserUpdateView(APIView):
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
            "nom": user.nom, "prenom": user.prenom, "email": user.email,
            "numero_tel": user.numero_tel
        }
        return Response(data=data, status=status.HTTP_200_OK)


class UserChangePasswordView(APIView):
    class InputSerializer(serializers.Serializer):
        old_password = serializers.CharField()
        new_password = serializers.CharField()

    def put(self, request, *args, **kwargs):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        change_password(user=request.user, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


class InitiateResetPasswordView(APIView):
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


class ResetPasswordView(APIView):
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


class UserSupprimeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        supprime_user(user=request.user)
        return Response(status=status.HTTP_200_OK)
