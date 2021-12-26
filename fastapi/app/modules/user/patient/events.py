from __future__ import annotations
from typing import TYPE_CHECKING

from app.core.events import EventBus

if TYPE_CHECKING:
    from app.modules.user import Patient, Doctor


@EventBus.event
class PatientActivated:
    patient: Patient

@EventBus.event
class PatientCreated:
    patient: Patient
    doctor: Doctor
    password: str