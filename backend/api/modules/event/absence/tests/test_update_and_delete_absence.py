from datetime import datetime

import pytest
import pytz
from django.urls import reverse

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.absence.models import Absence
from api.modules.event.rendez_vous.factories import RdvFactory
from orthoresa.utils import has_field_error, has_code_error


@pytest.mark.django_db
def test_update_abs(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                   tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": debut, "fin": fin,
        "raison": "vacance",
    })
    abs.refresh_from_db()
    assert res.status_code == 200
    assert abs.debut == debut
    assert abs.fin == fin
    assert abs.raison == "vacance"
    assert res.data == {
        "id": abs.id,
        "debut": abs.debut.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "fin": abs.fin.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "raison": abs.raison
    }


def test_partial_update(ortho1_client, ortho_1):
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    abs = AbsenceFactory(ortho=ortho_1, fin=fin)
    debut_changed = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                             tzinfo=pytz.UTC)
    res = ortho1_client.patch(reverse("abs-detail", args=[abs.id]), {
        "debut": debut_changed
    })
    abs.refresh_from_db()
    assert res.status_code == 200
    assert abs.debut == debut_changed
    assert abs.fin == fin


@pytest.mark.django_db
def test_invalid_date(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": debut, "fin": "fff",
        "raison": "vacance",
    })
    assert res.status_code == 400
    assert has_field_error(res, "fin")


@pytest.mark.django_db
def test_raison_trop_longue(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                   tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": debut, "fin": fin,
        "raison": "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff" \
                  "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    })
    assert res.status_code == 400
    assert has_code_error(res, 'max_length')
    assert has_field_error(res, "raison")


@pytest.mark.django_db
def test_overlap_rdv(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    RdvFactory(
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        patient__details__ortho=ortho_1
    )
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": "2021-02-01T09:30", "fin": "2021-02-01T10:10",
        "raison": ""
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_overlap_abs(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    AbsenceFactory(
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    )
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": "2021-02-01T09:30", "fin": "2021-02-01T10:10",
        "raison": ""
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_supprime_abs(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    res = ortho1_client.delete(reverse("abs-detail", args=[abs.id]))
    with pytest.raises(Absence.DoesNotExist):
        abs.refresh_from_db()
    assert res.status_code == 204


@pytest.mark.django_db
def test_debut_avant_fin(ortho1_client, ortho_1):
    abs = AbsenceFactory(ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                   tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("abs-detail", args=[abs.id]), {
        "debut": debut, "fin": fin,
        "raison": "vacance",
    })
    assert res.status_code == 400
    assert has_code_error(res, "end-before-start")
