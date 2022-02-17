import json

import pytest
from pydantic import BaseModel
from pytest_mock import MockFixture
from fastapi import Response

from app.api.main import application_exception_handler, request_validation_handler, fastapi
from app.core.exceptions import ApplicationException
from app.core.test_utils import has_message_error, custom_route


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


def test_translate_pydantic_error_and_field(client):
    class Fullname(BaseModel):
        firstname: str
        lastname: str

    class InputModel(BaseModel):
        fullname: Fullname

    def route(input: InputModel):
        pass

    with custom_route("/test", route, methods=["POST"], name="test_error"):
        res = client.post(fastapi.url_path_for("test_error"), json={
            "fullname": {"firstname": "Pierre"}
        })
    assert has_message_error(res, "Ce champs est requis", field="fullname.lastname")
