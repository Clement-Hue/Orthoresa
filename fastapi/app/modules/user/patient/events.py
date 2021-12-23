from __future__ import annotations
from typing import TYPE_CHECKING

from app.core.events import EventBus

if TYPE_CHECKING:
    from app.modules.user import Patient


@EventBus.event
class PatientActivated:
    patient: Patient