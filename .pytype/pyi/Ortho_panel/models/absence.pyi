# (generated with --quick)

from typing import Any, Type
import users.models.user

User: Type[users.models.user.User]
ValidationError: Any
models: module

class Absence(Any):
    debut: Any
    fin: Any
    ortho: Any
    raison: Any
    def __str__(self) -> Any: ...
    def clean(self) -> None: ...
    def save(self, *args, **kwargs) -> None: ...
