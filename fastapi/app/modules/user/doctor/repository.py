from app.core.exceptions import NotFoundDoctor
from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.repository import UserRepository

class DoctorRepository(UserRepository):
    entity = Doctor
    not_found_exception = NotFoundDoctor

    def get_setting(self, doctor: Doctor) -> Setting:
        """
        Return the doctor's setting
        """
        return self.db.session.query(Setting).get(doctor.id)
