from datetime import time

from sqlalchemy.orm import Session

from app.modules.user.doctor.models import Schedule, Setting


def test_mapping_schedule(sqla_session: Session, insert_schedule):
    insert_schedule(id=1)
    schedule = sqla_session.query(Schedule).first()
    assert schedule.activate == True
    assert schedule.start == time(hour=9)
    assert schedule.end == time(hour=17)
    assert schedule.start_break == time(hour=12)
    assert schedule.end_break == time(hour=14)


def test_mapping_setting(sqla_session: Session, insert_setting):
    setting: Setting = sqla_session.query(Setting).first()
    assert setting.nb_open_week == 3
    assert setting.days.monday.id == 1
    assert setting.days.tuesday.id == 2
    assert setting.days.wednesday.id == 3
    assert setting.days.thursday.id == 4
    assert setting.days.friday.id == 5
    assert setting.days.saturday.id == 6
    assert setting.doctor.id == 1
