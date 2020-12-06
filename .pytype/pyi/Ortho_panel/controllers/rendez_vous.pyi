# (generated with --quick)

import Ortho_panel.models.rendez_vous
import Website.permissions
from typing import Any, Type
import users.models.user

APIView: Any
IsOrthoPermission: Type[Website.permissions.IsOrthoPermission]
ListAPIView: Any
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
Response: Any
User: Type[users.models.user.User]
get_object_or_404: Any
renew_rdv: Any
serializers: module
status: module

class RendezVousCreateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def post(self, request) -> Any: ...

class RendezVousDetailView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    __doc__: str
    serializer_class: type
    def get(self, request, rdv_id) -> Any: ...
    def get_queryset(self) -> Any: ...

class RendezVousListeView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    serializer_class: type
    def get(self, request, date_debut, date_fin) -> Any: ...

class RendezVousRenewView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def post(self, request, rdv_id) -> Any: ...

class RendezVousSupprimeView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def delete(self, request, rdv_id) -> Any: ...

class RendezVousUpdateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def put(self, request, rdv_id) -> Any: ...

def create_rdv(*, debut, fin, confirme: bool, commentaire: str, patient: users.models.user.User, ortho: users.models.user.User, pris_par: str) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def get_rdv(*, ortho: users.models.user.User, date_debut: str, date_fin: str) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def inline_serializer(*, fields, data = ..., **kwargs) -> Any: ...
def supprime_rdv(*, rdv_id: int, ortho: users.models.user.User, raison = ...) -> None: ...
def update_rdv(*, debut, fin, confirme: bool, commentaire: str, ortho: users.models.user.User, raison = ..., rendez_vous: Ortho_panel.models.rendez_vous.Rendez_vous) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
