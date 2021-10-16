from datetime import datetime, timedelta

import pytest
import pytz
from django.urls import reverse

from Ortho_panel.modules.rendez_vous.factories import RdvFactory
from Ortho_panel.modules.rendez_vous.models import RendezVous


@pytest.mark.django_db
def test_renew_rdv(ortho1_client, ortho_1, django_assert_num_queries):
    rdv = RdvFactory( patient__details__ortho=ortho_1,
                        pris_par=RendezVous.Role.PATIENT,
                        confirme=True
                    )
    with django_assert_num_queries(17):
        res = ortho1_client.post(reverse("rdv-renew", args=[rdv.id]), {
            "nb_renew": 3
        })
    assert res.status_code == 201
    assert len(res.data) == 3
    for i in range(len(res.data)):
        try:
            renew_rdv = RendezVous.objects.get(
                debut=rdv.debut + timedelta(days=7 * (i + 1)))
            assert datetime.strptime(res.data[i]['debut'],
                                     "%Y-%m-%dT%H:%M:%S%z") \
                   == rdv.debut + timedelta(days=7 * (i + 1))
            assert datetime.strptime(res.data[i]['fin'], "%Y-%m-%dT%H:%M:%S%z") \
                   == rdv.fin + timedelta(days=7 * (i + 1))
            assert res.data[i]['commentaire'] == rdv.commentaire
            assert res.data[i]['confirme'] == False
            assert res.data[i]['pris_par'] == RendezVous.Role.ORTHO
            assert res.data[i]['patient'] == rdv.patient.id
            assert res.data[i]['pseudo'] == rdv.patient.details.pseudo
            assert res.data[i]['id'] == renew_rdv.id
        except RendezVous.DoesNotExist:
            assert False, "Le renouvellement du rendez-vous n'a pas eu lieux"
