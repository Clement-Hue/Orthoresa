from __future__ import annotations

from sqlalchemy.orm import object_session

from app.core.exceptions import OverlapAbs, OverlapRdv, AlreadyExistEmail
from app.modules.events import Absence, RendezVous, Event
from sqlalchemy import event

from app.modules.user import User


def _check_overlapping(event_class, event: Event):
    session = object_session(event)
    query = session.query(event_class) \
        .filter(event_class.debut < event.period.end, event_class.fin > event.period.start) \
        .filter_by(doctor=event.doctor)
    if isinstance(event, event_class):
        query = query.filter(event_class.id != event.id)
    return query.first()

def check_overlapping_event(event: Event):
    if _check_overlapping(RendezVous, event):
        raise OverlapRdv()
    if _check_overlapping(Absence, event):
        raise OverlapAbs()

@event.listens_for(Absence, 'before_update')
@event.listens_for(Absence, 'before_insert')
def absence_overlapping_constraint(mapper, connection, abs: Absence):
    check_overlapping_event(abs)

@event.listens_for(User, 'before_update', propagate=True)
@event.listens_for(User, 'before_insert', propagate=True)
def user_email_uniqueness_constraint(mapper, connection, user: User):
    session = object_session(user)
    if session.query(User).filter_by(email=user.email).filter(User.id != user.id)\
            .first():
        raise AlreadyExistEmail()
