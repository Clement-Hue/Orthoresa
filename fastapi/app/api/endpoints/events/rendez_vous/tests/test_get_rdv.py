from app.api.main import fastapi
from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import PatientFactory, DoctorFactory, RdvFactory


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_rendez_vous", rdv_id=1))
    assert res.status_code == 401


def test_not_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_rendez_vous", rdv_id=1))
    assert res.status_code == 403


def test_forbidden_if_not_doctor_owner(auth_client):
    doctor = DoctorFactory()
    rdv = RdvFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_rendez_vous", rdv_id=rdv.id))
    assert res.status_code == 403


def test_forbidden_if_not_patient_owner(auth_client):
    patient = PatientFactory()
    rdv = RdvFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_rendez_vous", rdv_id=rdv.id))
    assert res.status_code == 403


def test_rdv_not_found(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_rendez_vous", rdv_id=1))
    assert res.status_code == 404


def test_get_rdv_as_doctor(auth_client):
    doctor = DoctorFactory()
    rdv: RendezVous = RdvFactory(doctor=doctor)
    res = auth_client(doctor).get(fastapi.url_path_for("get_rendez_vous", rdv_id=rdv.id))
    data = res.json()
    assert res.status_code == 200
    assert data['id']
    assert data['start'] == rdv.period.start.isoformat()
    assert data['end'] == rdv.period.end.isoformat()
    assert data["patient"]['id'] == rdv.patient.id
    assert data['patient']["firstname"] == rdv.patient.get_doctor_details(doctor).firstname
    assert data['patient']["lastname"] == rdv.patient.get_doctor_details(doctor).lastname
    assert data["takeBy"] == rdv.take_by.value
    assert data["comment"] == rdv.comment
    assert data["confirm"] == rdv.confirm
