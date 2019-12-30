from django.core.exceptions import ValidationError
from django.utils.translation import gettext as _


class MajusculehValidator(object):
    """
    Valide si le mot de passe à au moins une majuscule
    """
    def is_majuscule(self,password):
        for char in password:
            if 65 <= ord(char) <= 90:
                return True
        return False

    def validate(self, password, user=None):
        if not self.is_majuscule(password) :
            raise ValidationError(
                _("Votre mot de passe doit contenir au moins une majuscule."),
                code='password_sans_majuscule',
            )

    def get_help_text(self):
        return _("Votre mot de passe doit contenir au mooins une majuscule.")
    