from rest_framework import serializers


class OrthoSerializer(serializers.Serializer):
    nom = serializers.CharField()
    prenom = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    numero_tel = serializers.CharField(allow_blank=True)
    id = serializers.IntegerField(read_only=True)

