from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken


class ForgetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()


class ResetPasswordSerializer(serializers.Serializer):
    password = serializers.CharField(validators=[validate_password])
    uid = serializers.CharField()
    token = serializers.CharField()


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    errorMessage = "Adresse email ou mot de passe incorrect"
    default_error_messages = {
        'no_active_account': {"email": errorMessage, "password": errorMessage}
    }


class MyVerifyTokenSerializer(serializers.Serializer):
    token = serializers.CharField()

    def validate(self, attrs):
        refresh = RefreshToken(attrs['token'])
        data = refresh.payload
        refresh.set_jti()
        refresh.set_exp()
        refresh.set_iat()
        data['refresh'] = str(refresh)
        return data
