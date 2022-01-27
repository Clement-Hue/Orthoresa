from app.core.exceptions import NotFoundRendezVous
from app.modules.repository import BaseRepository
from .models import RendezVous
from ..repository import EventRepository


class RendezVousRepository(BaseRepository, EventRepository):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous
