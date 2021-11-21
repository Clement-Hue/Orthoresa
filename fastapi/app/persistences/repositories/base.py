from sqlalchemy.orm import Session

from app.core.interfaces import BaseRepository


class SQLABaseRepository(BaseRepository):
    def __init__(self, session: Session):
        self.session = session

    def save(self, entity):
        self.session.add(entity)
        self.session.commit()