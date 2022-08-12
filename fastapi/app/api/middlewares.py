from fastapi.exceptions import RequestValidationError
from pydantic_i18n import PydanticI18n
from starlette import status
from starlette.middleware.base import RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.core.exceptions import ApplicationException, RequestError
from app.core.utils import context_initializer
from app.persistences.sqla import db
from settings import settings

translations = {
    "fr_FR": {
        "field required": "Ce champs est requis",
        "ensure this value has at most {} characters": "La longueur maximal est de {} caractères"
    }
}

tr = PydanticI18n(translations, default_locale=settings.LOCAL)


async def application_exception_handler(request, exc: ApplicationException):
    return JSONResponse({"errors": [{"message": exc.message, "type": exc.type}]}
                        , status_code=exc.status_code, headers=exc.headers)


async def request_validation_handler(request, exc: RequestValidationError):
    res = {'errors': []}
    errors = tr.translate(exc.errors(), locale=settings.LOCAL)
    for err in errors:
        res['errors'].append({
            "message": err['msg'],
            "field": ".".join(filter(lambda x: x != "__root__", err['loc'][1:])) or None,
            "type": err["type"]
        })
    return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content=res)

async def db_session_ctx(request: Request, call_next: RequestResponseEndpoint):
    token = None
    try:
        token = db.init_session()
        response = await call_next(request)
        return response
    finally:
        db.close_session(token)


async def request_autocommit(request: Request, call_next: RequestResponseEndpoint):
    async with context_initializer():
        response = await call_next(request)
        if response.status_code >= 400:
            raise RequestError()
    return response
