from abc import ABC

from app.core.exceptions import NotFound
from app.persistences.sqla import db


class BaseRepository(ABC):
    entity = None
    not_found_exception = NotFound

    def get_all(self,  **filter):
        return db.session.query(self.entity).filter_by(**{
            k: v for k, v in filter.items() if v is not None
        })

    def get_by_pk(self, pk):
        entity = db.session.query(self.entity).get(pk)
        if not entity:
            raise self.not_found_exception()
        return entity
