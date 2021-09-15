from Website.test.fixtures import *

def test_password(ortho):
    assert ortho.check_password("password123!") is True
