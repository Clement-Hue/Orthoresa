import locale

from pytz import timezone
from templated_mail.mail import BaseEmailMessage


class RendezVousEmail(BaseEmailMessage):
    template_name = "email_rdv.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context




class RendezVousChangeEmail(BaseEmailMessage):
    template_name = "email_rdvChange.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_ancien_rdv'] = context.get("date_ancien_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context


class RendezVousSupprime(BaseEmailMessage):
    template_name = "email_rdvSupprime.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context


class RendezVousRappelEmail(BaseEmailMessage):
    template_name = "email_rdv_rappel.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context


class RendezVousCanceled(BaseEmailMessage):
    template_name = "email_rdvCanceled.html"

    def get_context_data(self):
        context = super().get_context_data()

        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime(
            '%A %d %B %Y à %H:%M')
        return context