import pytest

from api.modules.patient.factories import PatientFactory


@pytest.fixture
def list_patient(ortho_1):
    return [PatientFactory(details__ortho=ortho_1, prenom="Anais",
                           nom="Roger", is_active=True,
                           numero_tel="0362125487"),
            PatientFactory(details__ortho=ortho_1, prenom="Pierre",
                           nom="Alfosonso", is_active=True,
                           numero_tel="0362125487"),
            PatientFactory(details__ortho=ortho_1, is_active=False,
                           prenom="Jeanne")
            ]
