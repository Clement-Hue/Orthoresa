import pytest
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken, AccessToken

from Website.test.utils import has_code_error
from api.modules.ortho.factories import OrthoFactory


@pytest.mark.django_db
def test_refresh_token(api_client):
    user = OrthoFactory()
    refresh = RefreshToken.for_user(user)
    res = api_client.post(reverse("auth-refresh"), {
        "refresh": str(refresh)
    })
    assert res.status_code == 200
    assert AccessToken(res.data["access"])



@pytest.mark.django_db
def test_wrong_refresh_token(api_client):
    OrthoFactory()
    res = api_client.post(reverse("auth-refresh"), {
        "refresh": "fff"
    })
    assert res.status_code == 401
    assert has_code_error(res, "token_not_valid")
