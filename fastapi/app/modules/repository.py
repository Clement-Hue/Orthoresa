from abc import ABC

from app.core.exceptions import NotFound
from app.persistences.sqla import db


class BaseRepository(ABC):
    entity = None
    not_found_exception = NotFound

    def get_all(self, order_by=None, **filter):
        query = db.session.query(self.entity).filter_by(**filter)
        if order_by:
            query = query.order_by(order_by)
        return query.all()

    def get_by_pk(self, pk):
        entity = db.session.query(self.entity).get(pk)
        if not entity:
            raise self.not_found_exception()
        return entity
