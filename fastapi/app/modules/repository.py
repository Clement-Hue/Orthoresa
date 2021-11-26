from abc import ABC, abstractmethod

from sqlalchemy.orm import Session


class BaseRepository(ABC):

    @abstractmethod
    def save(self, entity):
        pass


class SQLABaseRepository(BaseRepository):
    def __init__(self, session: Session):
        self.session = session

    def save(self, entity):
        self.session.add(entity)
        self.session.flush()