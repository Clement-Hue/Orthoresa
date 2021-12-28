from __future__ import annotations
from typing import TYPE_CHECKING
from app.core.events import EventBus

if TYPE_CHECKING:
    from app.modules.events import Period


@EventBus.event
class PeriodChanged:
    period: Period
