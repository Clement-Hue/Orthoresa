from app.api.main import fastapi
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_all_patients"))
    assert res.status_code == 401
    assert res.headers['WWW-Authenticate'] == 'Bearer'


def test_not_a_doctor(auth_client):
    res = auth_client(PatientFactory()).get(fastapi.url_path_for("get_all_patients"))
    assert res.status_code == 403


def test_get_active_patients_list(auth_client):
    doctor = DoctorFactory()
    patients = [PatientFactory(details__doctor=doctor), PatientFactory(details__doctor=doctor),
                PatientFactory(details__doctor=doctor, is_active=False)]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?is_active=true")
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 2
    for data, pat in zip(res.json(), patients):
        assert len(data) == 8
        assert data['id'] == pat.id
        assert data['firstname'] == pat.firstname
        assert data['lastname'] == pat.lastname
        assert data['email'] == pat.email
        assert data['phoneNumber'] == pat.phone_number
        assert data['isActive'] == True
        assert data['rdvDuration'] == pat.details.rdv_duration.total_seconds()
        assert data['pseudo'] == pat.details.pseudo


def test_get_patients_list(auth_client):
    doctor = DoctorFactory()
    patients = [PatientFactory(details__doctor=doctor), PatientFactory(details__doctor=doctor),
                PatientFactory(details__doctor=doctor, is_active=False)]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients"))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 3
