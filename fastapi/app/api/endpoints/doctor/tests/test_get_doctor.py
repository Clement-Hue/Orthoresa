from typing import List

from app.api.main import fastapi
from app.modules import Doctor
from app.repositories.orm.factories import DoctorFactory


def test_get_list_active_doctor(client, db):
    docs: List[Doctor] = [DoctorFactory(is_active=True), DoctorFactory(is_active=True),
            DoctorFactory(is_active=False)]
    db.commit()
    res = client.get(fastapi.url_path_for("get_active_doctors"))
    assert res.status_code == 200
    assert len(res.json()) == 2
    for data, doc in zip(res.json(), docs):
        assert len(data) == 4
        assert data['firstname'] == doc.firstname
        assert data['lastname'] == doc.lastname
        assert data['email'] == doc.email
        assert data['phone_number'] == doc.phone_number
