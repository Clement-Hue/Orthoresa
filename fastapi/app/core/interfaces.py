from abc import ABC, abstractmethod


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