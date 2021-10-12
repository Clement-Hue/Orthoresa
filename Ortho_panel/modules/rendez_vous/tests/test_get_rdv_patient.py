from django.urls import reverse


def test_get_rdvs_patient(patient1_ortho1_client, list_rdv):
    res = patient1_ortho1_client.get(reverse("rdv-list"))
    assert res.status_code == 200
    assert len(res.data) == 4
