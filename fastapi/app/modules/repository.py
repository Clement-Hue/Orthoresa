from abc import ABC, abstractmethod

from sqlalchemy.orm import Session

from app.modules.user import User


class BaseRepository(ABC):

    @abstractmethod
    def add(self, entity):
        pass


class SQLABaseRepository(BaseRepository):

    def __init__(self, session: Session):
        self.session = session

    def add(self, entity: User):
        self.session.add(entity)
        self.session.flush()
