from app.core.exceptions import NotFoundDoctor
from app.modules.user.base_user_repository import BaseUserRepository
from app.modules.user.doctor.models import Doctor, Setting

class DoctorRepository(BaseUserRepository[Doctor]):
    entity = Doctor
    not_found_exception = NotFoundDoctor

    def get_setting(self, doctor: Doctor) -> Setting:
        """
        Return the doctor's setting
        """
        return self.db.session.query(Setting).get(doctor.id)
