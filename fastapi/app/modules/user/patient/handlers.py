from dependency_injector.wiring import Provide, inject
from datetime import datetime, timedelta

from app.core.commands import CommandHandler, CommandBus
from app.core.emails.service import EmailService
from app.core.events import EventBus
from app.modules.user import PatientActivated, Patient, Details
from app.modules.user.patient.commands import ActivatePatient, RegisterPatient, CreatePatient, ChangePatientInfo
from app.modules.user.patient.events import PatientCreated
from app.modules.user.utils import generate_password


@EventBus.handler(event=PatientActivated, on_publish=True)
@inject
def send_activated_patient_email(event: PatientActivated, email_service: EmailService = Provide['email_service']):
    email_service.send(to=event.patient.email, template_name='activated_patient_email.html', data={
        "doctor": {
            "firstname": event.patient.details.doctor.firstname,
            "lastname": event.patient.details.doctor.lastname,
        },
        "patient": {
            "firstname": event.patient.firstname,
            "lastname": event.patient.lastname
        }
    })


@EventBus.handler(event=PatientCreated, on_publish=True)
@inject
def send_created_patient_email(event: PatientCreated, email_service: EmailService = Provide["email_service"]):
    email_service.send(to=event.patient.email, template_name="created_patient_email.html", data={
        "doctor": {
            "firstname": event.doctor.firstname,
            "lastname": event.doctor.lastname
        },
        "patient": {
            "firstname": event.patient.firstname,
            "lastname": event.patient.lastname,
            "email": event.patient.email
        },
        "password": event.password
    })


@CommandBus.handler(command=ActivatePatient)
class ActivatePatientHandler(CommandHandler):
    def execute(self, cmd: ActivatePatient):
        cmd.patient.activate()


@CommandBus.handler(command=RegisterPatient)
class RegisterPatientHandler(CommandHandler):
    async def execute(self, cmd: RegisterPatient):
        patient = Patient(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                          phone_number=cmd.phone_number, subscription_date=datetime.now())
        patient.details = Details(rdv_duration=timedelta(minutes=30), doctor=cmd.doctor,
                                  pseudo=f"{patient.firstname} {patient.lastname}")
        patient.set_password(cmd.password)
        await self.uow.patient.add(patient)
        return patient


@CommandBus.handler(command=CreatePatient)
class CreatePatientHandler(CommandHandler):
    async def execute(self, cmd: CreatePatient):
        patient = Patient(firstname=cmd.firstname, lastname=cmd.lastname, email=cmd.email,
                          phone_number=cmd.phone_number, subscription_date=datetime.now())
        patient.details = Details(rdv_duration=timedelta(minutes=30), doctor=cmd.doctor,
                                  pseudo=f"{patient.firstname} {patient.lastname}")
        password = generate_password()
        patient.set_password(password)
        await self.uow.patient.add(patient)
        self.event_bus.emit(PatientCreated(patient=patient, doctor=cmd.doctor, password=password))
        return patient


@CommandBus.handler(command=ChangePatientInfo)
class ChangePatientInfoHandler(CommandHandler):
    async def execute(self, cmd: ChangePatientInfo):
        if cmd.firstname is not None: cmd.patient.firstname = cmd.firstname
        if cmd.lastname is not None: cmd.patient.lastname = cmd.lastname
        if cmd.email is not None: cmd.patient.email = cmd.email
        if cmd.phone_number is not None: cmd.patient.phone_number = cmd.phone_number
        if cmd.rdv_duration is not None: cmd.patient.details.rdv_duration = cmd.rdv_duration
        if cmd.pseudo is not None: cmd.patient.details.pseudo = cmd.pseudo
