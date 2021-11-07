from templated_mail.mail import BaseEmailMessage


class ActivationEmail(BaseEmailMessage):
    template_name = "email_activation.html"


class CreatePatientEmail(BaseEmailMessage):
    template_name = "email_createPatient.html"
