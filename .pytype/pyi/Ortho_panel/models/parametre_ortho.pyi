# (generated with --quick)

import Ortho_panel.models.horaire_jour
from typing import Any, Type
import users.models.user

HoraireJour: Type[Ortho_panel.models.horaire_jour.HoraireJour]
MaxValueValidator: Any
User: Type[users.models.user.User]
models: module

class ParametreOrtho(Any):
    __doc__: str
    jeudi: Any
    lundi: Any
    mardi: Any
    mercredi: Any
    nb_semaineOuverte_rdv: Any
    ortho: Any
    samedi: Any
    vendredi: Any
    def __str__(self) -> Any: ...
    def save(self, *args, **kwargs) -> None: ...
