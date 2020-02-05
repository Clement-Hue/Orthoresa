from django.db import transaction
from django.shortcuts import  get_object_or_404
from django.contrib.auth.password_validation import validate_password 
from django.db.models import Q
from rest_framework.exceptions import ValidationError
from django.core import exceptions 
from .models import User,Patient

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
        raise ValidationError('le numéro de téélphone ne doit contenir que des chiffres')
    try:
        validate_password(password)
    except exceptions.ValidationError as e:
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
    patient = Patient(patient=user,ortho=ortho)
    patient.full_clean()
    patient.save()
    return user 
