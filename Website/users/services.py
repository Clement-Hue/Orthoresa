from django.db import transaction
from django.contrib.auth.tokens import default_token_generator
from django.shortcuts import  get_object_or_404
from django.contrib.auth.password_validation import validate_password 
from django.core.exceptions import ValidationError 
from .models import User,Patient
from .emails import PasswordResetEmail
from .utils import decode_uid

def create_user(*,
                email: str,
                password: str=None,
                nom: str,
                prenom:str,
                numero_tel:str,
                ) -> User:

    if User.objects.filter(email=email).exists():
        raise ValidationError({"email":"Adresse mail déjà existante"})

    if numero_tel != "" and not numero_tel.isdigit(): 
        raise ValidationError({"numero_tel":'le numéro de téélphone ne doit contenir que des chiffres'})
    try:
        validate_password(password)
    except ValidationError as e:
        raise ValidationError({"password": list(e.messages)})
    
    user = User.objects.create(email=email, password=password,numero_tel=numero_tel,nom=nom,prenom=prenom)
    return user

def create_patient(*,
                    email: str,
                    password: str=None,
                    nom: str,
                    prenom:str,
                    numero_tel:str,
                    ortho_id:int
                    ) -> User:

    ortho = get_object_or_404(User,id=ortho_id)
    if ortho.is_ortho is not True:
        raise ValidationError("Veuillez choisir une orthophoniste")  
    user = create_user(email=email,password=password,nom=nom,prenom=prenom,numero_tel=numero_tel)
    patient = Patient.objects.create(patient=user,ortho=ortho)
    return user 


def initiate_reset_password(*,
                    email:str,
                    request
                    ) -> User:
    user = get_object_or_404(User,email=email)
    if not user.has_usable_password():
        raise ValidationError('password invalide')
    context = {"user":user}
    PasswordResetEmail(request,context).send(to=[user.email])
    return user

def reset_password(*,
                    password:str,
                    uid:str,
                    token:str
                    ) -> User:
    try:
        uid = decode_uid(uid)
        user = User.objects.get(pk=uid)
    except (User.DoesNotExist, ValueError, TypeError, OverflowError):
        raise ValidationError({"uid":"L'utilisateur n'existe pas"})

    is_token_valid = default_token_generator.check_token(user,token)
    if not is_token_valid:
        raise ValidationError({"token":"Le token est invalide"})

    try:
        validate_password(password, user)
    except ValidationError as e:
        raise ValidationError({"new_password": list(e.messages)})
    
    user.set_password(password)
    user.save()
    return user 
