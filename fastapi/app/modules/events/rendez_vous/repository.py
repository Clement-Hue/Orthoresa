from app.core.exceptions import NotFoundRendezVous
from .models import RendezVous
from ..base_event_repository import BaseEventRepository

class RendezVousRepository(BaseEventRepository[RendezVous]):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous
