# (generated with --quick)

from typing import Any

BaseEmailMessage: Any
default_token_generator: Any

class ActivationEmail(Any):
    template_name: str

class CreatePatientEmail(Any):
    template_name: str

class PasswordResetEmail(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

def encode_uid(pk) -> Any: ...
