import pytest
from pydantic import BaseModel, ValidationError

from app.api.validators import Password


class Model(BaseModel):
    password: Password


def test_min_length_password():
    with pytest.raises(ValidationError):
        Model(password="Ff5f!")


def test_should_have_upper_case_letter():
    with pytest.raises(ValidationError) as excinfo:
        Model(password="fsf8fsfsfsfl!")


def test_should_have_lower_case_letter():
    with pytest.raises(ValidationError):
        Model(password="FZF2KFZJMK!")


def test_should_container_one_special_caracter():
    with pytest.raises(ValidationError):
        Model(password="dfsk5jFFFF")


def test_should_container_a_digit():
    with pytest.raises(ValidationError):
        Model(password="dfskfjFFFF!")


def test_should_container_a_letter():
    with pytest.raises(ValidationError):
        Model(password="F45454875123!")
