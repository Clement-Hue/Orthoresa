from rest_framework import serializers
from django.shortcuts import  get_object_or_404
from django.core import exceptions
from .models import User,Patient 
from django.contrib.auth.password_validation import validate_password 

class PatientSerializers(serializers.ModelSerializer):
    class Meta:
        model =  Patient 
        fields = '__all__'


class UserSerializer(serializers.ModelSerializer):
    """
    Utilisé pour l'affichage des patientns que possède l'orthophoniste 
    connecté.
    Et pour l'affichage des orthophoniste disponible lors de l'inscription
    """
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel","is_active",'is_ortho'] 

 


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(style={"input_type": "password"}, write_only=True)

    default_error_messages = {
        "cannot_create_user": "imposible d'enregister l'utilisateur"
    }

    class Meta:
        model = User
        fields = ['nom','prenom',"email","numero_tel","password"]

    def validate(self, attrs):
        user = User(**attrs)
        password = attrs.get("password")
        errors = {}
        try:
            validate_password(password, user)
        except exceptions.ValidationError as e:
            errors['password'] = list(e.messages)
            if errors:
                raise serializers.ValidationError(errors)
        return attrs


    def validate_numero_tel(self,value):
        if value != "" and not value.isdigit(): 
            raise serializers.ValidationError({
                'numero_tel':'le numéro de téélphone ne doit contenir que des chiffres'
            })
        return value


    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user


class SendEmailResetSerializer(serializers.Serializer ):
    email = serializers.EmailField()

    def get_user(self ):
        user = get_object_or_404(User,email=self.data.get('email'))
        if not user.has_usable_password():
            raise serializers.ValidationError('password invalide')
        return user

