from abc import ABC, abstractmethod

from sqlalchemy.orm import Session

from app.modules.user import User


class BaseRepository(ABC):

    @abstractmethod
    async def add(self, entity):
        pass

    @abstractmethod
    async def delete(self, entity):
        pass


class SQLABaseRepository(BaseRepository):

    def __init__(self, session: Session):
        self.session = session

    async def add(self, entity):
        self.session.add(entity)
        self.session.flush()

    async def delete(self, entity):
        self.session.delete(entity)

