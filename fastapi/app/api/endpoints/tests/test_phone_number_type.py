import phonenumbers
from phonenumbers import PhoneNumber

def test_should_validate_phone_number():
    p = phonenumbers.parse("0321521260", region="FR")
    assert phonenumbers.is_valid_number(p)