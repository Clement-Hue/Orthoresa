from datetime import timedelta

from django.apps import apps

from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

from django.db import models, transaction

from Ortho_panel.core.models import BaseModel
from Ortho_panel.core.validators.others import numero_tel_validator, rdv_duration_validator


class UserManager(BaseUserManager):
    def create_user(self, nom, prenom, email, numero_tel="", password=None
                    , is_active=False, is_admin=False, is_ortho=False ):
        user_obj = self.model(prenom=prenom, nom=nom, is_active=is_active,
                              is_admin=is_admin, is_ortho=is_ortho,
                              numero_tel=numero_tel)
        user_obj.email = self.normalize_email(email)
        user_obj.set_password(password)
        user_obj.save()
        return user_obj

    def create_ortho(self, **kwargs):
        ortho_user = self.create_user(is_ortho=True, **kwargs)
        HoraireJour = apps.get_model("Ortho_panel", "HoraireJour")
        ParametreOrtho = apps.get_model("Ortho_panel", "ParametreOrtho")
        lundi = HoraireJour.objects.create()
        mardi = HoraireJour.objects.create()
        mercredi = HoraireJour.objects.create()
        jeudi = HoraireJour.objects.create()
        vendredi = HoraireJour.objects.create()
        samedi = HoraireJour.objects.create()
        ParametreOrtho.objects.create(
            lundi=lundi, mardi=mardi, mercredi=mercredi, jeudi=jeudi, vendredi=vendredi,
            samedi=samedi, ortho=ortho_user)
        return ortho_user

    def create_superuser(self, nom, prenom, email, numero_tel, password):
        super_user = self.create_user(nom, prenom, email, numero_tel, password,
                                      is_active=True, is_admin=True, is_ortho=False)
        super_user.is_superuser = True
        return super_user

    @transaction.atomic
    def create_patient(self, ortho: User, details=None, **kwargs):
        if details is None:
            details = {}
        patient = self.create_user(is_ortho=False, **kwargs)
        PatientDetails.objects.create(patient=patient, ortho=ortho, **details)
        return patient

    def create(self, **kwargs):
        return self.create_user(**kwargs)


class User(AbstractBaseUser, BaseModel):
    class Meta:
        db_table = "user"

    password = models.CharField(max_length=128)
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    numero_tel = models.CharField(max_length=10, blank=True, validators=[numero_tel_validator])
    email = models.EmailField(unique=True, max_length=255, error_messages={
        "unique": "Cette adresse email existe déjà"
    })
    is_active = models.BooleanField(default=False)
    is_admin = models.BooleanField(default=False)
    is_ortho = models.BooleanField(default=False)
    date_inscription = models.DateTimeField(auto_now_add=True)
    reception_mail = models.BooleanField(default=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['nom', 'prenom', "numero_tel"]

    objects = UserManager()

    def validate_and_set_password(self, raw_password):
        try:
            validate_password(raw_password)
        except ValidationError as e:
            raise ValidationError({"password": e})
        self.set_password(raw_password)

    def activate(self):
        if self.is_active is True:
            raise ValidationError("Le patient est déjà active", code="already-activated")
        self.is_active = True

    def clean_prenom(self,value, old_value):
        return value.title()

    def clean_nom(self, value, old_value):
        return value.title()

    def owner(self, user: User):
        return self.id == user.id

    def __str__(self):
        return self.nom



    @property
    def group_name(self):
        """
        Returns a group name based on the user's id to be used by Django Channels.
        """
        return f"user_{self.id}"

    def get_full_name(self):
        """
        Returns the first_name plus the last_name, with a space in between.
        """
        full_name = '%s %s' % (self.prenom, self.nom)
        return full_name.strip()

    def get_short_name(self):
        "Returns the short name for the user."
        return self.prenom

    def clean_and_create(self, **kwargs):
        self.validate_and_set_password(self.password)
        super().clean_and_create(**kwargs)


class PatientDetails(BaseModel):
    class Meta:
        db_table = "patient_details"

    patient = models.OneToOneField(
        User, on_delete=models.CASCADE, primary_key=True, related_name='details')
    ortho = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='patients')
    rdv_duration = models.DurationField(default=timedelta(minutes=30), validators=[rdv_duration_validator])
    pseudo = models.CharField(default='', max_length=255)


    def __str__(self):
        return self.patient.nom


    def clean_pseudo(self, value, old_value):
        if not value:
            return f"{self.patient.prenom} {self.patient.nom}"
        return value
