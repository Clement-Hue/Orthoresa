from rest_framework import serializers
from django.shortcuts import  get_object_or_404
from django.core import exceptions
from .models import User,Patient 
from django.contrib.auth.password_validation import validate_password 
from django.contrib.auth.tokens import default_token_generator
from .utils import decode_uid

class PatientSerializers(serializers.ModelSerializer):
    class Meta:
        model =  Patient 
        fields = '__all__'


class PatientManagementSerializer(serializers.ModelSerializer):
    patient_info =  serializers.SerializerMethodField()
    class Meta:
        model =  User
        fields = ["id",'nom','prenom','email',"numero_tel","is_active","patient_info"] 


    def get_patient_info(self, obj):
        print(obj)
        patient = PatientSerializers(obj.Patient, many=False).data
        return patient 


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
    """
    Utilisé lors de l'inscription.
    Vérifie si le mot de passe est valide, si il n'y a pas d'erreur d'intégrité
    et si le numéro de téléphone est correct
    """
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
            raise serializers.ValidationError({"password": list(e.messages)})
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
    """
    Utilisé pour le reset de password.
    Vérifie si le mail entré existe
    """
    email = serializers.EmailField()

    def get_user(self ):
        user = get_object_or_404(User,email=self.data.get('email'))
        if not user.has_usable_password():
            raise serializers.ValidationError('password invalide')
        return user


class PasswordResetConfirmSerializer(serializers.Serializer):
    """
    Utlisié quand l'utilisateur a entré son nouveau mot de passe.
    Vérifie si le nouveau mot de passe, l'uid et le token passé
    sont corrects.
    """
    new_password = serializers.CharField(style={"input_type": "password"})
    uid = serializers.CharField()
    token = serializers.CharField()

    default_error_messages = {
        "invalid_token": "Le token est invalide" ,
        "invalid_uid": "L'id de cet utilisateur n'existe pas" 
    }

    def validate(self, attrs):
        # vérification du nouveau mot de passe
        user = self.context["request"].user 
        password = attrs.get("new_password")
        try:
            validate_password(password, user)
        except exceptions.ValidationError as e:
            raise serializers.ValidationError({"new_password": list(e.messages)})

            
        # Vérification de l'uid
        try:
            uid = decode_uid(self.initial_data.get("uid", ""))
            self.user = User.objects.get(pk=uid)
        except (User.DoesNotExist, ValueError, TypeError, OverflowError):
            key_error = "invalid_uid"
            raise serializers.ValidationError(
                {"uid": [self.error_messages[key_error]]}, code=key_error
            )

        # Vérification du token
        is_token_valid = default_token_generator.check_token(
            self.user, attrs.get("token", "")
        )
        if not is_token_valid:
            key_error = "invalid_token"
            raise serializers.ValidationError(
                {"token": [self.error_messages[key_error]]}, code=key_error
            )
        return attrs 