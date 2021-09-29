from datetime import datetime, timedelta

import pytest
import pytz
from django.urls import reverse

from Ortho_panel.modules.rendez_vous.models import Rendez_vous


@pytest.mark.django_db
def test_renew_rdv(ortho1_client, patient1_ortho1, django_assert_num_queries):
    rdv = Rendez_vous.objects.create(debut=datetime(year=2021, month=10,
                                                    day=1, hour=10, minute=0,
                                                    tzinfo=pytz.UTC),
                                     fin=datetime(year=2021, month=10,
                                                  day=1, hour=10, minute=20,
                                                  tzinfo=pytz.UTC),
                                     commentaire="", patient=patient1_ortho1,
                                     pris_par=Rendez_vous.Role.PATIENT,
                                     confirme=True
                                     )
    with django_assert_num_queries(22):
        res = ortho1_client.post(reverse("rdv-renew", args=[rdv.id]), {
            "nb_renew": 3
        })
    assert res.status_code == 201
    for i in range(len(res.data)):
        try:
            Rendez_vous.objects.get(
                debut=rdv.debut + timedelta(days=7 * (i + 1)))
        except Rendez_vous.DoesNotExist:
            assert False, "Le renouvellement du rendez-vous n'a pas eu lieux"
        assert datetime.strptime(res.data[i]['debut'], "%Y-%m-%dT%H:%M:%S%z") \
               == rdv.debut + timedelta(days=7 * (i + 1))
        assert datetime.strptime(res.data[i]['fin'], "%Y-%m-%dT%H:%M:%S%z") \
               == rdv.fin + timedelta(days=7 * (i + 1))
        assert res.data[i]['commentaire'] == rdv.commentaire
        assert res.data[i]['confirme'] == False
        assert res.data[i]['pris_par'] == Rendez_vous.Role.ORTHO
        assert res.data[i]['patient'] == rdv.patient.id
        assert res.data[i]['pseudo'] == rdv.patient.Patient.pseudo
