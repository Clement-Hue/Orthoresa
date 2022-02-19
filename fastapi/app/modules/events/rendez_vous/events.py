from __future__ import annotations
from typing import TYPE_CHECKING
from datetime import datetime

from app.core.event_bus import event

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor
    from app.modules.user.patient.models import Patient
    from app.modules.events.rendez_vous.models import RendezVous


@event
class RdvConfirmed:
    rdv: RendezVous


@event
class StartConfirmedRdvChanged:
    rdv: RendezVous
    reason: str
    new_start: datetime
    old_start: datetime


@event
class ConfirmedRdvDeleted:
    doctor: Doctor
    patient: Patient
    start: datetime
    reason: str


@event
class RdvTaken:
    rdv: RendezVous
    doctor: Doctor

@event
class RdvCancelled:
    doctor: Doctor
    patient: Patient
    start: datetime
    reason: str
