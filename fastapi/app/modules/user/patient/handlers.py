from app.core.commands import CommandHandler, command_handler
from app.modules.user.patient.commands import ActivatePatient


@command_handler(command=ActivatePatient)
class ActivatePatientHandler(CommandHandler):
    def execute(self, cmd: ActivatePatient):
        cmd.patient.activate()
