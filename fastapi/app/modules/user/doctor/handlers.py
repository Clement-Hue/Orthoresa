from app.core.commands import CommandHandler, CommandBus
from .commands import RegisterDoctor, ChangeSetting
from .models import Doctor, Schedule, Setting, DaysSetting
from datetime import datetime



@CommandBus.handler(RegisterDoctor)
class RegisterDoctorHandler(CommandHandler):
    async def execute(self, cmd: RegisterDoctor):
        doctor = Doctor(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                        phone_number=cmd.phone_number, subscription_date=datetime.now(),
                        setting=Setting(nb_open_week=3, days=DaysSetting(
                            monday=Schedule(), tuesday=Schedule(), wednesday=Schedule(),
                            thursday=Schedule(), friday=Schedule(), saturday=Schedule()))
                        )
        doctor.set_password(cmd.password)
        await self.uow.doctor.add(doctor)
        return doctor


@CommandBus.handler(ChangeSetting)
class ChangeSettingHandler(CommandHandler):
    async def execute(self, cmd: ChangeSetting):
        setting = cmd.setting
        setting.nb_open_week = cmd.nb_open_week
        setting.days.monday = Schedule(**cmd.days["mon"])
        setting.days.tuesday = Schedule(**cmd.days["tue"])
        setting.days.wednesday = Schedule(**cmd.days["wed"])
        setting.days.thursday = Schedule(**cmd.days["thu"])
        setting.days.friday = Schedule(**cmd.days["fri"])
        setting.days.saturday = Schedule(**cmd.days["sat"])
