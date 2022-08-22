from typing import List, Optional

from humps import camelize
from pydantic import BaseModel


class CamelCaseModel(BaseModel):
    class Config:
        orm_mode = True
        alias_generator = camelize
        allow_population_by_field_name = True


class Errors(CamelCaseModel):
    message: str
    field: Optional[str] = None
    type: str


class InvalidRequest(CamelCaseModel):
    errors: List[Errors]
