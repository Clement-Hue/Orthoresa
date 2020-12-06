# (generated with --quick)

import datetime
from typing import Any, Type
import users.models.user

User: Type[users.models.user.User]
models: module
timedelta: Type[datetime.timedelta]

class Patient(Any):
    ortho: Any
    patient: Any
    pseudo: Any
    rdv_duration: Any
    def __str__(self) -> Any: ...
    def save(self, *args, **kwargs) -> None: ...
