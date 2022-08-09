from app.core.exceptions import NotFoundRendezVous
from .models import RendezVous
from ..base_event_repository import BaseEventRepository


class RendezVousRepository(BaseEventRepository):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous
