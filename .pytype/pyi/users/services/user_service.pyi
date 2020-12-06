# (generated with --quick)

import Ortho_panel.models.horaire_jour
import Ortho_panel.models.parametre_ortho
from typing import Any, Type
import users.models.patient
import users.models.user

DjangoException: Any
HoraireJour: Type[Ortho_panel.models.horaire_jour.HoraireJour]
NEW_PATIENT: str
ParametreOrtho: Type[Ortho_panel.models.parametre_ortho.ParametreOrtho]
Patient: Type[users.models.patient.Patient]
User: Type[users.models.user.User]
ValidationError: Any
async_to_sync: Any
create_ortho: Any
create_patient: Any
default_token_generator: Any
get_channel_layer: Any
send_resetPassword_email: Any
transaction: module
validate_password: Any

def change_password(*, user: users.models.user.User, old_password: str, new_password: str) -> users.models.user.User: ...
def create_user(*, email: str, password: str = ..., nom: str, prenom: str, numero_tel: str, is_ortho: bool = ..., is_active: bool = ...) -> users.models.user.User: ...
def decode_uid(pk) -> Any: ...
def initiate_reset_password(*, user: users.models.user.User) -> users.models.user.User: ...
def reset_password(*, password: str, uid: str, token: str) -> users.models.user.User: ...
def supprime_user(*, user: users.models.user.User) -> None: ...
def update_user(*, user: users.models.user.User, nom: str, prenom: str, email: str, numero_tel: str) -> users.models.user.User: ...
