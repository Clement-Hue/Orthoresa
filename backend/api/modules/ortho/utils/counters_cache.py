from abc import ABC, abstractmethod

import pytz

from api.core.querysets import get_new_rdv, get_new_patient
from api.modules.event.rendez_vous.models import RendezVous
from api.modules.ortho.models import Ortho
from datetime import datetime

from api.modules.patient.models import Patient


class Counter(ABC):

    def __init__(self, ortho):
        self.ortho = ortho
        self.cached_values = []

    def __len__(self):
        return len(self.cached_values)

    def get(self, entity):
        return next(filter(lambda v: v.pk == entity.pk, self.cached_values),
                    None)

    @abstractmethod
    def refresh(self):
        pass

    @abstractmethod
    def is_new_value(self, value):
        pass

    @abstractmethod
    def entity_class(self):
        pass

    def remove_from_cache(self, value):
        cached_value = self.get(value)
        if cached_value:
            self.cached_values.remove(cached_value)

    def update_cache_value(self, value):
        if not isinstance(value, self.entity_class()): return
        cached_value = self.get(value)
        if cached_value and not self.is_new_value(value):
            self.cached_values.remove(cached_value)
        elif not cached_value and self.is_new_value(value):
            self.cached_values.append(value)


class RdvCounter(Counter):
    def refresh(self):
        self.cached_values = list(get_new_rdv(self.ortho))

    def is_new_value(self, rdv: RendezVous):
        today = datetime.now(tz=pytz.UTC)
        return rdv.debut > today and rdv.confirme is False

    def entity_class(self):
        return RendezVous

    def __str__(self):
        return "rdv"


class PatientCounter(Counter):
    def refresh(self):
        self.cached_values = list(get_new_patient(self.ortho))

    def is_new_value(self, patient: Patient):
        return patient.is_active == False

    def entity_class(self):
        return Patient

    def __str__(self):
        return "patient"


class CountersCache:
    def __init__(self, ortho: Ortho):
        self.cached_counters = {}
        self._observers = []
        self._counters = [RdvCounter(ortho),
                          PatientCounter(ortho)
                          ]
        self.refresh()

    def refresh(self):
        [counter.refresh() for counter in self._counters]
        self._update_cached_counters()

    def update_cache_value(self, value):
        [counter.update_cache_value(value) for counter in self._counters]
        self._update_cached_counters()

    def remove_from_cache(self, value):
        [counter.remove_from_cache(value) for counter in self._counters]
        self._update_cached_counters()

    def _update_cached_counters(self):
        if self.cached_counters != self.get_counters():
            self.cached_counters = self.get_counters()
            self._has_changed()

    def _has_changed(self):
        [obs(self.cached_counters) for obs in self._observers]

    def has_changed(self, func):
        self._observers.append(func)
        self._has_changed()

    def get_counters(self):
        data = {}
        for counter in self._counters:
            data[counter.__str__()] = len(counter)
        return data
