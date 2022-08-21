from datetime import datetime

from sqlalchemy import select, insert
from sqlalchemy.orm import Session

from app.persistence.orm.mappings.mapping_logging import logging_table


def test_insert_logging(sqla_session: Session):
    sqla_session.execute(insert(logging_table).values(
        level="INFO", message="error occurred",  datetime=datetime(year=2022, month=1, day=1, hour=10),
        function="func()", line=10, name="app.core.global"
    ))
    log = sqla_session.execute(select(logging_table)).first()
    assert log.level == "INFO"
    assert log.message == "error occurred"
    assert log.datetime == datetime(year=2022, month=1, day=1, hour=10)
    assert log.function == "func()"
    assert log.line == 10
    assert log.name == "app.core.global"
