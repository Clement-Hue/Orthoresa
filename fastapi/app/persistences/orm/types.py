from datetime import timedelta, datetime, timezone

from sqlalchemy import types


class Duration(types.TypeDecorator):
    impl = types.BigInteger

    def process_bind_param(self, value: timedelta, dialect):
        return value.total_seconds() * pow(10, 6)

    def process_result_value(self, value: int, dialect):
        return timedelta(microseconds=value)


class DateTime(types.TypeDecorator):
    impl = types.DateTime

    def process_bind_param(self, value: datetime, dialect):
        """
        Convert timezoned datetime to UTC. Consider naive datetime as
        utc and store them as it is.
        """
        if value is None or value.tzinfo is None:
            return value
        return value.astimezone(timezone.utc)

    def process_result_value(self, value: datetime, dialect):
        """
        Retrieve datetime from db and add utc timezone
        """
        if value is None:
            return value
        return value.replace(tzinfo=timezone.utc)