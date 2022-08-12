from app.core.decorators import repository
from app.core.exceptions import NotFoundDoctor
from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.repository import UserRepository
from fast_alchemy.persistence.database import db

@repository("doctor")
class DoctorRepository(UserRepository):
    entity = Doctor
    not_found_exception = NotFoundDoctor

    def get_setting(self, doctor: Doctor) -> Setting:
        """
        Return the doctor's setting
        """
        return db.session.query(Setting).get(doctor.id)
