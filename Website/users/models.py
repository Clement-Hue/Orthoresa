from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager ,PermissionsMixin 
from django.utils.translation import gettext as _
from django.db.models import Q
from datetime import timedelta
# Create your models here.

class UserManager(BaseUserManager):
    def create_user(self,nom,prenom, email,numero_tel =None,password= None, is_active = False, is_admin=False,is_ortho = False ,is_staff=False):
        if not email:
            raise ValueError("Une adresse mail est obligatoire")
        if not password:
            raise ValueError("Un mot de passe est obligatoire")
        if not nom:
            raise ValueError('Le nom est obligatoire')
        if not prenom:
            raise ValueError('Le prénom est obligatoire')
        user_obj = self.model()
        user_obj.email = self.normalize_email(email)
        user_obj.nom = nom
        user_obj.prenom = prenom
        user_obj.set_password(password)
        user_obj.is_active = is_active
        user_obj.is_admin = is_admin
        user_obj.is_staff = is_staff
        user_obj.is_ortho = is_ortho
        user_obj.numero_tel = numero_tel
        user_obj.is_superuser = True
        user_obj.save()
        return user_obj

    def create_ortho(self,nom,prenom,email,password):
        ortho_user = self.create_user(nom,prenom,email,password,is_active = True,is_ortho = True)
        return ortho_user 

    def create_admin(self,nom,prenom,email,password):
        ortho_user = self.create_user(nom,prenom,email,password,is_active = True,is_admin = True,is_staff = True,is_ortho = True)
        return ortho_user 

    def create_superuser(self,nom,prenom,email,numero_tel,password):
        super_user = self.create_user(nom,prenom,email,numero_tel,password,is_active = True, is_admin=True,is_ortho=True,is_staff=True)
        return super_user 


class User(AbstractBaseUser):
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    numero_tel = models.CharField(max_length=10,blank=True)
    email = models.EmailField(unique=True, max_length = 255)
    is_active = models.BooleanField(default=False)
    is_admin = models.BooleanField(default=False)
    is_ortho = models.BooleanField(default = False)
    is_staff = models.BooleanField(default = False)
    date_inscription = models.DateTimeField(auto_now_add=True)


    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['nom','prenom',"numero_tel"]

    objects = UserManager()


    def __str__(self):
        return self.nom


    def has_perm(self,perm,obj=None):
        return True

    def has_module_perms(self,app_label):
        return True
       

    def clean(self):
        super(User, self).clean()
        self.email = self.__class__.objects.normalize_email(self.email)

    def get_full_name(self):
        """
        Returns the first_name plus the last_name, with a space in between.
        """
        full_name = '%s %s' % (self.prenom, self.nom)
        return full_name.strip()

    def get_short_name(self):
        "Returns the short name for the user."
        return self.prenom

    def email_user(self, subject, message, from_email=None, **kwargs):
        """
        Sends an email to this User.
        """
        send_mail(subject, message, from_email, [self.email], **kwargs)


class Patient(models.Model):
    patient = models.OneToOneField(User,on_delete=models.CASCADE,primary_key=True, related_name='Patient')
    ortho = models.ForeignKey(User,on_delete=models.CASCADE,related_name='Ortho')
    rdv_duration = models.DurationField(default=timedelta(minutes=30))


    def __str__(self):
        return self.patient.nom + ' Ortho:' + self.ortho.nom