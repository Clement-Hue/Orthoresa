from django.contrib.auth.tokens import default_token_generator
from templated_mail.mail import BaseEmailMessage
from .utils import encode_uid



class PasswordResetEmail(BaseEmailMessage):
    template_name = "email_resetPassword.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        user = context.get("user")
        context["uid"] = encode_uid(user.pk)
        context["token"] = default_token_generator.make_token(user)
        context["url"] = 'user/reset_password/{uid}/{token}/'.format(**context)
        return context


class ActivationEmail(BaseEmailMessage):
    template_name = "email_activation.html"

class CreatePatientEmail(BaseEmailMessage):
    template_name = "email_createPatient.html"