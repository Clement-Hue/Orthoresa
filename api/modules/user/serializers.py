from rest_framework import serializers


class UserSerializer(serializers.Serializer):
    nom = serializers.CharField()
    prenom = serializers.CharField()
    email = serializers.EmailField()
    numero_tel = serializers.CharField(allow_blank=True)



class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField()
    password = serializers.CharField()

