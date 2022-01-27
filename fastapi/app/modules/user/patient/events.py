from app.core.event_bus import event


@event
class PatientActivated:
    patient_id: int


@event
class PatientCreated:
    patient_id: int
    doctor_id: int
    password: str
