from __future__ import annotations
from typing import TYPE_CHECKING
from datetime import datetime
from dataclasses import dataclass


if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor
    from app.modules.user.patient.models import Patient
    from app.modules.events.rendez_vous.models import RendezVous


@dataclass
class RdvConfirmed:
    rdv: RendezVous


@dataclass
class ConfirmedRdvChanged:
    rdv: RendezVous
    reason: str
    new_start: datetime
    old_start: datetime


@dataclass
class RdvDeleted:
    doctor: Doctor
    patient: Patient
    rdv: RendezVous
    reason: str


@dataclass
class RdvTaken:
    rdv: RendezVous
    doctor: Doctor


@dataclass
class RdvCancelled:
    rdv: RendezVous
    doctor: Doctor
    patient: Patient
    reason: str
