from datetime import datetime

import pytest
import pytz
from django.urls import reverse


@pytest.mark.django_db
def test_get_abs(ortho1_client, abs):
    debut = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = ortho1_client.get(reverse('abs-list'),
                            {"debut": debut.strftime('%Y-%m-%d %H:%M'),
                             "fin": fin.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 200
    assert len(res.data) == 2
    for i in range(len(res.data)):
        if debut < datetime.strptime(res.data[i]['debut'],
                                     "%Y-%m-%dT%H:%M:%S%z") < fin:
            assert res.data[i]['id'] == abs[i].id
            assert res.data[i]['debut'] == abs[i].debut.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['fin'] == abs[i].fin.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['raison'] == abs[i].raison


@pytest.mark.django_db
def test_non_ortho(patient1_ortho1_client):
    debut = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = patient1_ortho1_client.get(reverse('abs-list'),
                            {"debut": debut.strftime('%Y-%m-%d %H:%M'),
                             "fin": fin.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 403
