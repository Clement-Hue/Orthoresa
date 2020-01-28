from rest_framework import serializers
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
    connecté
    """
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel","is_active",'is_ortho'] 

class OrthoSerializer(serializers.ModelSerializer):
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel"] 

    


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
        try:
            validate_password(password, user)
        except exceptions.ValidationError as e:
            errors['password'] = list(e.messages)
            if errors:
                raise serializers.ValidationError(erros)

        if not attrs['numero_tel'].isdigit():
            raise serializers.ValidationError({
                'numero_tel':'le numéro de téélphone ne doit contenir que des chiffres'
            })
        return attrs

    def create(self, validated_data):
        try:
            user = self.perform_create(validated_data)
        except IntegrityError:
            self.fail("cannot_create_user")
        return user

    def perform_create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

