from __future__ import annotations
from abc import abstractmethod
from datetime import datetime
from typing import List, TYPE_CHECKING

from sqlalchemy.orm import joinedload

from app.core.exceptions import NotFoundRendezVous
from app.modules.repository import BaseRepository, SQLABaseRepository
from app.persistences.orm import details_table, rdv_table
from .models import RendezVous

from ...user import Doctor, Patient


class RendezVousRepository(BaseRepository):

    @abstractmethod
    def get_rendez_vous(self, id: int) -> RendezVous:
        """
        Get an existing rendez-vous based on its id
        :param id: The id of the rendez-vous to fetch
        :raise NotFoundRendezVous: If the rendez-vous doesn't exist
        :return: the rendez_vous to fetch
        """
        pass

    def get_rendez_vous_of_doctor(self, doctor:Doctor, start: datetime=None, end: datetime=None) -> List[RendezVous]:
        """
        Get all rendez-vous of a doctor
        :param start: return rendez-vous which end after this date
        :param end: return rendez-vous which start before this date
        :return: All rendez-vous of the doctor passed as paramter
        """
        pass


class SQLARendezVousRepository(SQLABaseRepository ,RendezVousRepository):

    def get_rendez_vous(self, id: int) -> RendezVous:
        rdv = self.session.query(RendezVous).get(id)
        if not rdv:
            raise NotFoundRendezVous()
        return rdv

    def get_rendez_vous_of_doctor(self, doctor:Doctor, start: datetime=None, end: datetime=None):
        query = self.session.query(RendezVous).join(details_table, rdv_table.c.patient_id == details_table.c.patient_id)\
            .filter_by(ortho_id=doctor.id)
        if start is not None:
            query = query.filter(RendezVous.fin >= start)
        if end is not None:
            query = query.filter(RendezVous.debut <= end)
        return query.all()
