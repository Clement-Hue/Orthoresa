from datetime import datetime

import pytest
import pytz
from django.urls import reverse
from pytest_mock import MockerFixture

from Ortho_panel.modules.rendez_vous.emails import RendezVousEmail, RendezVousChangeEmail, \
    RendezVousSupprime
from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import Rendez_vous


@pytest.mark.django_db
def test_update_rdv(ortho1_client,  rdv, django_assert_num_queries):
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,tzinfo=pytz.UTC)
    with django_assert_num_queries(7):
        res = ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
            "debut": debut, "fin": fin,
            "commentaire": "un commentaire", "raison": "vacance",
            "confirme": True
        })
    rdv = Rendez_vous.objects.get(pk=rdv[0].id)
    assert res.status_code == 200
    assert rdv.debut == debut
    assert rdv.fin == fin
    assert rdv.commentaire == "un commentaire"
    assert rdv.confirme == True


@pytest.mark.django_db
def test_update_rdv_sans_raison(ortho1_client,  rdv ):
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "",
        "confirme": True
    })
    assert res.status_code == 200


def test_reponse(ortho1_client, rdv):
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": "2021-01-01T11:00", "fin": "2021-01-01T11:20",
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    rdv = Rendez_vous.objects.get(id=rdv[0].id)
    assert res.data == {
        "id": rdv.id,
        "debut": rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "fin": rdv.fin.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "confirme": rdv.confirme,
        "commentaire": rdv.commentaire,
        "pseudo": rdv.patient.Patient.pseudo,
        "pris_par": rdv.pris_par,
        "patient": rdv.patient.id
    }

def test_deconfirme_rdv_(ortho1_client, rdv):
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv[1].id]), {
        "debut": "2021-01-01T11:00", "fin": "2021-01-01T11:20",
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": False
    })
    assert res.status_code == 400

@pytest.mark.django_db
def test_overlap_rdv(ortho1_client, patient1_ortho1, rdv):
    Rendez_vous(
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        commentaire= "un commentaire", patient= patient1_ortho1,
        confirme= False
    ).save()
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": "2021-02-01T09:30", "fin": "2021-02-01T10:10",
        "commentaire": "", "raison": "",
        "confirme": False
    })
    assert res.status_code == 400

@pytest.mark.django_db
def test_overlap_abs(ortho1_client, ortho_1, rdv):
    Absence(
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        raison= "", ortho= ortho_1
    ).save()
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": "2021-02-01T09:30", "fin": "2021-02-01T10:10",
        "commentaire": "", "raison": "",
        "confirme": False
    })
    assert res.status_code == 400

@pytest.mark.django_db
def test_mail_rdv(ortho1_client,rdv ,mocker: MockerFixture, patient1_ortho1, ortho_1):
    send = mocker.patch.object(RendezVousEmail, "send")
    email = mocker.patch.object(RendezVousEmail, "__init__", return_value=None)
    debut = datetime(2021, 1, 1, 11, 0, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 1, 11, 20, tzinfo=pytz.UTC)
    ortho1_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "vacance",
        "date_rdv": debut, "date_ancien_rdv": rdv[0].debut
    })

@pytest.mark.django_db
def test_mail_change_rdv(ortho1_client,rdv ,mocker: MockerFixture, patient1_ortho1,
                         ortho_1):
    send = mocker.patch.object(RendezVousChangeEmail, "send")
    email = mocker.patch.object(RendezVousChangeEmail, "__init__", return_value=None)
    debut = datetime(2021, 1, 1, 11, 0, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 1, 11, 20, tzinfo=pytz.UTC)
    ortho1_client.put(reverse("rdv-detail", args=[rdv[1].id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "vacance",
        "date_rdv": debut, "date_ancien_rdv": rdv[1].debut
    })

@pytest.mark.django_db
def test_non_autorise(ortho2_client, rdv):
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50, tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10, tzinfo=pytz.UTC)
    res = ortho2_client.put(reverse("rdv-detail", args=[rdv[0].id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    assert res.status_code == 404

@pytest.mark.django_db
def test_supprime_rdv(ortho1_client, rdv, mocker: MockerFixture, patient1_ortho1, ortho_1):
    send = mocker.patch.object(RendezVousSupprime, "send")
    email = mocker.patch.object(RendezVousSupprime, "__init__", return_value=None)
    res = ortho1_client.delete(reverse("rdv-detail", args=[rdv[0].id]), {
        "raison": "empéchement"
    })
    with pytest.raises(Rendez_vous.DoesNotExist):
        Rendez_vous.objects.get(id=rdv[0].id)
    assert res.status_code == 204
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "empéchement",
        "date_rdv": rdv[0].debut,
    })
