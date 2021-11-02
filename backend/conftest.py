import pytest
from channels.testing import WebsocketCommunicator
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import RefreshToken

from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.factories import PatientFactory
from api.modules.user.models import User
from orthoresa.routing import application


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
def ortho_1(db):
    return OrthoFactory(prenom="Pierre", nom="Rala")


@pytest.fixture
def ortho_2(db):
    return OrthoFactory(prenom="Christelle", nom="Falo")


@pytest.fixture
def ortho_1_socket(db, ortho_1):
    tokens = RefreshToken.for_user(user=ortho_1)
    communicator = WebsocketCommunicator(application,
                                         f"/?token={tokens.access_token}")
    return communicator


@pytest.fixture
def patient1_ortho1(db, ortho_1):
    return PatientFactory(prenom="Marie", nom="Dupret", details__ortho=ortho_1)


@pytest.fixture
def patient1_ortho1_client(db, patient1_ortho1, client_factory):
    return client_factory(patient1_ortho1)


@pytest.fixture
def ortho1_client(client_factory, ortho_1):
    return client_factory(ortho_1)


@pytest.fixture
def ortho2_client(client_factory, ortho_2):
    return client_factory(ortho_2)
