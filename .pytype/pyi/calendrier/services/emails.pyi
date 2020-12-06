# (generated with --quick)

import pytz
from typing import Any, Union

BaseEmailMessage: Any
locale: module

class RendezVousCanceled(Any):
    template_name: str
    def get_context_data(self) -> Any: ...

class RendezVousPatientEmail(Any):
    __doc__: str
    template_name: str
    def get_context_data(self) -> Any: ...

def timezone(zone: str) -> Union[pytz._DstTzInfo, pytz._StaticTzInfo, pytz._UTCclass]: ...
