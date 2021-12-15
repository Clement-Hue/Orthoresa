from dataclasses import dataclass

from app.modules.user import User


@dataclass
class ActivatePatient:
    patient: User