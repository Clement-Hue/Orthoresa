from rest_framework import serializers
from .models import User,Patient 

class PatientSerializers(serializers.ModelSerializer):
    class Meta:
        model =  Patient 
        fields = '__all__'


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel","is_active",'is_ortho'] 

class OrthoSerializer(serializers.ModelSerializer):
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel"] 

    


