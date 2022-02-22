from datetime import datetime

from sqlalchemy import text

from app.core.exceptions import NotFoundDoctor
from app.modules.events.absence.models import Absence
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.repository import UserRepository
from app.persistences.sqla import db


class DoctorRepository(UserRepository):
    entity = Doctor
    not_found_exception = NotFoundDoctor

    def get_doctors(self, is_active: bool = None):
        query = db.session.query(Doctor)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query.all()

    def get_setting(self, doctor: Doctor) -> Setting:
        """
        Fetch the doctor's setting
        """
        return db.session.query(Setting).get(doctor.id)

