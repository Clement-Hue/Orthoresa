from datetime import timedelta, datetime

import pytest
from django.urls import reverse

from Ortho_panel.modules.event.absence.factories import AbsenceFactory
from Ortho_panel.modules.event.absence.models import Absence


@pytest.mark.django_db
def test_renew_rdv(ortho1_client, ortho_1 ):
    abs = AbsenceFactory( ortho=ortho_1,
                      )
    res = ortho1_client.post(reverse("abs-renew", args=[abs.id]), {
        "nb_renew": 3
    })
    assert res.status_code == 201
    assert len(res.data) == 3
    for i in range(len(res.data)):
        try:
            renew_abs = Absence.objects.get(
                debut=abs.debut + timedelta(days=7 * (i + 1)))
            assert datetime.strptime(res.data[i]['debut'],
                                     "%Y-%m-%dT%H:%M:%S%z") \
                   == abs.debut + timedelta(days=7 * (i + 1))
            assert datetime.strptime(res.data[i]['fin'], "%Y-%m-%dT%H:%M:%S%z") \
                   == abs.fin + timedelta(days=7 * (i + 1))
            assert res.data[i]['raison'] == abs.raison
            assert res.data[i]['id'] == renew_abs.id
        except Absence.DoesNotExist:
            assert False, "Le renouvellement de l'absence n'a pas eu lieux"
