from dependency_injector.wiring import Provide, inject

from app.core.commands import CommandHandler, command_handler
from app.core.emails.service import EmailService
from app.core.events import event_handler
from app.modules.user import PatientActivated
from app.modules.user.patient.commands import ActivatePatient


@event_handler(event=PatientActivated, after_command=True)
@inject
def patient_activated_handler(event: PatientActivated, email_service: EmailService = Provide['email_service']):
    email_service.new_email(to=event.patient.email, template_name='activation_email.html', data={
        "doctor": {
            "firstname": event.patient.details.doctor.firstname,
            "lastname": event.patient.details.doctor.lastname,
        },
        "patient": {
            "firstname": event.patient.firstname,
            "lastname": event.patient.lastname
        }
    })


@command_handler(command=ActivatePatient)
class ActivatePatientHandler(CommandHandler):
    def execute(self, cmd: ActivatePatient):
        cmd.patient.activate()
