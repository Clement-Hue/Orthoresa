from datetime import timedelta

import pytest
from django.urls import reverse

from api.modules.patient.factories import PatientFactory
from api.modules.user.models import User


@pytest.mark.django_db
def test_delete_patient(ortho1_client, ortho_1):
    patient = PatientFactory(details__ortho=ortho_1)
    res = ortho1_client.delete(reverse("patient-detail", args=[patient.id]))
    with pytest.raises(User.DoesNotExist):
        patient.refresh_from_db()
    assert res.status_code == 204


@pytest.mark.django_db
def test_partial_update_patient(ortho1_client, ortho_1,
                                django_assert_num_queries):
    pat = PatientFactory(details__ortho=ortho_1)
    with django_assert_num_queries(10):
        res = ortho1_client.patch(reverse("patient-detail", args=[pat.id]), {
            "details": {"rdvDuration": "00:15:00", "pseudo": "titi"}
        })
    pat.refresh_from_db()
    assert res.status_code == 200
    assert pat.details.rdv_duration == timedelta(minutes=15)
    assert pat.details.pseudo == "titi"


def test_renit_pseudo(ortho1_client, ortho_1):
    pat = PatientFactory(details__ortho=ortho_1)
    res = ortho1_client.patch(reverse("patient-detail", args=[pat.id]), {
        "details": {"pseudo": ""}
    })
    pat.refresh_from_db()
    assert res.status_code == 200
    assert pat.details.pseudo == pat.prenom + " " + pat.nom


@pytest.mark.django_db
def test_invalid_duration(ortho1_client, ortho_1):
    pat = PatientFactory(details__ortho=ortho_1)
    res = ortho1_client.patch(reverse("patient-detail", args=[pat.id]), {
        "details": {"rdvDuration": "00:17:00", "pseudo": "titi"}
    })
    assert res.status_code == 400
