from app.core.events import EventBus



@EventBus.event
class PatientActivated:
    patient_id: int

@EventBus.event
class PatientCreated:
    patient_id: int
    doctor_id: int
    password: str