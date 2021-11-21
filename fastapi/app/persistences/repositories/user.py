from app.core.exceptions import AlreadyExistEmail
from app.modules import User, Doctor
from app.core.interfaces import DoctorRepository
from app.persistences.repositories.base import SQLABaseRepository


class SQLAUserRepository(SQLABaseRepository):
    def save(self, user: User):
        if self.session.query(User).filter_by(email=user.email).first():
            raise AlreadyExistEmail()
        self.session.add(user)
        self.session.commit()


class SQLADoctorRepository(SQLAUserRepository, DoctorRepository):

    def get_active_doctors(self):
        return self.session.query(Doctor).filter_by(is_active=True).all()