from datetime import timedelta, datetime, timezone
from typing import List

from app.api.main import fastapi
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.absence.models import Absence
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.persistences.orm.factories import PatientFactory, DoctorFactory, RdvFactory, AbsenceFactory


def test_forbidden_for_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("renew_rendez_vous", rdv_id=1), json={
        "times": 3
    })
    assert res.status_code == 403


def test_not_found_rdv(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("renew_rendez_vous", rdv_id=1), json={
        "times": 3
    })
    assert res.status_code == 404


def test_rdv_doesnt_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    rdv: RendezVous = RdvFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("renew_rendez_vous", rdv_id=rdv.id), json={
        "times": 3
    })
    assert res.status_code == 403


def test_renew_rdv(auth_client, db: DBTest):
    doctor = DoctorFactory()
    rdv: RendezVous = RdvFactory(doctor=doctor)
    res = auth_client(doctor).post(fastapi.url_path_for("renew_rendez_vous", rdv_id=rdv.id), json={
        "times": 3
    })
    data = res.json()
    assert res.status_code == 201
    rdvs: List[RendezVous] = list(filter(lambda a: a.id != rdv.id, db.get_all(RendezVous)))
    assert len(rdvs) == 3
    assert len(data) == 3
    for i in range(len(rdvs)):
        assert rdvs[i].period.start == rdv.period.start + timedelta(days=7 * (i + 1))
        assert rdvs[i].period.end == rdv.period.end + timedelta(days=7 * (i + 1))
        assert rdvs[i].comment == ""
        assert rdvs[i].patient == rdv.patient
        assert rdvs[i].doctor == rdv.doctor
        assert rdvs[i].confirm == False
        assert rdvs[i].take_by == UserType.Doctor
        assert data[i] == {
            "id": rdvs[i].id, "start": (rdv.period.start + timedelta(days=7 * (i + 1))).isoformat(),
            "end": (rdv.period.end + timedelta(days=7 * (i + 1))).isoformat(),
            "patient": {"id": rdv.patient.id, "firstname": rdv.patient.get_doctor_details(doctor).firstname,
                        "lastname": rdv.patient.get_doctor_details(doctor).lastname},
            "takeBy": UserType.Doctor, "comment": "", "confirm": False
        }


def test_overlap_another_event(auth_client, db: DBTest):
    doctor = DoctorFactory()
    rdv: RendezVous = RdvFactory(doctor=doctor, period__start=datetime(2021, 1, 1, tzinfo=timezone.utc))
    AbsenceFactory(doctor=doctor, period__start=datetime(2021, 1, 8, tzinfo=timezone.utc))
    res = auth_client(doctor).post(fastapi.url_path_for("renew_rendez_vous", rdv_id=rdv.id), json={
        "times": 3
    })
    assert res.status_code == 400
    assert has_type_error(res, type="overlap.abs")
