
from app.core.exceptions import NotFoundRendezVous
from app.modules.repository import BaseRepository
from app.persistences.sqla import db
from .models import RendezVous
from ..repository import BaseEventRepository
from datetime import datetime

from ...user.patient.models import Patient


class RendezVousRepository(BaseRepository, BaseEventRepository):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous

    def get_all_of_patient(self, patient: Patient, start: datetime= None, end: datetime=None):
        """
        Get all specific event of a patient. Start and end restrict to a period of time.

        :param doctor: the doctor who owns the event
        :param start: return all which end after this date
        :param end: return all which start before this date
        """
        query = db.session.query(self.entity).filter_by(patient=patient)
        if start is not None:
            query = query.filter(self.entity.fin > start)
        if end is not None:
            query = query.filter(self.entity.debut < end)
        return query.all()
