from sqlalchemy.orm import Session

from api.models import UserType
from api.models.events.absence import Absence
from api.models.events.rendez_vous import RendezVous


def test_mapping_absence(db: Session, insert_ortho, insert_absence):
    abs: Absence = db.query(Absence).first()
    assert abs.start == insert_absence['start']
    assert abs.end == insert_absence['end']
    assert abs.reason == 'raison'
    assert abs.doctor.id == 1


def test_mapping_rdv(db: Session, insert_patient, insert_ortho, insert_details, insert_rdv):
    rdv: RendezVous = db.query(RendezVous).first()
    assert rdv.start == insert_rdv['start']
    assert rdv.end == insert_rdv['end']
    assert rdv.comment == 'a comment'
    assert rdv.confirm == True
    assert rdv.take_by == UserType.Doctor
    assert rdv.patient.id == 2
    assert rdv.doctor.id == 1
