from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoException
from django.db import models
from rest_framework.exceptions import ValidationError


class UserManager(BaseUserManager):
    def create_user(self, nom, prenom, email, numero_tel=None, password=None,
                    is_active=False, is_admin=False, is_ortho=False,
                    is_staff=False):
        user_obj = self.model()
        user_obj.email = self.normalize_email(email)
        user_obj.nom = nom.title()
        user_obj.prenom = prenom.title()
        user_obj.set_password(password)
        user_obj.is_active = is_active
        user_obj.is_admin = is_admin
        user_obj.is_staff = is_staff
        user_obj.is_ortho = is_ortho
        user_obj.numero_tel = numero_tel
        user_obj.save()
        return user_obj


    def create_superuser(self, nom, prenom, email, numero_tel, password):
        super_user = self.create_user(nom, prenom, email, numero_tel, password,
                                      is_active=True, is_admin=True,
                                      is_ortho=False, is_staff=True)
        super_user.is_superuser = True
        return super_user

    def create(self, **kwargs):
        return self.create_user(**kwargs)


class User(AbstractBaseUser):
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    numero_tel = models.CharField(max_length=10, blank=True)
    email = models.EmailField(unique=True, max_length=255, error_messages={
        "unique": "Cette adresse email existe déjà"
    })
    is_active = models.BooleanField(default=False)
    is_admin = models.BooleanField(default=False)
    is_ortho = models.BooleanField(default=False)
    is_staff = models.BooleanField(default=False)
    date_inscription = models.DateTimeField(auto_now_add=True)
    reception_mail = models.BooleanField(default=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['nom', 'prenom', "numero_tel"]

    objects = UserManager()

    def __str__(self):
        return self.nom

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def has_perm(self, perm, obj=None):
        return True

    def has_module_perms(self, app_label):
        return True

    def clean(self):
        if self.numero_tel != "" and not self.numero_tel.isdigit():
            raise ValidationError(
                {"numeroTel": 'le numéro de téléphone est incorrect'})
        self.email = BaseUserManager.normalize_email(self.email)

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

    def set_is_active(self, value):
        if self.is_active is True:
            raise ValidationError("Le patient est déjà active")
        self.is_active = value

    def set_password(self, raw_password):
        try:
            validate_password(raw_password, self)
        except DjangoException as e:
            raise ValidationError({"password": list(e.messages)})
        super().set_password(raw_password)
