from django.contrib.auth.base_user import BaseUserManager, AbstractBaseUser
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import models

from api.core.models import BaseModel
from api.core.validators.others import numero_tel_validator


class UserManager(BaseUserManager):
    def create_user(self, nom, prenom, email, numero_tel="", password=None
                    , is_active=False, is_admin=False, is_ortho=False):
        user_obj = self.model(prenom=prenom, nom=nom, is_active=is_active,
                              is_admin=is_admin, is_ortho=is_ortho,
                              numero_tel=numero_tel)
        user_obj.email = self.normalize_email(email)
        user_obj.set_password(password)
        user_obj.save()
        return user_obj

    def create_superuser(self, nom, prenom, email, numero_tel, password):
        super_user = self.create_user(nom, prenom, email, numero_tel, password,
                                      is_active=True, is_admin=True,
                                      is_ortho=False)
        super_user.is_superuser = True
        return super_user

    def create(self, **kwargs):
        return self.create_user(**kwargs)


class User(AbstractBaseUser, BaseModel):
    class Meta:
        db_table = "user"

    password = models.CharField(max_length=128)
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    numero_tel = models.CharField(max_length=10, blank=True,
                                  validators=[numero_tel_validator])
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
            raise ValidationError("Le patient est déjà active",
                                  code="already-activated")
        self.is_active = True

    def clean_prenom(self, value, old_value):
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
