from datetime import datetime

import pytest
import pytz
from django.urls import reverse
from pytest_mock import MockerFixture

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.rendez_vous.emails import RendezVousEmail, \
    RendezVousChangeEmail, \
    RendezVousSupprime
from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.event.rendez_vous.models import RendezVous
from orthoresa.utils import has_field_error, has_code_error


@pytest.mark.django_db
def test_update_rdv(ortho1_client, ortho_1, django_assert_num_queries):
    rdv = RdvFactory(patient__details__ortho=ortho_1,
                     debut=datetime(year=2021, month=1, day=1, hour=10,
                                    minute=0, tzinfo=pytz.UTC),
                     fin=datetime(year=2021, month=1, day=1, hour=10, minute=20,
                                  tzinfo=pytz.UTC))
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                   tzinfo=pytz.UTC)
    with django_assert_num_queries(8):
        res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
            "debut": debut, "fin": fin,
            "commentaire": "un commentaire", "raison": "vacance",
            "confirme": True
        })
    rdv.refresh_from_db()
    assert res.status_code == 200
    assert rdv.debut == debut
    assert rdv.fin == fin
    assert rdv.commentaire == "un commentaire"
    assert rdv.confirme == True


@pytest.mark.django_db
def test_update_rdv_sans_raison(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                   tzinfo=pytz.UTC)
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "",
        "confirme": True
    })
    assert res.status_code == 200


def test_reponse_update_rdv(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1)
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": datetime(2021, 1, 1, hour=11, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=11, minute=20, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    rdv.refresh_from_db()
    assert res.data == {
        "id": rdv.id,
        "debut": rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "fin": rdv.fin.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "confirme": rdv.confirme,
        "commentaire": rdv.commentaire,
        "pseudo": rdv.patient.details.pseudo,
        "pris_par": rdv.pris_par,
        "patient": rdv.patient.id
    }


def test_deconfirme_rdv_(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1, confirme=True)
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": datetime(2021, 1, 1, hour=11, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=11, minute=20, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": False
    })
    assert res.status_code == 400
    assert has_field_error(res, "confirme")
    assert has_code_error(res, "unconfirmed")


@pytest.mark.django_db
def test_overlap_rdv(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1)
    RdvFactory(
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        patient__details__ortho=ortho_1
    )
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": datetime(2021, 2, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 2, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "commentaire": "", "raison": "",
        "confirme": False
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_overlap_abs(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1, id=1)
    AbsenceFactory(
        id=1,
        debut=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    )
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": datetime(2021, 2, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 2, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "commentaire": "", "raison": "",
        "confirme": False
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_debut_avant_fin(ortho1_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1)
    res = ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": datetime(2021, 1, 1, hour=11, minute=20, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=11, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": False
    })
    assert res.status_code == 400
    assert has_code_error(res, "end-before-start")


@pytest.mark.django_db
def test_mail_rdv_confirme(ortho1_client, mocker: MockerFixture,
                           patient1_ortho1, ortho_1):
    send = mocker.patch.object(RendezVousEmail, "send")
    email = mocker.patch.object(RendezVousEmail, "__init__", return_value=None)
    debut = datetime(2021, 1, 1, 11, 0, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 1, 11, 20, tzinfo=pytz.UTC)
    rdv = RdvFactory(debut=debut, fin=fin, patient=patient1_ortho1,
                     confirme=False)
    ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "vacance",
        "date_rdv": debut, "date_ancien_rdv": rdv.debut
    })


@pytest.mark.django_db
def test_mail_change_rdv(ortho1_client, mocker: MockerFixture, patient1_ortho1,
                         ortho_1):
    rdv = RdvFactory(patient=patient1_ortho1, confirme=True,
                     debut=datetime(2021, 1, 1, 10, 0, tzinfo=pytz.UTC))
    send = mocker.patch.object(RendezVousChangeEmail, "send")
    email = mocker.patch.object(RendezVousChangeEmail, "__init__",
                                return_value=None)
    debut = datetime(2021, 1, 1, 11, 0, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 1, 11, 20, tzinfo=pytz.UTC)
    ortho1_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "vacance",
        "date_rdv": debut, "date_ancien_rdv": rdv.debut
    })


@pytest.mark.django_db
def test_non_owner(ortho2_client, ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1)
    debut = datetime(year=2021, month=1, day=1, hour=9, minute=50,
                     tzinfo=pytz.UTC)
    fin = datetime(year=2021, month=1, day=1, hour=10, minute=10,
                   tzinfo=pytz.UTC)
    res = ortho2_client.put(reverse("rdv-detail", args=[rdv.id]), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "raison": "vacance",
        "confirme": True
    })
    assert res.status_code == 404


@pytest.mark.django_db
def test_supprime_rdv(ortho1_client, mocker: MockerFixture, patient1_ortho1,
                      ortho_1):
    rdv = RdvFactory(patient=patient1_ortho1, confirme=True)
    send = mocker.patch.object(RendezVousSupprime, "send")
    email = mocker.patch.object(RendezVousSupprime, "__init__",
                                return_value=None)
    res = ortho1_client.delete(reverse("rdv-detail", args=[rdv.id]), {
        "raison": "empéchement"
    })
    with pytest.raises(RendezVous.DoesNotExist):
        rdv.refresh_from_db()
    assert res.status_code == 204
    send.assert_called_with(to=[patient1_ortho1.email])
    email.assert_called_with(context={
        "patient": patient1_ortho1, "ortho": ortho_1, "raison": "empéchement",
        "date_rdv": rdv.debut,
    })


def test_supprime_rdv_non_confirme(ortho1_client, mocker: MockerFixture,
                                   ortho_1):
    rdv = RdvFactory(patient__details__ortho=ortho_1, confirme=False)
    send = mocker.patch.object(RendezVousSupprime, "send")
    ortho1_client.delete(reverse("rdv-detail", args=[
        rdv.id]), {
                             "raison": "empéchement"
                         })
    with pytest.raises(RendezVous.DoesNotExist):
        rdv.refresh_from_db()
    send.assert_not_called()
