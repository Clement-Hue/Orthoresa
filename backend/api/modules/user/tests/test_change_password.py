import pytest
from django.contrib.auth.hashers import check_password
from django.urls import reverse

from api.modules.user.factories import UserFactory
from orthoresa.utils import has_field_error, has_code_error


@pytest.mark.django_db
def test_change_password(client_factory):
    user = UserFactory(password="pass123!")
    res = client_factory(user).post(
        reverse("user-change-password", args=['me']), {
            "oldPassword": "pass123!",
            "password": "fafa54!!"
        })
    user.refresh_from_db()
    assert res.status_code == 204
    assert check_password("fafa54!!", user.password)


@pytest.mark.django_db
def test_mauvais_old_password(client_factory):
    user = UserFactory(password="pass123!")
    res = client_factory(user).post(
        reverse("user-change-password", args=['me']), {
            "oldPassword": "pas3!",
            "password": "fafa54!!"
        })
    assert res.status_code == 400
    assert has_field_error(res, "oldPassword")
    assert has_code_error(res, "invalid-current-password")


@pytest.mark.django_db
def test_new_password_weak(client_factory):
    user = UserFactory(password="pass123!")
    res = client_factory(user).post(
        reverse("user-change-password", args=['me']), {
            "oldPassword": "pass123!",
            "password": "fafa"
        })
    assert res.status_code == 400
    assert has_field_error(res, "password")


@pytest.mark.django_db
def test_non_autorise(client_factory):
    user_1 = UserFactory(password="pass123!")
    user_2 = UserFactory()
    res = client_factory(user_2).post(
        reverse("user-change-password", args=[user_1.id]), {
            "oldPassword": "pass123!",
            "password": "fafa54!!"
        })
    assert res.status_code == 403
