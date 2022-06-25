from app.api.main import fastapi
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_patient", patient_id=1))
    assert res.status_code == 401


def test_not_a_doctor(auth_client):
    res = auth_client(PatientFactory()).get(fastapi.url_path_for("get_patient", patient_id=1))
    assert res.status_code == 403

def test_not_doctor_of_the_patient(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_patient", patient_id=patient.id))
    assert res.status_code == 403

def test_get_patient(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).get(fastapi.url_path_for("get_patient", patient_id=patient.id))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 7
    assert data['id'] == patient.id
    assert data['firstname'] == patient.details[0].firstname
    assert data['lastname'] == patient.details[0].lastname
    assert data['email'] == patient.email
    assert data['phoneNumber'] == patient.phone_number
    assert data['isActive'] is True
    assert data['rdvDuration'] == patient.details[0].rdv_duration.total_seconds()

