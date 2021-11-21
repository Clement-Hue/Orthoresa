from abc import ABC, abstractmethod
from typing import List

from app.modules import Doctor


class BaseRepository(ABC):

    @abstractmethod
    def save(self, entity):
        pass


class DoctorRepository(BaseRepository):
    @abstractmethod
    def get_active_doctors(self) -> List[Doctor]:
        pass

class UnitOfWork(ABC):
    def __init__(self, doctor: DoctorRepository, user: BaseRepository):
        self.doctor = doctor
        self.user = user

    @abstractmethod
    def begin(self):
        pass

    @abstractmethod
    def commit(self):
        pass

    @abstractmethod
    def rollback(self):
        pass


class BaseService(ABC):
    def __init__(self, uow: UnitOfWork):
        self.uow = uow


class TestDatabase(ABC):
    @abstractmethod
    def start(self, request):
        pass

    @abstractmethod
    def end(self):
        pass

    @abstractmethod
    def get_session(self) -> 'TestSession':
        pass


class TestSession:
    def get_all(self, model):
        pass

    def get_last(self, model):
        pass

    def get_unit_of_work(self) -> 'UnitOfWork':
        pass