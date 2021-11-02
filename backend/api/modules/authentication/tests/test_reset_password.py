import pytest
from django.contrib.auth.tokens import default_token_generator
from django.urls import reverse
from pytest_mock import MockerFixture

from api.core.utils import encode_uid
from api.modules.authentication.emails import PasswordResetEmail
from api.modules.user.factories import UserFactory
from orthoresa.utils import has_field_error


@pytest.mark.django_db()
def test_init_reset_password(api_client, mocker: MockerFixture):
    email = mocker.patch.object(PasswordResetEmail, "__init__",
                                return_value=None)
    send = mocker.patch.object(PasswordResetEmail, "send")
    user = UserFactory(email="phiphi@hotmail.fr")
    res = api_client.post(reverse("auth-forget-password"), {
        "email": "phiphi@hotmail.fr"
    })
    assert res.status_code == 204
    send.assert_called_with(to=[user.email])
    email.assert_called_with(context={"user": user})


@pytest.mark.django_db()
def test_email_inconnue(api_client, mocker: MockerFixture):
    send = mocker.patch.object(PasswordResetEmail, "send")
    UserFactory(email="phiphi@hotmail.fr")
    res = api_client.post(reverse("auth-forget-password"), {
        "email": "unknown@hotmail.fr"
    })
    assert res.status_code == 400
    assert has_field_error(res, "email")
    send.assert_not_called()


@pytest.mark.django_db()
def test_reset_password(api_client):
    user = UserFactory(email="phiphi@hotmail.fr")
    uid = encode_uid(user.id)
    token = default_token_generator.make_token(user)
    res = api_client.post(reverse("auth-reset-password"), {
        "token": token, "password": "pass1234!",
        "uid": uid
    })
    assert res.status_code == 204


@pytest.mark.django_db()
def test_mauvais_uid(api_client):
    user = UserFactory(email="phiphi@hotmail.fr")
    token = default_token_generator.make_token(user)
    res = api_client.post(reverse("auth-reset-password"), {
        "token": token, "password": "pass1234!",
        "uid": "fff"
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")


@pytest.mark.django_db()
def test_mauvais_token(api_client):
    user = UserFactory(email="phiphi@hotmail.fr")
    uid = encode_uid(user.id)
    res = api_client.post(reverse("auth-reset-password"), {
        "token": "ff", "password": "pass1234!",
        "uid": uid
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")


@pytest.mark.django_db()
def test_weak_password(api_client):
    user = UserFactory(email="phiphi@hotmail.fr")
    uid = encode_uid(user.id)
    token = default_token_generator.make_token(user)
    res = api_client.post(reverse("auth-reset-password"), {
        "token": token, "password": "pass",
        "uid": uid
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")
