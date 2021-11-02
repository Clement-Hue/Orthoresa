from datetime import datetime

import pytest
import pytz
from django.urls import reverse

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.absence.models import Absence
from api.modules.event.rendez_vous.factories import RdvFactory
from orthoresa.utils import has_code_error


@pytest.mark.django_db
def test_get_abs(ortho1_client, list_abs):
    debut = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = ortho1_client.get(reverse('abs-list'),
                            {"debut": debut.strftime('%Y-%m-%d %H:%M'),
                             "fin": fin.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 200
    assert len(res.data) == 4
    for i in range(len(res.data)):
        if debut < datetime.strptime(res.data[i]['debut'],
                                     "%Y-%m-%dT%H:%M:%S%z") < fin:
            assert res.data[i]['id'] == list_abs[i].id
            assert res.data[i]['debut'] == list_abs[i].debut.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['fin'] == list_abs[i].fin.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['raison'] == list_abs[i].raison


@pytest.mark.django_db
def test_non_ortho(patient1_ortho1_client):
    debut = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = patient1_ortho1_client.get(reverse('abs-list'),
                                     {"debut": debut.strftime('%Y-%m-%d %H:%M'),
                                      "fin": fin.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 403


@pytest.mark.django_db
def test_create_abs(ortho1_client, ortho_1):
    res = ortho1_client.post(reverse("abs-list"), {
        "debut": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "raison": "vacance", "ortho": ortho_1.id
    })
    abs = Absence.objects.last()
    assert res.status_code == 201
    assert str(abs.debut) == "2021-01-01 10:00:00+00:00"
    assert str(abs.fin) == "2021-01-01 10:20:00+00:00"
    assert abs.raison == "vacance"
    assert res.data == {
        "id": abs.id,
        "debut": abs.debut.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "fin": abs.fin.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "raison": abs.raison
    }


@pytest.mark.django_db
def test_overlap_rdv(ortho1_client, ortho_1):
    RdvFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        patient__details__ortho=ortho_1
    )
    res = ortho1_client.post(reverse("abs-list"), {
        "debut": datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "raison": "vacance", "ortho": ortho_1.id
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_overlap_abs(ortho1_client, ortho_1):
    AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    )
    res = ortho1_client.post(reverse("abs-list"), {
        "debut": datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "raison": "vacance", "ortho": ortho_1.id
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_debut_avant_fin(ortho1_client, ortho_1):
    res = ortho1_client.post(reverse("abs-list"), {
        "debut": datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "raison": "vacance", "ortho": ortho_1.id
    })
    assert res.status_code == 400
    assert has_code_error(res, "end-before-start")
