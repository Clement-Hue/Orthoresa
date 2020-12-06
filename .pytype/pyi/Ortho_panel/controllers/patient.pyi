# (generated with --quick)

import Website.permissions
from typing import Any, Type
import users.models.patient
import users.models.user

APIView: Any
IsOrthoPermission: Type[Website.permissions.IsOrthoPermission]
ListAPIView: Any
Patient: Type[users.models.patient.Patient]
Response: Any
User: Type[users.models.user.User]
add_patient: Any
get_object_or_404: Any
serializers: module
status: module

class PatientActivationView(Website.permissions.IsOrthoPermission, Any):
    def put(self, request, patient_id) -> Any: ...

class PatientActiveListeView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    __doc__: str
    serializer_class: type
    def get_queryset(self) -> Any: ...

class PatientCreateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    def post(self, request) -> Any: ...

class PatientListeView(Website.permissions.IsOrthoPermission, Any):
    OutputSerializer: type
    __doc__: str
    serializer_class: type
    def get_queryset(self) -> Any: ...

class PatientSupprimeView(Website.permissions.IsOrthoPermission, Any):
    def delete(self, request, patient_id) -> Any: ...

class PatientUpdateView(Website.permissions.IsOrthoPermission, Any):
    InputSerializer: type
    __doc__: str
    def put(self, request, patient_id) -> Any: ...

def active_patient(*, ortho: users.models.user.User, patient: users.models.user.User) -> users.models.user.User: ...
def supprime_patient(*, patient: users.models.user.User) -> None: ...
def update_patient(*, patient: users.models.patient.Patient, rdv_duration = ..., pseudo = ...) -> users.models.patient.Patient: ...
