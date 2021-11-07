from abc import abstractmethod

from rest_framework import mixins, status, serializers
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from .filters import EventFilter


class EventModelViewSet(GenericViewSet, mixins.CreateModelMixin,
                        mixins.UpdateModelMixin,
                        mixins.ListModelMixin, mixins.DestroyModelMixin):
    class RenewEventSerializer(serializers.Serializer):
        nb_renew = serializers.IntegerField(min_value=1, max_value=12)

    filterset_class = EventFilter

    @action(detail=True, methods=['post'])
    def renew(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.RenewEventSerializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        data = self.perform_renew(serializer)
        return Response(status=status.HTTP_201_CREATED, data=data)

    @abstractmethod
    def perform_renew(self, serializer):
        pass
