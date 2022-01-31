from __future__ import annotations
from typing import TYPE_CHECKING

from app.core.event_bus import event

if TYPE_CHECKING:
    from app.modules.events.rendez_vous.models import RendezVous


@event
class RdvConfirmed:
    rdv: RendezVous