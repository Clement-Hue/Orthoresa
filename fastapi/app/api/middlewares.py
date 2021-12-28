from dependency_injector.wiring import Provide, inject
from fastapi.exceptions import RequestValidationError
from pydantic_i18n import PydanticI18n
from starlette import status
from starlette.middleware.base import RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.core.container import Container
from app.core.exceptions import ApplicationException
from app.core.unit_of_work import  SQLAUnitOfWork
from settings import settings

translations = {
    "fr_FR": {
        "field required": "Ce champs est requis",
        "ensure this value has at most {} characters":  "La longueur maximal est de {} caractères"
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
            "field": ".".join( filter(lambda x: x!="__root__", err['loc'][1:])) or None,
            "type": err["type"]
        })
    return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content=res)


@inject
async def open_connexion(request: Request, call_next: RequestResponseEndpoint, uow: SQLAUnitOfWork= Provide[Container.uow]):
    response = None
    try:
        response = await call_next(request)
    finally:
        uow.close()
    return response

