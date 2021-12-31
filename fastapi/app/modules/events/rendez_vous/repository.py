from abc import abstractmethod

from app.core.exceptions import NotFoundRendezVous
from app.modules.repository import BaseRepository, SQLABaseRepository
from .models import RendezVous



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

class SQLARendezVousRepository(SQLABaseRepository ,RendezVousRepository):

    def get_rendez_vous(self, id: int) -> RendezVous:
        rdv = self.session.query(RendezVous).get(id)
        if not rdv:
            raise NotFoundRendezVous()
        return rdv
