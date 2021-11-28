from __future__ import annotations
from typing import TYPE_CHECKING
from abc import ABC
if TYPE_CHECKING:
    from app.core.unit_of_work import UnitOfWork


class BaseService(ABC):
    def __init__(self, uow: UnitOfWork):
        self.uow = uow