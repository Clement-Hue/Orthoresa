from app.core.commands import CommandHandler, CommandBus
from .commands import RegisterDoctor
from .models import Doctor, Schedule, Setting, DaysSetting
from datetime import datetime



@CommandBus.handler(RegisterDoctor)
class RegisterDoctorHandler(CommandHandler):
    def execute(self, cmd: RegisterDoctor):
        doctor = Doctor(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                        phone_number=cmd.phone_number, subscription_date=datetime.now(),
                        setting=Setting(nb_open_week=3, days=DaysSetting(
                            mon=Schedule(), tue=Schedule(), wed=Schedule(),
                            thu=Schedule(), fri=Schedule(), sat=Schedule()))
                        )
        doctor.set_password(cmd.password)
        self.uow.doctor.add(doctor)
        return doctor
