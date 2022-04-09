from __future__ import annotations

from typing import TYPE_CHECKING

from app.core.event_bus import event

if TYPE_CHECKING:
    from app.modules.events.models import Event, Period


@event
class PeriodChanged:
    event: Event
    period: Period
