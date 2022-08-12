from abc import ABC

from app.core.exceptions import NotFound
from fast_alchemy.persistence.database import db


class BaseRepository(ABC):
    entity = None
    not_found_exception = NotFound

    def _sorting(self, query, sort_by: str =None):
        """
        Sort an entity by its attributes pass as parameter

        :param sort_by: list of "attribute.(desc|asc)" pattern comma separated
        :return: query ordered
        """
        if sort_by is None: return query
        for sort in sort_by.split(","):
            try:
                attr_name, order = sort.split(".")
                attr = getattr(getattr(self._get_attribute_entity(attr_name), attr_name), order)
                query = query.order_by(attr())
            except (ValueError, AttributeError):
                continue
        return query

    def _get_attribute_entity(self, attr_name: str):
        """
        The entity to use when sorting

        :param attr_name: the attribute used to sort
        """
        return self.entity

    def get_all(self,sort_by=None, **filter):
        query = db.session.query(self.entity).filter_by(**{
            k: v for k, v in filter.items() if v is not None
        })
        return self._sorting(query, sort_by)

    def get_by_pk(self, pk):
        entity = db.session.query(self.entity).get(pk)
        if not entity:
            raise self.not_found_exception()
        return entity
