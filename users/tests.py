def test_password(ortho_1):
    assert ortho_1.check_password("password123!") is True
