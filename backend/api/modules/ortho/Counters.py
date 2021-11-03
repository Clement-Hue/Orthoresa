from abc import ABC, abstractmethod

from api.core.querysets import get_nb_new_rdv, get_nb_new_patient
from api.modules.ortho.models import Ortho


class Counter(ABC):
    name = None

    def __init__(self, ortho: Ortho):
        self.ortho = ortho
        self.value = 0

    def refresh(self, counters=None):
        if not counters or self.name in counters:
            self._refresh()

    @abstractmethod
    def _refresh(self):
        pass


class RdvCounter(Counter):
    name = "rdv"

    def _refresh(self):
        self.value = get_nb_new_rdv(self.ortho)


class PatientCounter(Counter):
    name = "patient"

    def _refresh(self):
        self.value = get_nb_new_patient(self.ortho)


class Counters:
    def __init__(self, ortho: Ortho):
        self._observers = []
        self._counters = [
            PatientCounter(ortho),
            RdvCounter(ortho)
        ]
        self._cached_counters = {}
        self.refresh()

    def refresh(self, counters=None):
        [counter.refresh(counters) for counter in self._counters]
        if self._cached_counters != self.get_counters():
            self._cached_counters = self.get_counters()
            self._update()

    def _update(self):
        [obs(self._cached_counters) for obs in self._observers]

    def has_changed(self, func):
        self._observers.append(func)
        self._update()

    def get_counters(self):
        data = {}
        for counter in self._counters:
            data[counter.name] = counter.value
        return data