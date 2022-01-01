from app.api.main import fastapi
from datetime import datetime

from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import PatientFactory, DoctorFactory, RdvFactory


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_rendez_vous", rdv_id=1))
    assert res.status_code == 401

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
    rdv: RendezVous = RdvFactory(patient__details__doctor=doctor)
    res = auth_client(doctor).get(fastapi.url_path_for("get_rendez_vous", rdv_id=rdv.id))
    data = res.json()
    assert res.status_code == 200
    assert data['id']
    assert datetime.strptime(data['start'], "%Y-%m-%dT%H:%M:%S")  == rdv.period.start
    assert datetime.strptime(data['end'], "%Y-%m-%dT%H:%M:%S")  == rdv.period.end
    assert data["patient"]['id'] == rdv.patient.id
    assert data['patient']["pseudo"] == rdv.patient.details.pseudo
    assert data['patient']["rdvDuration"] == rdv.patient.details.rdv_duration.total_seconds()
    assert data["takeBy"] == rdv.take_by.value
    assert data["comment"] == rdv.comment
    assert data["confirm"] == rdv.confirm

def test_get_rdv_as_patient(auth_client):
    patient = PatientFactory()
    rdv: RendezVous = RdvFactory(patient=patient)
    res = auth_client(patient).get(fastapi.url_path_for("get_rendez_vous", rdv_id=rdv.id))
    data = res.json()
    assert res.status_code == 200
    assert data['id']
    assert datetime.strptime(data['start'], "%Y-%m-%dT%H:%M:%S")  == rdv.period.start
    assert datetime.strptime(data['end'], "%Y-%m-%dT%H:%M:%S")  == rdv.period.end
    assert data["patient"]['id'] == rdv.patient.id
    assert data['patient']["pseudo"] == rdv.patient.details.pseudo
    assert data['patient']["rdvDuration"] == rdv.patient.details.rdv_duration.total_seconds()
    assert data["takeBy"] == rdv.take_by.value
    assert data["comment"] == rdv.comment
    assert data["confirm"] == rdv.confirm
