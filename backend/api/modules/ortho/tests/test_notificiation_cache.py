import pytz
from datetime import datetime

from pytest_mock import MockerFixture

from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.ortho.utils.counters_cache import CountersCache
from api.modules.patient.factories import PatientFactory


def test_cache_update_rdv(ortho_1, django_assert_num_queries):
    rdv = RdvFactory(patient__details__ortho=ortho_1,
                     confirme=False,
                     debut=datetime(3000, 10, 10,
                                    tzinfo=pytz.UTC))
    with django_assert_num_queries(2):
        cache = CountersCache(ortho_1)
        assert cache.get_counters()["rdv"] == 1
        assert cache.get_counters()["patient"] == 0
        rdv.confirme = True
        cache.update_cache_value(rdv)
        assert cache.get_counters()["rdv"] == 0

def test_cache_add_rdv(ortho_1, django_assert_num_queries):
    with django_assert_num_queries(7):
        cache = CountersCache(ortho_1)
        assert cache.get_counters()["rdv"] == 0
        assert cache.get_counters()["patient"] == 0
        rdv = RdvFactory(patient__details__ortho=ortho_1,
                         confirme=False,
                         debut=datetime(3000, 10, 10,
                                        tzinfo=pytz.UTC))
        cache.update_cache_value(rdv)
        assert cache.get_counters()["rdv"] == 1

def test_add_confirmed_rdv(ortho_1):
    cache = CountersCache(ortho_1)
    assert cache.get_counters()["rdv"] == 0
    assert cache.get_counters()["patient"] == 0
    rdv = RdvFactory(patient__details__ortho=ortho_1,
                     confirme=True,
                     debut=datetime(3000, 10, 10,
                                    tzinfo=pytz.UTC))
    cache.update_cache_value(rdv)
    assert cache.get_counters()["rdv"] == 0
    assert cache.get_counters()["patient"] == 0


def test_cache_remove_rdv(ortho_1, django_assert_num_queries):
    rdv = RdvFactory(patient__details__ortho=ortho_1,
                     confirme=False,
                     debut=datetime(3000, 10, 10,
                                    tzinfo=pytz.UTC))
    with django_assert_num_queries(2):
        cache = CountersCache(ortho_1)
        assert cache.get_counters()["rdv"] == 1
        assert cache.get_counters()["patient"] == 0
        cache.remove_from_cache(rdv)
        assert cache.get_counters()["rdv"] == 0
        assert cache.get_counters()["patient"] == 0

def test_cache_add_and_update_patient(ortho_1):
    cache = CountersCache(ortho_1)
    assert cache.get_counters()["rdv"] == 0
    assert cache.get_counters()["patient"] == 0
    pat = PatientFactory(details__ortho=ortho_1, is_active=False)
    cache.update_cache_value(pat)
    assert cache.get_counters()["patient"] == 1
    pat.is_active = True
    cache.update_cache_value(pat)
    assert cache.get_counters()["patient"] == 0
    assert cache.get_counters()["rdv"] == 0

def test_cache_remove_patient(ortho_1):
    pat = PatientFactory(details__ortho=ortho_1, is_active=False)
    cache = CountersCache(ortho_1)
    assert cache.get_counters()["rdv"] == 0
    assert cache.get_counters()["patient"] == 1
    cache.remove_from_cache(pat)
    assert cache.get_counters()["rdv"] == 0
    assert cache.get_counters()["patient"] == 0

def test_has_changed(ortho_1, mocker: MockerFixture):
    cache = CountersCache(ortho_1)
    callback = mocker.stub()
    cache.has_changed(callback)
    pat = PatientFactory(details__ortho=ortho_1, is_active=False)
    cache.update_cache_value(pat)
    cache.update_cache_value(pat)
    assert callback.call_count == 2


