# (generated with --quick)

import Ortho_panel.models.absence
import Website.permissions
import datetime
from typing import Any, List, Type
import users.models.user

APIView: Any
Absence: Type[Ortho_panel.models.absence.Absence]
IsOrthoPermission: Type[Website.permissions.IsOrthoPermission]
Response: Any
get_object_or_404: Any
renew_absence: Any
serializers: module
status: module

class AbsenceCreateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def post(self, request) -> Any: ...

class AbsenceDetailView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    __doc__: str
    serializer_class: type
    def get(self, request, abs_id) -> Any: ...
    def get_queryset(self) -> Any: ...

class AbsenceListeView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    serializer_class: type
    def get(self, request, date_debut, date_fin) -> Any: ...

class AbsenceRenewView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def post(self, request, abs_id) -> Any: ...

class AbsenceSupprimeView(Website.permissions.IsOrthoPermission, Any):
    def delete(self, request, abs_id) -> Any: ...

class AbsenceUpdateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def put(self, request, abs_id) -> Any: ...

def create_absence(*, debut: datetime.datetime, fin: datetime.datetime, raison: str, ortho: users.models.user.User) -> Ortho_panel.models.absence.Absence: ...
def get_absence(*, ortho: users.models.user.User, date_debut: str, date_fin: str) -> List[Ortho_panel.models.absence.Absence]: ...
def supprime_absence(*, absence: Ortho_panel.models.absence.Absence) -> None: ...
def update_absence(*, debut: datetime.datetime, fin: datetime.datetime, raison: str, ortho: users.models.user.User, absence: Ortho_panel.models.absence.Absence) -> Ortho_panel.models.absence.Absence: ...
