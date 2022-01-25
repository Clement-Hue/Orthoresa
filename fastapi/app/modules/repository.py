from abc import ABC, abstractmethod

from app.core.exceptions import NotFound
from app.persistences.sqla import db


class BaseRepository(ABC):

    @abstractmethod
    def add(self, entity):
        pass

    @abstractmethod
    def delete(self, entity):
        pass

    @abstractmethod
    def get_by_pk(self, pk):
        pass

class SQLABaseRepository(BaseRepository, ABC):
    entity = None
    not_found_exception = NotFound

    def get_by_pk(self, pk):
        entity = db.session.query(self.entity).get(pk)
        if not entity:
            raise self.not_found_exception()
        return entity

    def add(self, entity):
        db.session.add(entity)

    def delete(self, entity):
        db.session.delete(entity)

