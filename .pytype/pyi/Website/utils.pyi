# (generated with --quick)

from typing import Any, Dict, List, TypeVar, Union

APIException: Any
DRFValidationError: Any
DjangoValidationError: Any
JsonResponse: Any
api_settings: Any
exception_handler: Any
exceptions: module
serializers: module
status: module

_T0 = TypeVar('_T0')
_T1 = TypeVar('_T1')
_T2 = TypeVar('_T2')

class ErrorsFormatter:
    CODE: str
    ERRORS: str
    FIELD: str
    MESSAGE: str
    __doc__: str
    exception: Any
    def __call__(self) -> Any: ...
    def __init__(self, exception) -> None: ...
    def _get_list_of_errors(self, field_path = ..., errors_dict: _T1 = ...) -> list: ...
    def _get_response_json_from_drf_errors(self, serializer_errors = ...) -> Dict[str, Any]: ...
    def _get_response_json_from_error_message(self, *, message: _T0 = ..., field = ..., code: _T2 = ...) -> Dict[str, List[Dict[str, Union[_T0, _T2]]]]: ...
    def _unpack(self, obj) -> Any: ...

class ValidationException(Any):
    default_code: str
    status_code: Any
    def __init__(self, detail = ..., code = ...) -> None: ...

def create_serializer_class(name, fields) -> Any: ...
def exception_errors_format_handler(exc, context) -> Any: ...
def generate_lockout_response(request, credentials) -> Any: ...
def inline_serializer(*, fields, data = ..., **kwargs) -> Any: ...
