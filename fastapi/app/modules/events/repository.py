from abc import abstractmethod

from app.core.exceptions import OverlapAbs, OverlapRdv
from app.modules.events import Absence, RendezVous, Period
from app.modules.repository import BaseRepository, SQLABaseRepository


class EventRepository(BaseRepository):
    @abstractmethod
    async def check_overalapping(self, period: Period):
        """
        Check if a period doesn't overlap any other events
        :param period: the period to check
        :raise OverlapAbs: if there is an absence at the same time
        :raise OverlapRdv: if there is a rendez-vous at the same time
        """
        pass


class SQLAEventRepository(SQLABaseRepository, EventRepository):

    async def check_overalapping(self, period: Period):
        def _check_overlap_event(event_table):
            return self.session.query(event_table) \
                .filter(event_table.debut < period.end, event_table.fin > period.start)\
                .first()

        if _check_overlap_event(Absence):
            raise OverlapAbs()
        if _check_overlap_event(RendezVous):
            raise OverlapRdv()
