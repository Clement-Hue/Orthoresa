from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.utils.encoding import DjangoUnicodeDecodeError
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.auth.querysets import get_user_from_email
from Ortho_panel.modules.auth.tasks import send_forget_password_email
from users.models import User
from users.utils import decode_uid


class ForgetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def save(self, **kwargs):
        email = self.validated_data.get('email')
        user = get_user_from_email(email)
        send_forget_password_email.delay(user_id=user.id)


class ResetPasswordSerializer(serializers.Serializer):
    password = serializers.CharField(validators=[validate_password])
    uid = serializers.CharField()
    token = serializers.CharField()

    def save(self, **kwargs):
        try:
            uid = decode_uid(self.validated_data.get("uid"))
            user = User.objects.get(pk=uid)
        except (User.DoesNotExist, ValueError, TypeError, DjangoUnicodeDecodeError):
            raise ValidationError({"password": "Utilisateur inconnu"})

        is_token_valid = default_token_generator.check_token(user,
                                                             self.validated_data.get("token"))
        if not is_token_valid:
            raise ValidationError({"password": "Page expiré"})

        user.set_password(self.validated_data.get("password"))
        user.save()
