import re
from typing import List

from pydantic import constr


def optional(*fields):
    def dec(target):
        for field in fields:
            target.__fields__[field].required = False
        return target

    return dec


class PasswordError(ValueError):
    pass


class Password(str):
    MIN_LENGTH = 6
    regex = {
        'digits': re.compile(r'\d+'),
        'letters': re.compile(r'[a-zA-Z]+'),
        'symbols': re.compile(r'[`~\!@#\$%\^\&\*\(\)\-_\=\+\[\{\}\]\\\|;\:\'",<.>\/\?\€\£\¥\₹]+'),
    }

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(
            minLength=cls.MIN_LENGTH,
            description="The password must contains at least 1 uppercase, 1 "
                        "lowercase, 1 special caracter and 1 number",
            example="MyPassword123!"
        )

    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not isinstance(v, str):
            raise TypeError('string required')
        if len(v) < cls.MIN_LENGTH:
            raise PasswordError(f"le mot de passe doit contenir au moins {cls.MIN_LENGTH} caractères")
        if v == v.lower():
            raise PasswordError("le mot de passe doit contenir au moins 1 majuscule")
        if v == v.upper():
            raise PasswordError("le mot de passe doit contenir au moins 1 minuscule")
        if not re.search(cls.regex["symbols"], v):
            raise PasswordError("le mot de passe doit contenir au moins un caractère spécial")
        if not re.search(cls.regex["digits"], v):
            raise PasswordError("le mot de passe doit contenir au moins 1 chiffre")
        if not re.search(cls.regex["letters"], v):
            raise PasswordError("le mot de passe doit contenir au moins 1 lettre")
        return v


def sort_by_type(attrs: List[str]):
    attrs = "|".join(attrs)
    regex = f"({attrs}).(asc|desc)"
    return constr(regex=f"^{regex}(,{regex})*$")
