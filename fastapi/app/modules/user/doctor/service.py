from operator import attrgetter

from app.core.commands import CommandHandler, command_handler
from app.modules.service import BaseService
from .commands import RegisterDoctor
from .models import Doctor, Schedule, Setting
from datetime import datetime


class DoctorService(BaseService):
    pass

@command_handler(RegisterDoctor)
class RegisterDoctorHandler(CommandHandler):
    def execute(self, cmd: RegisterDoctor):
        doctor = Doctor(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                        phone_number=cmd.phone_number, subscription_date=datetime.now(),
                        setting=Setting(open_week=3,
                                        mon=Schedule(), tue=Schedule(), wed=Schedule(),
                                        thu=Schedule(), fri=Schedule(), sat=Schedule()))
        doctor.set_password(cmd.password)
        self.uow.doctor.add(doctor)
        return doctor
