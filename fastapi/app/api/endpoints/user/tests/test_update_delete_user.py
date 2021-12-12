
from app.api.main import fastapi
from app.core.utils import TestSession, has_type_error
from app.persistences.orm.factories import DoctorFactory

def test_unauthenticated(client):
    res = client.put(fastapi.url_path_for("change_personal_info"))
    assert res.status_code == 401

def test_change_info(auth_client, db: TestSession):
    user = DoctorFactory(email="falo@hotmail.fr")
    res = auth_client(user).put(fastapi.url_path_for("change_personal_info"),
                                json={"firstname": "gérard", "lastname": "falo", "email": "falo@hotmail.fr",
                                      "phone_number": ""
                                      })
    db.refresh(user)
    assert res.status_code == 200
    assert user.firstname == "Gérard"
    assert user.lastname == "Falo"
    assert user.email == "falo@hotmail.fr"

def test_email_already_exists(auth_client):
    DoctorFactory( email="falo@hotmail.fr" )
    user = DoctorFactory()
    res = auth_client(user).put(fastapi.url_path_for("change_personal_info"),
                                json={"firstname": "gérard", "lastname": "falo", "email": "falo@hotmail.fr",
                                      "phone_number": ""
                                      })
    assert res.status_code == 400
    assert has_type_error(res, "already_exist.email")
