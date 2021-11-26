from sqlalchemy.orm import Session
from datetime import time

from app.modules.setting import Schedule, Setting


def test_mapping_schedule(sqla_session: Session,insert_schedule):
    insert_schedule(id=1)
    schedule = sqla_session.query(Schedule).first()
    assert schedule.activate == True
    assert schedule.start == time(hour=9)
    assert schedule.end == time(hour=17)
    assert schedule.start_break == time(hour=12)
    assert schedule.end_break == time(hour=14)

def test_mapping_setting(sqla_session: Session, insert_setting):
    setting: Setting = sqla_session.query(Setting).first()
    assert setting.open_week == 3
    assert setting.monday.id == 1
    assert setting.tuesday.id == 2
    assert setting.wednesday.id == 3
    assert setting.thursday.id == 4
    assert setting.friday.id == 5
    assert setting.saturday.id == 6
    assert setting.doctor.id == 1
