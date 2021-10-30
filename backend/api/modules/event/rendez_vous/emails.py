from templated_mail.mail import BaseEmailMessage


class RendezVousEmail(BaseEmailMessage):
    template_name = "email_rdv.html"


class RendezVousChangeEmail(BaseEmailMessage):
    template_name = "email_rdvChange.html"


class RendezVousSupprime(BaseEmailMessage):
    template_name = "email_rdvSupprime.html"


class RendezVousRappelEmail(BaseEmailMessage):
    template_name = "email_rdv_rappel.html"


class RendezVousCanceled(BaseEmailMessage):
    template_name = "email_rdvCanceled.html"
