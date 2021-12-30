from app.core.commands import CommandHandler, CommandBus
from app.modules.events import Absence, Period
from app.modules.events.absence.commands import CreateAbsence, ChangeAbsence, DeleteAbsence


@CommandBus.handler(command=CreateAbsence)
class CreateAbsenceHandler(CommandHandler):
    def execute(self, cmd: CreateAbsence):
        abs = Absence(period=Period(start=cmd.start, end=cmd.end),
                      reason=cmd.reason, doctor=cmd.doctor)
        self.uow.absence.add(abs)
        return abs


@CommandBus.handler(command=ChangeAbsence)
class CreateAbsenceHandler(CommandHandler):
    def execute(self, cmd: ChangeAbsence):
        abs = cmd.absence
        abs.period = Period(start=cmd.start, end=cmd.end)
        abs.reason = cmd.reason


@CommandBus.handler(command=DeleteAbsence)
class DeleteAbsenceHandler(CommandHandler):
    def execute(self, cmd: DeleteAbsence):
        self.uow.absence.delete(cmd.absence)