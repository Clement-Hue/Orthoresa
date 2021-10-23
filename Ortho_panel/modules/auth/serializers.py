from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken, UntypedToken
from Website import settings
from jwt import decode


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

    # nouveau refresh token a chaque refresh de page
    def validate(self, attrs):
        refresh = RefreshToken(attrs['token'])
        refresh.set_jti()
        refresh.set_exp()

        UntypedToken(attrs['token'])
        data = decode(attrs['token'],
                      settings.SECRET_KEY, algorithms=['HS256'])
        data['refresh'] = str(refresh)
        return data
