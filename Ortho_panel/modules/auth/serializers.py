from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

class ForgetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()


class ResetPasswordSerializer(serializers.Serializer):
    password = serializers.CharField(validators=[validate_password])
    uid = serializers.CharField()
    token = serializers.CharField()
