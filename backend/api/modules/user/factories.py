import factory
from factory.django import DjangoModelFactory

from api.modules.user.models import User


class UserFactory(DjangoModelFactory):
    class Meta:
        model = User

    nom = factory.Faker("last_name")
    prenom = factory.Faker("first_name")
    numero_tel = ""
    password = factory.PostGenerationMethodCall('set_password', 'password123!')
    email = factory.Faker("email")
    is_active = True
