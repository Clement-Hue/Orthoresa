from datetime import timedelta

import phonenumbers
from sqlalchemy import types, BigInteger, String


class Duration(types.TypeDecorator):
    impl = BigInteger

    def process_bind_param(self, value: timedelta, dialect):
        return value.total_seconds() * pow(10,6)

    def process_result_value(self, value: int, dialect):
        return timedelta(microseconds=value)

class PhoneNumber(types.TypeDecorator):
    impl = String


    def process_bind_param(self, value: phonenumbers.PhoneNumber, dialect):
        if not value:
            return None
        return value.raw_input


    def process_result_value(self, value: str, dialect):
        if value:
            return phonenumbers.parse(value, region="FR")
        return None
