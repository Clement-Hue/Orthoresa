# (generated with --quick)

import Ortho_panel.models.horaire_jour
import Ortho_panel.models.parametre_ortho
import Ortho_panel.serializers
import Website.permissions
from typing import Any, Type

APIView: Any
HoraireJour: Type[Ortho_panel.models.horaire_jour.HoraireJour]
InputParametreSerializer: Type[Ortho_panel.serializers.InputParametreSerializer]
IsOrthoPermission: Type[Website.permissions.IsOrthoPermission]
ListAPIView: Any
NotFound: Any
ObjectDoesNotExist: Any
ParametreOrtho: Type[Ortho_panel.models.parametre_ortho.ParametreOrtho]
Response: Any
get_object_or_404: Any
serializers: module
status: module
update_parametre: Any

class ParametreListView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    serializer_class: type
    def list(self, request, *args, **kwargs) -> Any: ...

class ParametreUpdateView(Website.permissions.IsOrthoPermission, Any):
    def put(self, request) -> Any: ...
