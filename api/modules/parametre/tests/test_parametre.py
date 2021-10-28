import pytest
from django.urls import reverse
from rest_framework.test import APIClient

from Website.test.utils import has_field_error
from api.modules.patient.factories import PatientFactory


@pytest.mark.django_db
def test_get_ortho_param(ortho1_client: APIClient, django_assert_num_queries):
    with django_assert_num_queries(2):
        res = ortho1_client.get(reverse("parametre-detail", args=['me']))
    assert res.data['nb_semaine_ouverte_rdv'] == 3
    for jour in ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', "samedi"]:
        assert res.data[jour]['id']
        assert res.data[jour]['jour_on_off'] == True
        assert res.data[jour]['debut_jour'] == "09:00:00"
        assert res.data[jour]['fin_jour'] == "18:00:00"
        assert res.data[jour]['debut_pause_midi'] == "12:00:00"
        assert res.data[jour]['fin_pause_midi'] == "14:00:00"


@pytest.mark.django_db
def test_change_ortho_param(ortho1_client: APIClient, ortho_1, ortho_2, param,
                            django_assert_num_queries):
    param['lundi']['debut_jour'] = "10:00:00"
    param['mardi']['debut_pause_midi'] = "11:00:00"
    param['samedi']['jour_on_off'] = False
    with django_assert_num_queries(12):
        res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                                {"nb_semaine_ouverte_rdv": 5,
                                 **param
                                 })
    ortho_1.refresh_from_db()
    assert res.status_code == 200
    assert str(ortho_2.param.lundi.debut_jour) == "09:00:00"
    assert str(ortho_1.param.lundi.debut_jour) == "10:00:00"
    assert str(ortho_1.param.mardi.debut_pause_midi) == "11:00:00"
    assert ortho_1.param.samedi.jour_on_off == False
    assert ortho_1.param.nb_semaine_ouverte_rdv == 5


@pytest.mark.django_db
def test_heure_invalide(ortho1_client: APIClient, param):
    param['lundi']['debut_jour'] = '545'
    res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                            {"nb_semaine_ouverte_rdv": 5,
                             **param
                             })
    assert res.status_code == 400
    assert has_field_error(res, 'lundi.debutJour')


@pytest.mark.django_db
def test_heure_debut_avant_fin(ortho1_client: APIClient, param):
    param['mardi']['debut_jour'] = '15:00:00'
    param['mardi']['fin_jour'] = '05:00:00'
    res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                            {"nb_semaine_ouverte_rdv": 5,
                             **param
                             })
    assert res.status_code == 400
    assert has_field_error(res, "mardi")


@pytest.mark.django_db
def test_heure_pause_debut_avant_fin(ortho1_client: APIClient, param):
    param['jeudi']['debut_pause_midi'] = '10:00:00'
    param['jeudi']['fin_pause_midi'] = '08:00:00'
    res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                            {"nb_semaine_ouverte_rdv": 5,
                             **param
                             })
    assert res.status_code == 400
    assert has_field_error(res, "jeudi")


@pytest.mark.django_db
def test_debut_pause_avant_debut(ortho1_client: APIClient, param):
    param['lundi']['debut_pause_midi'] = '10:00:00'
    param['lundi']['debut_jour'] = '11:00:00'
    res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                            {"nb_semaine_ouverte_rdv": 5,
                             **param
                             })
    assert res.status_code == 400
    assert has_field_error(res, "lundi")


@pytest.mark.django_db
def test_patient_non_autorise(client_factory, param):
    patient_client: APIClient = client_factory(PatientFactory())
    res = patient_client.put(reverse("parametre-detail", args=['me']),
                             {"nb_semaine_ouverte_rdv": 5,
                              **param
                              })
    assert res.status_code == 403


@pytest.mark.django_db
def test_non_auth_non_autorise(api_client: APIClient, param):
    res = api_client.put(reverse("parametre-detail", args=['me']),
                         {"nb_semaine_ouverte_rdv": 5,
                          **param
                          })
    assert res.status_code == 401


@pytest.mark.django_db
def test_non_owner(ortho1_client: APIClient, ortho_2, param):
    res = ortho1_client.put(reverse("parametre-detail", args=[ortho_2.id]),
                            {"nb_semaine_ouverte_rdv": 5,
                             **param
                             })
    assert res.status_code == 403

@pytest.mark.django_db
def test_nb_semaine_ouverte_max(ortho1_client, param):
    res = ortho1_client.put(reverse("parametre-detail", args=['me']),
                            {"nb_semaine_ouverte_rdv": 10,
                             **param
                             })
    assert res.status_code == 400
    assert has_field_error(res, "nbSemaineOuverteRdv")
