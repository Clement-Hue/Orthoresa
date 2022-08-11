from __future__ import annotations
from dataclasses import dataclass

from typing import TYPE_CHECKING


if TYPE_CHECKING:
    from app.modules.events.models import Event, Period


@dataclass
class PeriodChanged:
    event: Event
    period: Period
