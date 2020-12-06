# (generated with --quick)

import smtplib
from typing import Any, Type
import users.models.user
import users.services.emails

ActivationEmail: Type[users.services.emails.ActivationEmail]
CreatePatientEmail: Type[users.services.emails.CreatePatientEmail]
PasswordResetEmail: Type[users.services.emails.PasswordResetEmail]
SMTPException: Type[smtplib.SMTPException]
User: Type[users.models.user.User]
send_activation_email: Any
send_createPatient_email: Any
send_resetPassword_email: Any
shared_task: Any
