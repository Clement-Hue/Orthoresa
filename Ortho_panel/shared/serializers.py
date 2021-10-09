from abc import abstractmethod

from django.db import transaction
from rest_framework import serializers

from users.models import User


class RenewSerializer(serializers.Serializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    @property
    def data(self):
        return getattr(self, "_data", [])

    @abstractmethod
    def get_serializer(self, instance, week=0):
        pass

    @transaction.atomic
    def save(self,  **kwargs):
        assert self.instance is not None, "An instance must be provided"
        instance = self.instance
        nb_renew = self.validated_data.get("nb_renew")
        self._data = []
        for i in range(nb_renew):
            serializer = self.get_serializer(instance=instance, week=i)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            self._data.append(serializer.data)