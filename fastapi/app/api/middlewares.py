import time, logging

from fastapi.exceptions import RequestValidationError
from pydantic_i18n import PydanticI18n
from starlette import status
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.core.exceptions import ApplicationException
from settings import config

logger = logging.getLogger(__name__)

translations = {
    "fr_FR": {
        "field required": "Ce champs est requis",
        "ensure this value has at most {} characters": "La longueur maximal est de {} caractères"
    }
}

tr = PydanticI18n(translations, default_locale=config["global"]["local"])


async def application_exception_handler(request, exc: ApplicationException):
    return JSONResponse({"errors": [{"message": exc.message, "type": exc.type}]}
                        , status_code=exc.status_code, headers=exc.headers)


async def request_validation_handler(request: Request, exc: RequestValidationError):
    res = {'errors': []}
    errors = tr.translate(exc.errors(), locale=config["global"]["local"])
    for err in errors:
        res['errors'].append({
            "message": err['msg'],
            "field": ".".join(filter(lambda x: x != "__root__", err['loc'][1:])) or None,
            "type": err["type"]
        })
    return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content=res)
