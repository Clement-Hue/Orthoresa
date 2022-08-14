from app.core.globals import db

class UnitOfWork:
    def add(self, entity):
        if isinstance(entity, list):
            db.session.add_all(entity)
        else:
            db.session.add(entity)
        db.session.flush()

    def delete(self, entity):
        db.session.delete(entity)

    def commit(self):
        db.session.commit()

    def rollback(self):
        db.session.rollback()

    def flush(self):
        db.session.flush()

    def refresh(self, entity):
        db.session.refresh(entity)

uow = UnitOfWork()
