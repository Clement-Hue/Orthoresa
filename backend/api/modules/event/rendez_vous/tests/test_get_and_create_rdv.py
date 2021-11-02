from datetime import datetime

import pytest
import pytz
from django.urls import reverse
from pytest_mock import MockerFixture

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.rendez_vous.emails import RendezVousEmail
from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.event.rendez_vous.models import RendezVous
from api.modules.patient.factories import PatientFactory
from orthoresa.utils import has_code_error


@pytest.mark.django_db
def test_get_rdvs(ortho1_client, list_rdv):
    debut = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = ortho1_client.get(reverse('rdv-list'),
                            {"debut": debut.strftime('%Y-%m-%d %H:%M'),
                             "fin": fin.strftime('%Y-%m-%d %H:%M')})
    assert res.status_code == 200
    assert len(res.data) == 4
    for i in range(len(res.data)):
        if debut < datetime.strptime(res.data[i]['debut'],
                                     "%Y-%m-%dT%H:%M:%S%z") < fin:
            assert res.data[i]['id'] == list_rdv[i].id
            assert res.data[i]['debut'] == list_rdv[i].debut.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['fin'] == list_rdv[i].fin.strftime(
                "%Y-%m-%dT%H:%M:%SZ")
            assert res.data[i]['commentaire'] == list_rdv[i].commentaire
            assert res.data[i]['confirme'] == list_rdv[i].confirme
            assert res.data[i]['pris_par'] == list_rdv[i].pris_par
            assert res.data[i]['patient'] == list_rdv[i].patient.id
            assert res.data[i]['pseudo'] == list_rdv[i].patient.details.pseudo


@pytest.mark.django_db
def test_create_rdv(ortho1_client, patient1_ortho1):
    ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "patient": patient1_ortho1.id,
        "confirme": False
    })
    rdv = RendezVous.objects.last()
    assert str(rdv.debut) == "2021-01-01 10:00:00+00:00"
    assert str(rdv.fin) == "2021-01-01 10:20:00+00:00"
    assert rdv.commentaire == "un commentaire"
    assert rdv.patient == patient1_ortho1
    assert rdv.confirme == False
    assert rdv.pris_par == RendezVous.Role.ORTHO


@pytest.mark.django_db
def test_reponse(ortho1_client, patient1_ortho1):
    res = ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "patient": patient1_ortho1.id,
        "confirme": False
    })
    rdv = RendezVous.objects.last()
    assert res.status_code == 201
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


@pytest.mark.django_db
def test_debut_avant_fin(ortho1_client, patient1_ortho1):
    res = ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "commentaire": "un commentaire", "patient": patient1_ortho1.id,
        "confirme": False
    })
    assert res.status_code == 400


@pytest.mark.django_db
def test_patient_non_select(ortho1_client):
    res = ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "commentaire": "un commentaire",
        "confirme": False
    })
    assert res.status_code == 400


@pytest.mark.django_db
def test_envoie_mail(ortho1_client, ortho_1, patient1_ortho1,
                     mocker: MockerFixture):
    email = mocker.patch.object(RendezVousEmail, "__init__", return_value=None)
    send = mocker.patch.object(RendezVousEmail, "send")
    debut = datetime(2021, 1, 1, 10, 0, tzinfo=pytz.UTC)
    fin = datetime(2021, 1, 1, 10, 20, tzinfo=pytz.UTC)
    ortho1_client.post(reverse("rdv-list"), {
        "debut": debut, "fin": fin,
        "commentaire": "un commentaire", "patient": patient1_ortho1.id,
        "confirme": True
    })
    email.assert_called_with(context={"patient": patient1_ortho1, "ortho":
        ortho_1, "date_rdv": debut})
    send.assert_called_with(to=[patient1_ortho1.email])


@pytest.mark.django_db
def test_non_envoie_mail_non_confirme(ortho1_client, patient1_ortho1,
                                      mocker: MockerFixture):
    email = mocker.patch.object(RendezVousEmail, "send")
    ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=20, tzinfo=pytz.UTC),
        "commentaire": "", "patient": patient1_ortho1.id,
        "confirme": False
    })
    email.assert_not_called()


@pytest.mark.django_db
def test_overlap_rdv(ortho1_client, ortho_1):
    RdvFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        patient__details__ortho=ortho_1
    )
    res = ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "commentaire": "", "patient": PatientFactory(details__ortho=ortho_1).id,
        "confirme": False
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_overlap_abs(ortho1_client, ortho_1):
    AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    )
    res = ortho1_client.post(reverse("rdv-list"), {
        "debut": datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC),
        "fin": datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC),
        "commentaire": "", "patient": PatientFactory(details__ortho=ortho_1).id,
        "confirme": False
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")
