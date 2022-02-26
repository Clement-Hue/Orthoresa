from app.core.exceptions import NotFoundRendezVous
from .models import RendezVous
from ..repository import BaseEventRepository


class RendezVousRepository(BaseEventRepository):
    entity = RendezVous
    not_found_exception = NotFoundRendezVous
