from abc import ABC, abstractmethod

from sqlalchemy.orm import Session


class BaseRepository(ABC):

    @abstractmethod
    def add(self, entity):
        pass

    def update(self, entity, values):
        pass


class SQLABaseRepository(BaseRepository):
    def __init__(self, session: Session):
        self.session = session

    def check_constraints(self, entity):
        pass

    def add(self, entity):
        self.check_constraints(entity)
        self.session.add(entity)
        self.session.flush()
