from __future__ import annotations
from dataclasses import dataclass
from typing import TYPE_CHECKING

from app.core.events import event

if TYPE_CHECKING:
    from app.modules.user import Patient


@event
class PatientActivated:
    patient: Patient