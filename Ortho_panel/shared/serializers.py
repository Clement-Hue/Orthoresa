from abc import abstractmethod

from rest_framework import serializers

class RenewEventSerializer(serializers.Serializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)

    @property
    def data(self):
        return getattr(self, "_data", [])

    @abstractmethod
    def renew(self):
        pass

    def save(self, **kwargs):
        assert self.instance is not None, "An instance must be provided"
        self._data = self.renew()
