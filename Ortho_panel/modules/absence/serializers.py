from rest_framework import serializers

class AbsSerializer(serializers.Serializer):
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    raison = serializers.CharField(allow_blank=True)
    id = serializers.IntegerField(read_only=True)


