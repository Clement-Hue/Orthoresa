# (generated with --quick)

import pytz
from typing import Any, Union

BaseEmailMessage: Any
locale: module

class RendezVousChangeEmail(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

class RendezVousEmail(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

class RendezVousRappelEmail(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

class RendezVousSupprime(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
