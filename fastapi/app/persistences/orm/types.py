from datetime import timedelta

from sqlalchemy import types, BigInteger, String


class Duration(types.TypeDecorator):
    impl = BigInteger

    def process_bind_param(self, value: timedelta, dialect):
        return value.total_seconds() * pow(10,6)

    def process_result_value(self, value: int, dialect):
        return timedelta(microseconds=value)

