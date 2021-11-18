import pytest
import json
from pytest_mock import MockFixture

from app.api.main import application_exception_handler, request_validation_handler
from app.core.exceptions import ApplicationException


@pytest.mark.asyncio
async def test_validation_error(mocker: MockFixture):
    res = await application_exception_handler(mocker.Mock(),
                                              ApplicationException(message="An error happened", type="unknown"))
    assert res.status_code == 400
    assert json.loads(res.body) == {"errors": [
        {"message": "An error happened", "type": "unknown"}
    ]}


@pytest.mark.asyncio
async def test_request_validation_error(mocker: MockFixture):
    request_excpetion = mocker.MagicMock()
    request_excpetion.errors = lambda: [{'loc': ("body", 'email',), 'msg': "invalid email",
                                         'type': 'value_error.email'}]
    res = await request_validation_handler(mocker.Mock(), request_excpetion)
    assert res.status_code == 422
    assert json.loads(res.body) == {"errors": [
        {"message": "invalid email",
         "field": "email",
         "type": "value_error.email"}
    ]}
