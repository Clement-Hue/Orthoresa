from datetime import timedelta
from numbers import Number

import pytest
from django.urls import reverse
from pytest_mock import MockerFixture

from api.modules.patient.emails import ActivationEmail, CreatePatientEmail
from api.modules.patient.factories import PatientFactory
from api.modules.user.models import User
from orthoresa.utils import has_field_error, has_code_error


@pytest.mark.django_db
def test_get_list_patient(ortho1_client, list_patient,
                          django_assert_num_queries):
    with django_assert_num_queries(2):
        res = ortho1_client.get(reverse("patient-list"))
    assert res.status_code == 200
    assert len(res.data) == 3
    assert isinstance(res.data[0]['id'], Number)
    assert res.data[0]['rdv_duration'] == "00:30:00"
    assert res.data[0]['pseudo'] == "Anais Roger"
    assert res.data[0]['is_active'] == True
    assert res.data[0]['numero_tel'] == "0362125487"


@pytest.mark.django_db
def test_get_list_patient_active(ortho1_client, list_patient):
    res = ortho1_client.get(reverse("patient-active"))
    sorted_list = sorted(list_patient, key=lambda p: p.nom)
    assert res.status_code == 200
    assert len(res.data) == 2
    assert isinstance(res.data[0]['id'], Number)
    assert res.data[0]['rdv_duration'] == "00:30:00"
    assert res.data[0]['pseudo'] == sorted_list[0].details.pseudo
    assert res.data[0]['is_active'] == True
    assert res.data[0]['numero_tel'] == sorted_list[0].numero_tel


@pytest.mark.django_db
def test_patient_non_autorise(client_factory):
    pat = PatientFactory()
    res = client_factory(pat).get(reverse("patient-active"))
    assert res.status_code == 403


@pytest.mark.django_db
def test_activating_patient(ortho1_client, ortho_1, mocker: MockerFixture):
    send = mocker.patch.object(ActivationEmail, "send")
    email = mocker.patch.object(ActivationEmail, "__init__", return_value=None)
    pat = PatientFactory(is_active=False, details__ortho=ortho_1)
    res = ortho1_client.post(reverse("patient-activation", args=[pat.id]))
    assert res.status_code == 204
    pat.refresh_from_db()
    assert pat.is_active == True
    send.assert_called_with(to=[pat.email])
    email.assert_called_with(context={
        "patient": pat,
        "ortho": ortho_1
    })


@pytest.mark.django_db
def test_patient_deja_active(ortho1_client, ortho_1, mocker: MockerFixture):
    send = mocker.patch.object(ActivationEmail, "send")
    pat = PatientFactory(is_active=True, details__ortho=ortho_1)
    res = ortho1_client.post(reverse("patient-activation", args=[pat.id]))
    assert res.status_code == 400
    assert has_code_error(res, "already-activated")
    send.assert_not_called()


@pytest.mark.django_db
def test_create_patient(ortho1_client, ortho_1, mocker: MockerFixture,
                        django_assert_num_queries):
    password = "password123!"
    send = mocker.patch.object(CreatePatientEmail, "send")
    email = mocker.patch.object(CreatePatientEmail, "__init__",
                                return_value=None)
    mocker.patch("api.modules.patient.services.generate_password",
                 return_value=password)
    with django_assert_num_queries(9):
        res = ortho1_client.post(reverse("patient-list"), {
            "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
            "email": "pierre@hotmail.fr"
        })
    pat = User.objects.last()
    assert res.status_code == 201
    assert pat.is_ortho is False
    assert pat.check_password(password) is True
    assert pat.nom == "Pierre"
    assert pat.prenom == "Emmanuel"
    assert pat.numero_tel == ""
    assert pat.email == "pierre@hotmail.fr"
    assert pat.details.pseudo == "Emmanuel Pierre"
    assert pat.details.rdv_duration == timedelta(minutes=30)
    send.assert_called_with(to=[pat.email])
    email.assert_called_with(context={
        "ortho": ortho_1,
        "patient": pat,
        "password": password
    })


@pytest.mark.django_db
def test_create_patient_avec_rdv_duration(ortho1_client):
    res = ortho1_client.post(reverse("patient-list"), {
        "nom": "Richard", "prenom": "Pierre", "numero_tel": "",
        "email": "pierre@hotmail.fr", "details": {"rdv_duration": "00:45:00"}

    })
    pat = User.objects.last()
    assert pat.details.rdv_duration == timedelta(minutes=45)
    assert pat.details.pseudo == "Pierre Richard"


@pytest.mark.django_db
def test_create_patient_reponse(ortho1_client):
    res = ortho1_client.post(reverse("patient-list"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr"
    })
    assert res.status_code == 201
    assert res.data['nom'] == "Pierre"
    assert res.data['prenom'] == "Emmanuel"
    assert res.data['numero_tel'] == ""
    assert res.data['email'] == "pierre@hotmail.fr"
    assert res.data['rdv_duration'] == "00:30:00"
    assert res.data['pseudo'] == "Emmanuel Pierre"


def test_invalid_numero_tel(ortho1_client):
    res = ortho1_client.post(reverse("patient-list"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "fff",
        "email": "pierre@hotmail.fr"
    })
    assert res.status_code == 400
    assert has_field_error(res, "numeroTel")
