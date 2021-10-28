import pytest
from django.urls import reverse

from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.factories import PatientFactory


@pytest.mark.django_db
def test_get_open_day(client_factory):
    ortho = OrthoFactory(parametre__lundi__jour_on_off= False)
    patient = PatientFactory(details__ortho=ortho)
    res = client_factory(patient).get(reverse( "reservation-days-available" ))
    assert res.status_code == 200
    assert res.data['nb_semaine_ouverte_rdv'] == 3
    assert res.data['lundi']['jour_on_off'] is False
    assert res.data['mardi']['jour_on_off'] is True
    assert res.data['mercredi']['jour_on_off'] is True
    assert res.data['jeudi']['jour_on_off'] is True
    assert res.data['vendredi']['jour_on_off'] is True
    assert res.data['samedi']['jour_on_off'] is True

@pytest.mark.django_db
def test_ortho_non_autorise(client_factory):
    ortho = OrthoFactory()
    res = client_factory(ortho).get(reverse('reservation-days-available'))
    assert res.status_code == 403
