from datetime import datetime

import pytest
import pytz
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import Rendez_vous
from users.admin import User
from rest_framework.test import APIClient

@pytest.fixture(autouse=True)
def set_test_settings(settings):
    settings.CHANNEL_LAYERS = {
        "default": {
            "BACKEND": "channels.layers.InMemoryChannelLayer"
        },
    }
    settings.BROKER_BACKEND = 'memory'
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.CELERY_TASK_EAGER_PROPAGATES = True

@pytest.fixture
def api_client():
    return APIClient()

@pytest.fixture
def patient_factory(db, api_client):
    def create_patient( prenom: str, nom: str,ortho: int,  email: str =  "test@hotmail.fr",
                      password: str = "password123!", numero_tel: str = "",
                      ):
        api_client.post(reverse("patient_registration"), {
            "prenom": prenom, "nom": nom, "email": email,
            "password": password, "numero_tel": numero_tel,
            "ortho": ortho
        })
        patient = User.objects.get(prenom=prenom, nom=nom)
        patient.is_active = True
        patient.save()
        return patient
    return create_patient

@pytest.fixture
def ortho_factory(db, api_client):
    def create_ortho( prenom: str, nom: str, email: str =  "test@hotmail.fr",
            password: str = "password123!", numero_tel: str = ""
    ):
        api_client.post(reverse("ortho_registration"), {
            "prenom": prenom, "nom": nom, "email": email,
            "password": password, "numero_tel": numero_tel
        })
        ortho = User.objects.get(prenom=prenom, nom=nom)
        ortho.is_active = True
        ortho.save()
        return ortho
    return create_ortho

@pytest.fixture
def client_factory(db, api_client):
    def auth_api(user: User):
        token = RefreshToken.for_user(user=user)
        api_client.credentials(HTTP_AUTHORIZATION=f"Bearer {token.access_token}")
        return api_client
    return auth_api


@pytest.fixture
def ortho_1(db, ortho_factory):
    return ortho_factory(prenom="Pierre", nom="Rala", email="pierre@hotmail.fr")

@pytest.fixture
def ortho_2(db, ortho_factory):
    return ortho_factory(prenom="Christelle", nom="Falo", email="ortho2@hotmail.fr")

@pytest.fixture
def patient1_ortho1(db, ortho_1, patient_factory):
    return patient_factory(prenom="Marie", nom="Dupret", ortho=ortho_1.id)

@pytest.fixture
def patient1_ortho2(db, ortho_2, patient_factory):
    return patient_factory(prenom="Philippe", nom="Raoul", email="patient1@hotmail.fr" ,ortho=ortho_2.id)

@pytest.fixture
def patient1_ortho1_client(db, patient1_ortho1, client_factory):
    return client_factory(patient1_ortho1)

@pytest.fixture
def ortho1_client(client_factory, ortho_1):
    return client_factory(ortho_1)

@pytest.fixture
def ortho2_client(client_factory, ortho_2):
    return client_factory(ortho_2)

@pytest.fixture
def param():
    data = {}
    for jour in ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', "samedi"]:
        data[jour] = {
            "jour_on_off": True,
            "debut_jour": "09:00:00",
            "fin_jour": "18:00:00",
            "debut_pause_midi": "12:00:00",
            "fin_pause_midi": "14:00:00",
        }
    return data

@pytest.fixture()
def rdv(patient1_ortho1, patient1_ortho2):
    return [Rendez_vous.objects.create( debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
                        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        commentaire= "", patient= patient1_ortho1, pris_par= Rendez_vous.Role.PATIENT,
        confirme= False
    ),
    Rendez_vous.objects.create( debut=datetime(year=2021, month=1,
                                               day=1, hour=10, minute=20, tzinfo=pytz.UTC),
                                fin=datetime(year=2021, month=1,
                                             day=1, hour=10, minute=50, tzinfo=pytz.UTC),
                                commentaire= "un commentaire", patient= patient1_ortho1,
                                confirme= True
                                ),
    Rendez_vous.objects.create( debut=datetime(year=2021, month=1,
                                               day=20, hour=14, minute=0, tzinfo=pytz.UTC),
                                fin=datetime(year=2021, month=1,
                                             day=20, hour=14, minute=20, tzinfo=pytz.UTC),
                                commentaire= "", patient= patient1_ortho1,
                                confirme= False
                                ),
    Rendez_vous.objects.create(debut=datetime(year=2021, month=1,
                                              day=2, hour=14, minute=0,
                                              tzinfo=pytz.UTC),
                               fin=datetime(year=2021, month=1,
                                            day=2, hour=14, minute=20,
                                            tzinfo=pytz.UTC),
                               commentaire="", patient=patient1_ortho2,
                               confirme=False
                               )
    ]

@pytest.fixture()
def abs(ortho_1, ortho_2):
    return [Absence.objects.create(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        raison='', ortho=ortho_1
    ),Absence.objects.create(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=50, tzinfo=pytz.UTC),
        raison='empéchement', ortho=ortho_1
    ),
        Absence.objects.create(
            debut=datetime(year=2021, month=1,
                           day=20, hour=14, minute=0, tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=20, hour=14, minute=20, tzinfo=pytz.UTC),
            raison="", ortho=ortho_1
        ),
        Absence.objects.create(
            debut=datetime(year=2021, month=1,
                           day=2, hour=14, minute=0,
                           tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=2, hour=14, minute=20,
                         tzinfo=pytz.UTC),
            raison="", ortho=ortho_2
        )
    ]
