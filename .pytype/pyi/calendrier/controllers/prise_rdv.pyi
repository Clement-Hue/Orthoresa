# (generated with --quick)

import Ortho_panel.models.horaire_jour
import Ortho_panel.models.parametre_ortho
import Ortho_panel.models.rendez_vous
import __builtin__
import datetime
from typing import Any, Dict, Type
import users.models.user

APIView: Any
HoraireJour: Type[Ortho_panel.models.horaire_jour.HoraireJour]
ListAPIView: Any
NotFound: Any
ObjectDoesNotExist: Any
ParametreOrtho: Type[Ortho_panel.models.parametre_ortho.ParametreOrtho]
Rendez_vous: Type[Ortho_panel.models.rendez_vous.Rendez_vous]
Response: Any
User: Type[users.models.user.User]
get_object_or_404: Any
permissions: module
serializers: module
status: module

class CalendrierJourOuvertView(Any):
    OutputSerializer: type
    permission_classes: __builtin__.list
    serializer_class: type
    def list(self, request, *args, **kwargs) -> Any: ...

class HoraireDisponibleView(Any):
    permission_classes: list
    def get(self, request, annee, mois, jour) -> Any: ...

class PriseDeRendezVousView(Any):
    InputSerializer: type
    permission_classes: list
    def post(self, request) -> Any: ...

class RendezVousAnnulationView(Any):
    InputSerializer: type
    permission_classes: list
    def delete(self, request, rdv_id) -> Any: ...

class RendezVousPatientListView(Any):
    OutputSerializer: type
    permission_classes: list
    serializer_class: type
    def get_queryset(self) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...

def cancel_rdv(*, rendez_vous: Ortho_panel.models.rendez_vous.Rendez_vous, raison = ...) -> None: ...
def get_param_ortho(*, ortho: users.models.user.User, jour: int, mois: int, annee: int) -> Dict[str, Any]: ...
def get_patient_rdv(*, patient: users.models.user.User) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
def liste_horaire(*, ortho: users.models.user.User, param: dict, rdv_duration: datetime.timedelta, annee: int, mois: int, jour: int) -> list: ...
def prise_de_rdv(*, ortho: users.models.user.User, patient: users.models.user.User, rdv_duration: datetime.timedelta, debut: datetime.datetime) -> Ortho_panel.models.rendez_vous.Rendez_vous: ...
