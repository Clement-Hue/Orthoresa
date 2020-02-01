from django.contrib.auth.tokens import default_token_generator
from templated_mail.mail import BaseEmailMessage
from djoser import utils



class PasswordResetEmail(BaseEmailMessage):
    template_name = "email_resetPassword.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        user = context.get("user")
        context["uid"] = utils.encode_uid(user.pk)
        context["token"] = default_token_generator.make_token(user)
        context["url"] = 'user/reset_password/{uid}/{token}/'.format(**context)
        return context


class ActivationEmail(BaseEmailMessage):
    template_name = "email_activation.html"
