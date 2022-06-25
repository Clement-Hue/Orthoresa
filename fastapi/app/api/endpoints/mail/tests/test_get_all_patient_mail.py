from typing import List

from app.api.main import fastapi
from app.modules.mail.models import Mail
from app.persistences.orm.factories import PatientFactory, DoctorFactory, MailFactory


def test_not_a_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_all_patient_mails", patient_id=1))
    assert res.status_code == 403

def test_get_all_patient_mails(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    MailFactory(receiver=patient)
    MailFactory(sender=doctor)
    list_mail: List[Mail] = [MailFactory(sender=doctor, receiver=patient),
                             MailFactory(sender=doctor, receiver=patient)]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patient_mails", patient_id=patient.id))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 2
    for i in range(len(data)):
        assert data[i]["id"] == list_mail[i].id
        assert data[i]["subject"] == list_mail[i].subject
        assert data[i]["message"] == list_mail[i].message
