from datetime import datetime, timedelta

from freezegun import freeze_time
from pytest_mock import MockerFixture

from itsdangerous import URLSafeTimedSerializer
from app.api.main import fastapi
from app.core.email import email_service
from app.core.test_utils import has_type_error, DBTest
from app.persistences.orm.factories import PatientFactory
from app.core.globals import config


def test_not_send_forget_password_mail(client, mocker: MockerFixture):
    send_mail = mocker.patch.object(email_service, "send")
    res = client.post(fastapi.url_path_for("forget_password"), json={
        "email": "pierre@hotmail.fr"
    })
    assert res.status_code == 204
    send_mail.assert_not_called()


def test_send_forget_password_mail(client, mocker: MockerFixture):
    user = PatientFactory()
    send_mail = mocker.patch.object(email_service, "send")
    res = client.post(fastapi.url_path_for("forget_password"), json={
        "email": user.email
    })
    assert res.status_code == 204
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    assert send_mail.call_args.kwargs["to"] == user.email
    assert send_mail.call_args.kwargs["template"] == "forget_password_email.html"
    assert send_mail.call_args.kwargs["data"]["user"] == {
        "firstname": user.firstname, "lastname": user.lastname
    }
    token = send_mail.call_args.kwargs["data"]["token"]
    assert token_builder.loads(token) == {"user": user.id, "password": user.password}


def test_reset_password(client, db: DBTest):
    user = PatientFactory()
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    token = token_builder.dumps({"user": user.id, "password": user.password})
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "NewPass123!", "token": token
    })
    db.refresh(user)
    assert res.status_code == 204
    assert user.verify_password("NewPass123!") is True


def test_new_password_weak(client):
    user = PatientFactory()
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    token = token_builder.dumps({"user": user.id, "password": user.password})
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "pass", "token": token
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.password", "password")


def test_reset_password_expired(client, db: DBTest):
    user = PatientFactory()
    init_datetime = datetime(2022, 1, 2, hour=10)
    with freeze_time(init_datetime) as current_time:
        token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
        token = token_builder.dumps({"user": user.id, "password": user.password})
        current_time.move_to(init_datetime + timedelta(minutes=10, seconds=1))
        res = client.post(fastapi.url_path_for("reset_password"), json={
            "password": "NewPass123!", "token": token
        })
        assert res.status_code == 401
        assert has_type_error(res, "invalid.token")
        current_time.move_to(init_datetime + timedelta(minutes=10))
        res = client.post(fastapi.url_path_for("reset_password"), json={
            "password": "NewPass123!", "token": token
        })
        assert res.status_code == 204


def test_reset_invalid_token(client):
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "Password123!", "token": "fake_token"
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.token")


def test_invalid_user(client):
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    token = token_builder.dumps({"user": 5, "password": "fake"})
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "Password123!", "token": token
    })
    assert res.status_code == 404


def test_token_valid_once(client):
    user = PatientFactory()
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    token = token_builder.dumps({"user": user.id, "password": user.password})
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "NewPass123!", "token": token
    })
    assert res.status_code == 204
    res = client.post(fastapi.url_path_for("reset_password"), json={
        "password": "NewPassBis123!", "token": token
    })
    assert res.status_code == 401
    assert has_type_error(res, "expired.token")
