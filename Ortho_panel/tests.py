import pytest
from rest_framework.settings import api_settings

from Website.test.fixtures import *
from Website.test.utils import hasFieldError


@pytest.mark.django_db
def test_get_ortho_param(ortho_client: APIClient ):
    res = ortho_client.get(reverse("liste_parametre"))
    assert res.data['nb_semaine_ouverte_rdv'] == 3
    for jour in ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', "samedi"]:
        assert res.data[jour]['jour_on_off'] == True
        assert res.data[jour]['debut_jour'] == "09:00:00"
        assert res.data[jour]['fin_jour'] == "18:00:00"
        assert res.data[jour]['debut_pause_midi'] == "12:00:00"
        assert res.data[jour]['fin_pause_midi'] == "14:00:00"

@pytest.mark.django_db
def test_change_ortho_param(ortho_client: APIClient, ortho, param):
    param['lundi']['debut_jour'] = "10:00:00"
    param['mardi']['debut_pause_midi'] = "11:00:00"
    param['samedi']['jour_on_off'] = False
    res = ortho_client.put(reverse("update_parametre"), { "nb_semaine_ouverte_rdv": 5,
                                                          **param
    })
    assert res.status_code == 200
    assert str(ortho.param.lundi.debut_jour) == "10:00:00"
    assert str(ortho.param.mardi.debut_pause_midi) == "11:00:00"
    assert ortho.param.samedi.jour_on_off == False
    assert ortho.param.nb_semaine_ouverte_rdv == 5

@pytest.mark.django_db
def test_heure_invalide(ortho_client: APIClient, param):
    param['lundi']['debut_jour'] = '545'
    res = ortho_client.put(reverse("update_parametre"), { "nb_semaine_ouverte_rdv": 5,
                                                          **param
                                                          })
    assert res.status_code == 400
    assert hasFieldError(res,'lundi.debut_jour')

@pytest.mark.django_db
def test_heure_debut_avant_fin(ortho_client: APIClient,  param):
    param['mardi']['debut_jour'] = '15:00:00'
    param['mardi']['fin_jour'] = '05:00:00'
    res = ortho_client.put(reverse("update_parametre"), { "nb_semaine_ouverte_rdv": 5,
                                                          **param
                                                          })
    assert res.status_code == 400
    assert hasFieldError(res, "mardi")

@pytest.mark.django_db
def test_heure_pause_debut_avant_fin(ortho_client: APIClient,  param):
    param['jeudi']['debut_pause_midi'] = '10:00:00'
    param['jeudi']['fin_pause_midi'] = '08:00:00'
    res = ortho_client.put(reverse("update_parametre"), { "nb_semaine_ouverte_rdv": 5,
                                                          **param
                                                          })
    assert res.status_code == 400
    assert hasFieldError(res, "jeudi")

@pytest.mark.django_db
def test_debut_pause_avant_debut(ortho_client: APIClient,  param):
    param['lundi']['debut_pause_midi'] = '10:00:00'
    param['lundi']['debut_jour'] = '11:00:00'
    res = ortho_client.put(reverse("update_parametre"), { "nb_semaine_ouverte_rdv": 5,
                                                          **param
                                                          })
    assert res.status_code == 400
    assert hasFieldError(res, "lundi")
