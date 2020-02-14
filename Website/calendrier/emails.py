from templated_mail.mail import BaseEmailMessage
import  locale
from pytz import timezone

class RendezVousPatientEmail(BaseEmailMessage):
    template_name = "email_rdvPatient.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context




class RendezVousAnnule(BaseEmailMessage):
    template_name = "email_rdvAnnule.html"

    def get_context_data(self):
        context = super().get_context_data()
        
        locale.setlocale(locale.LC_ALL, "fr_FR.UTF-8")  # Pour traduire les jours (vendredi...)
        # formatage de la date de rendez-vous
        context['date_rdv'] = context.get("date_rdv").astimezone(timezone('Europe/Paris')).strftime('%A %d %B %Y à %H:%M') 
        return context