from app.core.commands import CommandHandler, CommandBus
from datetime import timedelta
from app.modules.events import Absence, Period
from app.modules.events.absence.commands import CreateAbsence, ChangeAbsence, DeleteAbsence, RenewAbsence


@CommandBus.handler(command=CreateAbsence)
class CreateAbsenceHandler(CommandHandler):
    def execute(self, cmd: CreateAbsence):
        abs = Absence(period=Period(start=cmd.start, end=cmd.end),
                      reason=cmd.reason, doctor=cmd.doctor)
        self.uow.absence.add(abs)
        return abs


@CommandBus.handler(command=ChangeAbsence)
class ChangeAbsenceHandler(CommandHandler):
    def execute(self, cmd: ChangeAbsence):
        abs = cmd.absence
        abs.period = Period(start=cmd.start, end=cmd.end)
        abs.reason = cmd.reason


@CommandBus.handler(command=DeleteAbsence)
class DeleteAbsenceHandler(CommandHandler):
    def execute(self, cmd: DeleteAbsence):
        self.uow.absence.delete(cmd.absence)


@CommandBus.handler(command=RenewAbsence)
class RenewAbsenceHandler(CommandHandler):
    def execute(self, cmd: RenewAbsence):
        abs = cmd.absence
        doctor = abs.doctor
        abs_list = []
        for i in range(1, cmd.times + 1):
            renew_abs = Absence(
                period=abs.period.add(time=timedelta(weeks=i)),
                reason=abs.reason,
            )
            doctor.absences.append(renew_abs)
            abs_list.append(renew_abs)
        return abs_list

