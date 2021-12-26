from dependency_injector.wiring import Provide, inject
from datetime import datetime, timedelta


from app.core.commands import CommandHandler, CommandBus
from app.core.emails.service import EmailService
from app.core.events import EventBus
from app.modules.user import PatientActivated, Patient, Details
from app.modules.user.patient.commands import ActivatePatient, RegisterPatient


@EventBus.handler(event=PatientActivated, on_publish=True)
@inject
def patient_activated_handler(event: PatientActivated, email_service: EmailService = Provide['email_service']):
    email_service.send(to=event.patient.email, template_name='activation_email.html', data={
        "doctor": {
            "firstname": event.patient.details.doctor.firstname,
            "lastname": event.patient.details.doctor.lastname,
        },
        "patient": {
            "firstname": event.patient.firstname,
            "lastname": event.patient.lastname
        }
    })


@CommandBus.handler(command=ActivatePatient)
class ActivatePatientHandler(CommandHandler):
    def execute(self, cmd: ActivatePatient):
        cmd.patient.activate()


@CommandBus.handler(command=RegisterPatient)
class RegisterPatientHandler(CommandHandler):
    def execute(self, cmd: RegisterPatient):
        patient = Patient(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                          phone_number=cmd.phone_number, subscription_date=datetime.now())
        patient.details = Details(rdv_duration=timedelta(minutes=30), doctor=cmd.doctor,
                                          pseudo=f"{patient.firstname} {patient.lastname}")
        patient.set_password(cmd.password)
        self.uow.patient.add(patient)
        return patient
