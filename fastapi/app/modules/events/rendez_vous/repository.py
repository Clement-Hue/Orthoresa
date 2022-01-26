from __future__ import annotations
from datetime import datetime
from typing import TYPE_CHECKING


from app.core.exceptions import NotFoundRendezVous
from app.modules.repository import SQLABaseRepository
from app.persistences.sqla import db
from app.persistences.orm import details_table, rdv_table
from .models import RendezVous
from ..repository import EventRepository

if TYPE_CHECKING:
    from ...user.doctor.models import Doctor


class RendezVousRepository(SQLABaseRepository, EventRepository):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous

    def get_rendez_vous_of_doctor(self, doctor:Doctor, start: datetime=None, end: datetime=None):
        """
        Get all rendez-vous of a doctor
        :param start: return rendez-vous which end after this date
        :param end: return rendez-vous which start before this date
        :return: All rendez-vous of the doctor passed as paramter
        """
        query = db.session.query(RendezVous).join(details_table, rdv_table.c.patient_id == details_table.c.patient_id)\
            .filter_by(doctor_id=doctor.id)
        if start is not None:
            query = query.filter(RendezVous.fin >= start)
        if end is not None:
            query = query.filter(RendezVous.debut <= end)
        return query.all()
