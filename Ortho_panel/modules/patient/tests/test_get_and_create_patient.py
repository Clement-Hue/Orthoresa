import pytest
from django.urls import reverse
from numbers import Number

from pytest_mock import MockerFixture

from Ortho_panel import utils
from users.emails import ActivationEmail, CreatePatientEmail
from users.factories import PatientFactory
from users.models import User


@pytest.mark.django_db
def test_get_list_patient(ortho1_client, list_patient):
    res = ortho1_client.get(reverse("patient-list"))
    assert res.status_code == 200
    assert len(res.data) == 2
    assert isinstance(res.data[0]['id'], Number)
    assert res.data[0]['rdv_duration'] == "0:30:00"
    assert res.data[0]['pseudo'] == "Anais Roger"
    assert res.data[0]['is_active'] == True
    assert res.data[0]['numeroTel'] == "0362125487"

@pytest.mark.django_db
def test_get_list_patient_active(ortho1_client, list_patient):
    res = ortho1_client.get(reverse("patient-active"))
    assert res.status_code == 200
    assert len(res.data) == 1
    assert isinstance(res.data[0]['id'], Number)
    assert res.data[0]['rdv_duration'] == "0:30:00"
    assert res.data[0]['pseudo'] == "Anais Roger"
    assert res.data[0]['is_active'] == True
    assert res.data[0]['numeroTel'] == "0362125487"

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
    send.assert_not_called()


def test_create_patient(ortho1_client, ortho_1, mocker: MockerFixture):
    password = "password123!"
    send = mocker.patch.object(CreatePatientEmail, "send")
    email = mocker.patch.object(CreatePatientEmail, "__init__", return_value=None)
    mocker.patch("Ortho_panel.services.generate_password", return_value=password)
    res = ortho1_client.post(reverse("create_patient"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr"
    })
    pat = User.objects.last()
    assert res.status_code == 201
    assert pat.check_password(password) is True
    assert pat.nom == "Pierre"
    assert pat.prenom == "Emmanuel"
    assert pat.numero_tel == ""
    assert pat.email == "pierre@hotmail.fr"
    send.assert_called_with(to=[pat.email])
    email.assert_called_with(context={
        "ortho": ortho_1,
        "patient": pat,
        "password": password
    })
