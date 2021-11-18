from fastapi.exceptions import RequestValidationError
from starlette import status
from starlette.responses import JSONResponse

from app.core.exceptions import ApplicationException


async def application_exception_handler(request, exc: ApplicationException):
    return JSONResponse({"errors": [{"message": exc.message, "type": exc.type}]}
                        , status_code=400)


async def request_validation_handler(request, exc: RequestValidationError):
    res = {'errors': []}
    for err in exc.errors():
        res['errors'].append({
            "message": err['msg'],
            "field": ".".join(err['loc'][1:]),
            "type": err["type"]
        })
    return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content=res)
