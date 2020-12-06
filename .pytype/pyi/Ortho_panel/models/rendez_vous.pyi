# (generated with --quick)

import datetime
from typing import Any, Type
import users.models.user

User: Type[users.models.user.User]
ValidationError: Any
models: module
timedelta: Type[datetime.timedelta]

class Rendez_vous(Any):
    DUREE_RDV_DEFAULT: datetime.timedelta
    Role: type
    commentaire: Any
    confirme: Any
    debut: Any
    fin: Any
    patient: Any
    pris_par: Any
    def __str__(self) -> Any: ...
    def clean(self) -> None: ...
    def save(self, *args, **kwargs) -> None: ...
    def set_confirme(self, value) -> None: ...
