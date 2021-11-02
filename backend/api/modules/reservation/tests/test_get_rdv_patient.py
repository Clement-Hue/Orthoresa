from datetime import datetime

import pytz
from django.urls import reverse

from api.modules.ortho.factories import OrthoFactory


def test_get_rdvs_patient(patient1_ortho1_client, list_rdv):
    res = patient1_ortho1_client.get(reverse("reservation-list"))
    assert res.status_code == 200
    assert len(res.data) == 3
    for i in range(len(res.data)):
        assert res.data[i]['id'] == list_rdv[i].id
        assert res.data[i]['debut'] == list_rdv[i].debut.strftime(
            "%Y-%m-%dT%H:%M:%SZ")
        assert res.data[i]['fin'] == list_rdv[i].fin.strftime(
            "%Y-%m-%dT%H:%M:%SZ")
        assert res.data[i]['confirme'] == list_rdv[i].confirme
        assert res.data[i]['pris_par'] == list_rdv[i].pris_par


def test_get_rdvs_avec_debut(patient1_ortho1_client, list_rdv):
    debut = datetime(2021, 1, 9, hour=10, minute=30, tzinfo=pytz.UTC)
    res = patient1_ortho1_client.get(reverse("reservation-list"), {
        "debut": debut.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 200
    assert len(res.data) == 2


def test_non_patient(client_factory):
    ortho = OrthoFactory()
    res = client_factory(ortho).get(reverse("reservation-list"))
    assert res.status_code == 403
