import pytest
import json

from fastapi import HTTPException
from pydantic import BaseModel
from pytest_mock import MockFixture

from app.api.middlewares import commit_on_exit
from app.api.main import application_exception_handler, request_validation_handler, fastapi
from app.core.exceptions import ApplicationException
from app.core.utils import has_message_error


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

    @fastapi.post("/test_error")
    def test_error(input: InputModel):
        return

    res = client.post(fastapi.url_path_for("test_error"), json={
        "fullname": {"firstname": "Pierre"}
    })
    assert has_message_error(res, "Ce champs est requis", field="fullname.lastname")

@pytest.mark.asyncio
async def test_should_commit_on_exit(client,  mocker: MockFixture):
    uow = mocker.MagicMock()
    res = mocker.MagicMock()
    res.status_code = 200
    next = mocker.AsyncMock()
    next.return_value = res
    request = mocker.MagicMock()
    request.method = "post"
    await commit_on_exit(request, next, uow=uow)
    uow.commit.assert_called()
    uow.close.assert_called()

@pytest.mark.asyncio
async def test_should_rollback_on_error(client, mocker: MockFixture):
    uow = mocker.MagicMock()
    next = mocker.AsyncMock(side_effect=HTTPException(status_code=400))
    with pytest.raises(HTTPException):
        await commit_on_exit(mocker.Mock(), next, uow=uow)
    uow.commit.assert_not_called()
    uow.close.assert_called()

@pytest.mark.asyncio
async def test_should_not_commit_when_get(client, mocker:MockFixture):
    uow = mocker.MagicMock()
    next = mocker.AsyncMock()
    request = mocker.MagicMock()
    request.method = 'get'
    await commit_on_exit(request, next, uow=uow)
    uow.commit.assert_not_called()

@pytest.mark.asyncio
async def test_should_not_commit_when_error(client, mocker:MockFixture):
    uow = mocker.MagicMock()
    next = mocker.AsyncMock()
    res = mocker.MagicMock()
    res.status_code = 400
    next.return_value = res
    request = mocker.MagicMock()
    request.method = 'put'
    await commit_on_exit(request, next, uow=uow)
    uow.commit.assert_not_called()
