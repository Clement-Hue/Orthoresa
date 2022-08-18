from app.api.main import fastapi
from app.core.test_utils import has_type_error, DBTest
from app.modules.user.password_service import pwd_context
from app.persistence.orm.factories import PatientFactory


def test_change_password(auth_client, db: DBTest):
    user = PatientFactory(password=pwd_context.hash("pass123!"))
    res = auth_client(user).post(fastapi.url_path_for("change_password"),
                                 json={
                                     "oldPassword": "pass123!",
                                     "password": "Fafa54!!"
                                 })
    db.refresh(user)
    assert res.status_code == 204
    assert pwd_context.verify("Fafa54!!", user.password)


def test_wrong_old_password(auth_client):
    user = PatientFactory(password=pwd_context.hash("pass123!"))
    res = auth_client(user).post(fastapi.url_path_for("change_password"),
                                 json={
                                     "oldPassword": "pas3!",
                                     "password": "Fafa54!!"
                                 })
    assert res.status_code == 400
    assert has_type_error(res, "invalid.current_password")


def test_new_password_weak(auth_client):
    user = PatientFactory(password="pass123!")
    res = auth_client(user).post(fastapi.url_path_for("change_password"), json={
        "oldPassword": "pass123!",
        "password": "fafa"
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.password", "password")


def test_unauthorized(client):
    res = client.post(fastapi.url_path_for("change_password"),
                      json={
                          "oldPassword": "pass123!",
                          "password": "fafa54!!"
                      })
    assert res.status_code == 401
