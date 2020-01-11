from rest_framework import serializers
from .models import User,Patient 

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model =  User
        fields = ["id",'nom','prenom',"is_active"] 

class PatientSerializers(serializers.ModelSerializer):
    class Meta:
        model =  Patient 
        fields = '__all__'
