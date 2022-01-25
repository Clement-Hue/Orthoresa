from sqlalchemy.orm import Session

from app.modules.user.models import UserType
from app.modules.events.absence.models import Absence
from app.modules.events.rendez_vous.models import RendezVous


def test_mapping_absence(sqla_session: Session, insert_ortho, insert_absence):
    absence: Absence = sqla_session.query(Absence).first()
    assert absence.period.start == insert_absence['start']
    assert absence.period.end == insert_absence['end']
    assert absence.reason == 'raison'
    assert absence.doctor.id == 1


def test_mapping_rdv(sqla_session: Session, insert_patient, insert_ortho, insert_details, insert_rdv):
    rdv: RendezVous = sqla_session.query(RendezVous).first()
    assert rdv.period.start == insert_rdv['start']
    assert rdv.period.end == insert_rdv['end']
    assert rdv.comment == 'a comment'
    assert rdv.confirm == True
    assert rdv.take_by == UserType.Doctor
    assert rdv.patient.id == 2
    assert rdv.doctor.id == 1
