from datetime import datetime

import pytest
import pytz
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken

from Ortho_panel.modules.absence.factories import AbsenceFactory
from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.factories import RdvFactory
from Ortho_panel.modules.rendez_vous.models import Rendez_vous
from users.admin import User
from rest_framework.test import APIClient

from users.factories import OrthoFactory, PatientFactory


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
def client_factory(db, api_client):
    def auth_api(user: User):
        token = RefreshToken.for_user(user=user)
        api_client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {token.access_token}")
        return api_client

    return auth_api


@pytest.fixture
def ortho_1(db ):
    return OrthoFactory(prenom="Pierre", nom="Rala")


@pytest.fixture
def ortho_2(db ):
    return OrthoFactory(prenom="Christelle", nom="Falo")


@pytest.fixture
def patient1_ortho1(db, ortho_1 ):
    return PatientFactory(prenom="Marie", nom="Dupret", detail__ortho=ortho_1)


@pytest.fixture
def patient1_ortho2(db, ortho_2 ):
    return PatientFactory(prenom="Philippe", nom="Raoul", detail__ortho=ortho_2)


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
    return [RdvFactory(debut=datetime(year=2021, month=1,
                                      day=1, hour=10, minute=0,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=1, hour=10, minute=20, tzinfo=pytz.UTC),
                       patient=patient1_ortho1,
                       pris_par=Rendez_vous.Role.PATIENT,
                       ),
            RdvFactory(debut=datetime(year=2021, month=1,
                                      day=1, hour=10, minute=20,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=1, hour=10, minute=50, tzinfo=pytz.UTC),
                       commentaire="un commentaire", patient=patient1_ortho1,
                       confirme=True
                       ),
            RdvFactory(
                debut=datetime(year=2021, month=1,
                               day=20, hour=14, minute=0, tzinfo=pytz.UTC),
                fin=datetime(year=2021, month=1,
                             day=20, hour=14, minute=20, tzinfo=pytz.UTC),
                patient=patient1_ortho1,
            ),
            RdvFactory(debut=datetime(year=2021, month=1,
                                      day=2, hour=14, minute=0,
                                      tzinfo=pytz.UTC),
                       fin=datetime(year=2021, month=1,
                                    day=2, hour=14, minute=20,
                                    tzinfo=pytz.UTC),
                       patient=patient1_ortho2,
                       )
            ]


@pytest.fixture()
def abs(ortho_1, ortho_2):
    return [AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    ), AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=50, tzinfo=pytz.UTC),
        raison='empéchement', ortho=ortho_1
    ),
        AbsenceFactory(
            debut=datetime(year=2021, month=1,
                           day=20, hour=14, minute=0, tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=20, hour=14, minute=20, tzinfo=pytz.UTC),
            ortho=ortho_1
        ),
        AbsenceFactory(
            debut=datetime(year=2021, month=1,
                           day=2, hour=14, minute=0,
                           tzinfo=pytz.UTC),
            fin=datetime(year=2021, month=1,
                         day=2, hour=14, minute=20,
                         tzinfo=pytz.UTC),
            ortho=ortho_2
        )
    ]
