from sqlalchemy.orm import Session
from datetime import timedelta, datetime, timezone

from app.persistences.orm.factories import DetailsFactory, PatientFactory


def test_duration_type(sqla_session: Session):
    details = DetailsFactory()
    assert details.rdv_duration == timedelta(minutes=30)


def test_date_aware_type(sqla_session: Session):
    pat = PatientFactory()
    pat.subscription_date = datetime(2020, 1, 1, tzinfo=timezone.utc)
    sqla_session.commit()
    assert pat.subscription_date == datetime(2020, 1, 1, tzinfo=timezone.utc)


def test_date_naive_type(sqla_session: Session):
    pat = PatientFactory()
    pat.subscription_date = datetime(2020, 1, 1)
    sqla_session.commit()
    assert pat.subscription_date == datetime(2020, 1, 1, tzinfo=timezone.utc)
