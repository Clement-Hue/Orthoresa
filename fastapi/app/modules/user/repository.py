from fast_sqlalchemy.persistence.database import Database

from app.core.exceptions import NotFoundUser
from app.modules.user.base_user_repository import BaseUserRepository
from app.modules.user.doctor.repository import DoctorRepository
from app.modules.user.models import User
from app.modules.user.patient.repository import PatientRepository

class UserRepository(BaseUserRepository[User]):
    entity = User
    not_found_exception = NotFoundUser

    def __init__(self, db: Database):
        super().__init__(db)
        self.patient = PatientRepository(db)
        self.doctor = DoctorRepository(db)
