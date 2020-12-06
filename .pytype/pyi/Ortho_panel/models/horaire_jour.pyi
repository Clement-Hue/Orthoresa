# (generated with --quick)

from typing import Any

ValidationError: Any
models: module

class HoraireJour(Any):
    debutPause_midi: Any
    debut_jour: Any
    finPause_midi: Any
    fin_jour: Any
    jourOnOff: Any
    def __str__(self) -> str: ...
    def clean(self) -> None: ...
    def save(self, *args, **kwargs) -> None: ...
